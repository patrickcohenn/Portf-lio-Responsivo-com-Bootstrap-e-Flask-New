from flask import Flask, render_template, redirect, request, flash, g
from flask_mail import Mail, Message
from flask_wtf import CSRFProtect
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from dotenv import load_dotenv
import os
import re
import socket

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")
if not app.secret_key:
    # Com mais de um worker do gunicorn, cada processo geraria uma chave
    # diferente sem isso — sessão, CSRF e flash messages quebrariam de forma
    # intermitente sempre que duas requisições do mesmo visitante caíssem em
    # workers diferentes. Por isso falha no start em vez de só avisar.
    raise RuntimeError(
        "SECRET_KEY não definida. Configure essa variável de ambiente antes de "
        "rodar o app (veja .env.example para como gerar uma)."
    )
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

mail_settings = {
    "MAIL_SERVER": 'smtp.gmail.com',
    "MAIL_PORT": 465,
    "MAIL_USE_TLS": False,
    "MAIL_USE_SSL": True,
    "MAIL_USERNAME": os.getenv("EMAIL"),
    "MAIL_PASSWORD": os.getenv("SENHA")
}

app.config.update(mail_settings)
mail = Mail(app)
csrf = CSRFProtect(app)
# Manda X-RateLimit-* nas respostas, incluindo Retry-After no 429. Precisa vir
# antes de criar o Limiter: ele lê esse config na hora do init_app.
app.config["RATELIMIT_HEADERS_ENABLED"] = True
# Sem Redis configurado: o limite é por worker do gunicorn, não compartilhado entre eles.
limiter = Limiter(get_remote_address, app=app, storage_uri="memory://", default_limits=[])

EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')

# CSP calibrada pelos recursos externos que o site realmente usa hoje:
# Google Fonts (style.css), ícones via CDN jsdelivr, iframe do Google Maps
# e a busca de projetos no GitHub (script.js). Sem 'unsafe-inline' em
# script-src — por isso o script de tema virou arquivo externo. style-src
# precisa de 'unsafe-inline' porque o HTML tem vários atributos style=""
# (removê-los seria um refactor grande à parte); isso ainda deixa
# script-src, que é o que importa contra XSS, estrito.
CONTENT_SECURITY_POLICY = (
    "default-src 'self'; "
    "script-src 'self'; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; "
    "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net; "
    "img-src 'self' data: https://raw.githubusercontent.com https://opengraph.githubassets.com; "
    "connect-src 'self' https://api.github.com; "
    "frame-src https://www.google.com; "
    "frame-ancestors 'none'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "form-action 'self'"
)


@app.after_request
def set_security_headers(response):
    response.headers["Content-Security-Policy"] = CONTENT_SECURITY_POLICY
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    return response


def _pagina_erro(codigo, icone, mensagem):
    return render_template('erro.html', codigo=codigo, icone=icone, mensagem=mensagem), codigo


@app.errorhandler(400)
def erro_400(e):
    return _pagina_erro(400, 'bi-exclamation-triangle',
        'O pedido não pôde ser entendido — pode ser que o formulário tenha expirado. Volte e tente de novo.')


@app.errorhandler(404)
def erro_404(e):
    return _pagina_erro(404, 'bi-signpost-split', 'Essa página não existe ou foi movida.')


@app.errorhandler(413)
def erro_413(e):
    return _pagina_erro(413, 'bi-exclamation-triangle', 'O conteúdo enviado é grande demais.')


@app.errorhandler(429)
def erro_429(e):
    limite = getattr(e, 'description', None)
    mensagem = 'Muitas tentativas em pouco tempo. Tente novamente mais tarde.'
    if limite:
        mensagem = f'Muitas tentativas em pouco tempo (limite: {limite}). Tente novamente mais tarde.'
    return _pagina_erro(429, 'bi-hourglass-split', mensagem)


@app.errorhandler(500)
def erro_500(e):
    app.logger.exception('Erro interno não tratado')
    return _pagina_erro(500, 'bi-exclamation-octagon',
        'Algo deu errado do nosso lado. Já estamos cientes e tentando corrigir.')


class Contato:
    def __init__(self, nome, email, mensagem):
        self.nome = nome
        self.email = email
        self.mensagem = mensagem

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/send', methods=['POST'])
# Só conta no limite quando passa da validação — campo vazio ou e-mail mal
# formatado (inclusive por quem tem JS desligado, sem a validação do HTML5)
# não deveria gastar as 5 tentativas/hora de quem só errou de digitar.
@limiter.limit("5 per hour", deduct_when=lambda response: getattr(g, "conta_no_limite", True))
def send():
    g.conta_no_limite = False
    nome = re.sub(r'[\r\n]+', ' ', request.form.get("nome", "")).strip()
    email = re.sub(r'[\r\n]+', ' ', request.form.get("email", "")).strip()
    mensagem = request.form.get("mensagem", "").strip()

    if not nome or not email or not mensagem:
        flash('Preencha todos os campos antes de enviar.', 'danger')
        return redirect('/')

    if not EMAIL_RE.match(email):
        flash('Digite um e-mail válido.', 'danger')
        return redirect('/')

    g.conta_no_limite = True

    recipients = list(dict.fromkeys([
        "patrickcohenn@gmail.com",
        app.config.get("MAIL_USERNAME"),
    ]))

    try:
        formContato = Contato(nome, email, mensagem)
        msg = Message(
            subject = f'{formContato.nome} Te enviou uma mensagem no portfólio',
            sender = app.config.get("MAIL_USERNAME"),
            reply_to = formContato.email,
            recipients = recipients,
            body = f'''

                {formContato.nome} com o e-mail {formContato.email}, te enviou a seguinte mensagem:


                {formContato.mensagem}

                '''
        )
        # setdefaulttimeout é global ao processo (não por-thread/conexão): só é seguro
        # porque os workers do gunicorn são sync (1 request por vez, sem outra chamada
        # de rede concorrente). Se o worker-class virar threaded/async no futuro, isso
        # precisa ser revisto.
        previous_timeout = socket.getdefaulttimeout()
        socket.setdefaulttimeout(10)
        try:
            mail.send(msg)
        finally:
            socket.setdefaulttimeout(previous_timeout)
        flash('Mensagem enviada com sucesso!')
    except Exception:
        app.logger.exception('Falha ao enviar e-mail de contato')
        flash('Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.', 'danger')
    return redirect('/')


if __name__ == '__main__':
    app.run(debug=os.getenv("FLASK_DEBUG", "0") == "1")
