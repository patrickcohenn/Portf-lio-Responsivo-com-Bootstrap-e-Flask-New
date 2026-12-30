from flask import Flask, render_template, redirect, request, flash
from flask_mail import Mail, Message
from dotenv import load_dotenv
import os
import re
import secrets

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY") or secrets.token_hex(32)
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

class Contato:
    def __init__(self, nome, email, mensagem):
        self.nome = nome
        self.email = email
        self.mensagem = mensagem

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/send', methods=['POST'])
def send():
    nome = re.sub(r'[\r\n]+', ' ', request.form.get("nome", "")).strip()
    email = re.sub(r'[\r\n]+', ' ', request.form.get("email", "")).strip()
    mensagem = request.form.get("mensagem", "").strip()

    if not nome or not email or not mensagem:
        flash('Preencha todos os campos antes de enviar.', 'danger')
        return redirect('/')

    formContato = Contato(nome, email, mensagem)

    recipients = list(dict.fromkeys([
        "patrickcohenn@gmail.com",
        app.config.get("MAIL_USERNAME"),
    ]))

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
    try:
        mail.send(msg)
        flash('Mensagem enviada com sucesso!')
    except Exception:
        app.logger.exception('Falha ao enviar e-mail de contato')
        flash('Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.', 'danger')
    return redirect('/')


if __name__ == '__main__':
    app.run(debug=os.getenv("FLASK_DEBUG", "0") == "1")
