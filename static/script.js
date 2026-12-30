/*Abre e fecha menu lateral em modo mobile */
/*Pegando a class .menu-moblie */
const menuMobile = document.querySelector ('.menu-mobile')
const body = document.querySelector('body')

/* if ternário no qual ele vai conferi se o icon esta list ou x*/
menuMobile.addEventListener('click', () =>{
    menuMobile.classList.contains("bi-list")            /*If ternário*/
    ? menuMobile.classList.replace("bi-list", 'bi-x')   /*If ternário*/
    : menuMobile.classList.replace("bi-x", "bi-list");  /*If ternário*/
    body.classList.toggle("menu-nav-active")          /*Vai add una class a tag no body*/
    menuMobile.setAttribute("aria-expanded", body.classList.contains("menu-nav-active"));
});

/* O icone usa role="button" (não é um <button> nativo), então Enter/Espaço
   não disparam click sozinhos: precisa deste bridge pra funcionar no teclado. */
menuMobile.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        menuMobile.click();
    }
});

/*Fecha o menu quando click em algum intem e mudar o icon list para x */
const navItem = document.querySelectorAll('.nav-item')

navItem.forEach((item) => {
    item.addEventListener("click", () => {                          /*Quando tiver um evento de click */
        if (body.classList.contains("menu-nav-active")){            /*If vai conferir se o menu esta como ativo */
            body.classList.remove("menu-nav-active")                /*Se estiver verdadeiro vai reomover o menu-nav-active, fechando o menu*/
            menuMobile.classList.replace("bi-x", "bi-list");        /*no modo mobile vai trocar o icon x para lista*/
            menuMobile.setAttribute("aria-expanded", "false");
        }
    });
});

const item = document.querySelectorAll("[data-anime]");
const animeScroll = () => {
    const windowTop = window.pageYOffset + window.innerHeight * 0.85;
    item.forEach((eLement) => {
        if (windowTop > eLement.offsetTop) {
            eLement.classList.add("animate");
        } else{
            eLement.classList.remove("animate");
        }
    });
};

animeScroll();

window.addEventListener("scroll", () => {
    animeScroll();
});

/* ------------------------------------ Botao enviar -------------------------------- */

const btnEnviar = document.querySelector('#btn-enviar')
const btnEnviarLoader = document.querySelector('#btn-enviar-loader')

btnEnviar.addEventListener("click", () => {
btnEnviarLoader.style.display = 'block';
btnEnviar.style.display = 'none';
});

/* ------------------------------------ Botao enviar -------------------------------- */

/*-------------------------------------------------- Inicio Alerta ------------------------------------------------------*/
const alerta = document.querySelector('#alerta');
if (alerta) {
    setTimeout(() => {
            alerta.style.display = 'none'
        },
        10000 /*10s*/
    );
}
/*-------------------------------------------------- Fim Alerta ------------------------------------------------------*/

/*-------------------------------------------------- Inicio Calc Ano ------------------------------------------------------*/
const nowDay = new Date();
const birth = new Date('Oct 16 1988 00:00:00'); //Meu aniversário
const ageDiff = Math.abs(nowDay.getTime() - birth.getTime()); // Caluclando a idade em miles.
//const age = Math.ceil(ageDiff / (1000*60*60*24*365)); // Este calc ira mostrar o resultado em anos. Arredondamento para cima. 
const age = Math.trunc(ageDiff/(1000*60*60*24*365.25)); // Este calc ira mostrar o resultado em anos, Somente a parte interira.
document.getElementById("idade").textContent = age +" anos"; // Colcoar o valor da constante no site onde tem o id = #idade
/*-------------------------------------------------- Fim Calc Ano ------------------------------------------------------*/


//Neta parte do cogio vou pegar o ID do button para alterar entre lignt e red 
const button = document.getElementById("Btn-Red");
//Aqui será criando uma constates para chamar uma função
const changeThemeToRed = () => {
    //Aqui vou mudar um atributo utlizando o documentElement neste caso no CSS modifiando o data-theme e add no fim 'red'
    document.documentElement.setAttribute("data-theme", "red");
    localStorage.setItem("data-theme", "red");
};

const button2 = document.getElementById("Btn-Dark");
const changeThemeToDark = () => {
    //Aqui vou mudar um atributo utlizando o documentElement neste caso no CSS modifiando o data-theme e add no fim 'dark'
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("data-theme", "dark");
}

const button3 = document.getElementById("Btn-Default");

const button4 = document.getElementById("Btn-Orange");
const changeThemeToOrange = () => {
    document.documentElement.setAttribute("data-theme", "orange");
    localStorage.setItem("data-theme", "orange");
}

const button5 = document.getElementById("Btn-Green");
const changeThemeToGreen = () => {
    document.documentElement.setAttribute("data-theme", "green");
    localStorage.setItem("data-theme", "green");
}

const changeThemeToLight = () => {
    //Aqui vou mudar um atributo utlizando o documentElement neste caso no CSS modifiando o data-theme e add no fim 'light'
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("data-theme", "light");
}


button.addEventListener("click", () => {
    const dTheme = localStorage.getItem("data-theme");
    if (dTheme === "red") {
        changeThemeToLight();
    } else {
        changeThemeToRed();
    }
});

button2.addEventListener("click", () => {
    const dTheme = localStorage.getItem("data-theme");
    if(dTheme === "dark") {
        changeThemeToLight();
    }else{
        changeThemeToDark();
    }
})

button3.addEventListener("click", () => {
    const dTheme = localStorage.getItem("data-theme");
    if(dTheme != "light"){
        changeThemeToLight();
    }
})

button4.addEventListener("click", () =>{
    const dTheme = localStorage.getItem("data-theme");
    if(dTheme === "orange"){
        changeThemeToLight();
    }else{
        changeThemeToOrange();
    }
})

button5.addEventListener("click", () => {
    const dTheme = localStorage.getItem("data-theme");
    if(dTheme === "green"){
        changeThemeToLight();
    }else{
        changeThemeToGreen();
    }
})
/* A restauração do tema salvo ao carregar a página roda inline no <head> do
   index.html (antes do CSS), para não dar flash do tema errado e para
   funcionar com qualquer nome de tema salvo, incluindo "orange". */

/*-------------------------------------------------- Inicio Portfólio (GitHub) ------------------------------------------------------*/
/* Busca os projetos direto da API do GitHub, filtrando pelos repositórios
   marcados com a topic "portfolio". Pra um projeto aparecer aqui, basta
   marcar essa topic nele em Settings > General > Topics no GitHub. */
const GITHUB_USER = "patrickcohenn";
const PORTFOLIO_TOPIC = "portfolio";
const PROJECTS_PER_SLIDE = 3;

const portfolioInner = document.getElementById("portfolioInner");
const portfolioIndicators = document.getElementById("portfolioIndicators");
const portfolioCarouselEl = document.getElementById("carouselPortfolio");

const escapeHtml = (texto) =>
    String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const formatarNomeProjeto = (repoName) =>
    repoName
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (letra) => letra.toUpperCase());

const criarCardProjeto = (repo) => {
    const nome = escapeHtml(formatarNomeProjeto(repo.name));
    const descricao = escapeHtml(repo.description || "Projeto no GitHub.");
    const temDemo = Boolean(repo.homepage) && /^https?:\/\//i.test(repo.homepage);

    const botaoDemo = temDemo
        ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener" class="btn btn-outline-primary" aria-label="Abrir o projeto ${nome}">
               <i class="bi bi-link-45deg" aria-hidden="true"></i>
           </a>`
        : "";

    return `
        <div class="col">
            <div class="card">
                <img data-repo="${escapeHtml(repo.full_name)}"
                     data-branch="${escapeHtml(repo.default_branch)}"
                     class="card-img-top"
                     alt="Captura de tela do projeto ${nome}">
                <div class="card-body">
                    <h5 class="card-title">${nome}</h5>
                    <p class="card-text">${descricao}</p>
                    <div class="d-flex justify-content-center">
                        <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener" class="btn btn-outline-dark${temDemo ? " me-3" : ""}" aria-label="Ver código do projeto ${nome} no GitHub">
                            <i class="bi bi-github" aria-hidden="true"></i>
                        </a>
                        ${botaoDemo}
                    </div>
                </div>
            </div>
        </div>
    `;
};

const criarSlide = (repos, ativo) => `
    <div class="carousel-item${ativo ? " active" : ""}" data-bs-interval="10000">
        <div class="row row-cols-1 row-cols-md-3 g-4">
            ${repos.map(criarCardProjeto).join("")}
        </div>
    </div>
`;

const criarIndicador = (indice, ativo) => `
    <button type="button" data-bs-target="#carouselPortfolio" data-bs-slide-to="${indice}"
        ${ativo ? 'class="active" aria-current="true"' : ""}
        aria-label="Slide ${indice + 1}"></button>
`;

/* src é montado em JS (e não direto no template) pra poder trocar pro
   fallback no onerror sem precisar reconstruir o HTML inteiro do card. */
const ativarImagensComFallback = () => {
    portfolioInner.querySelectorAll("img[data-repo]").forEach((img) => {
        const repoCompleto = img.dataset.repo;
        const urlAutomatica = `https://opengraph.githubassets.com/1/${repoCompleto}`;
        img.onerror = () => {
            if (img.src !== urlAutomatica) {
                img.onerror = () => { img.style.display = "none"; };
                img.src = urlAutomatica;
            }
        };
        img.src = `https://raw.githubusercontent.com/${repoCompleto}/${img.dataset.branch}/preview.png`;
    });
};

const mostrarMensagemPortfolio = (mensagemHtml) => {
    portfolioInner.innerHTML = `<div class="carousel-item active"><div class="text-center py-5">${mensagemHtml}</div></div>`;
    portfolioIndicators.innerHTML = "";
};

const carregarPortfolioDoGithub = async () => {
    try {
        const resposta = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
        if (!resposta.ok) {
            throw new Error(`GitHub respondeu ${resposta.status}`);
        }
        const repos = await resposta.json();
        const projetos = repos.filter((repo) =>
            !repo.fork && !repo.archived && Array.isArray(repo.topics) && repo.topics.includes(PORTFOLIO_TOPIC)
        );

        if (projetos.length === 0) {
            mostrarMensagemPortfolio(`
                <p class="mb-0">Nenhum projeto marcado ainda. Adicione a topic "${PORTFOLIO_TOPIC}"
                nos repositórios que devem aparecer aqui (Settings &gt; General &gt; Topics, no
                <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener">GitHub</a>).</p>
            `);
            return;
        }

        const slides = [];
        for (let i = 0; i < projetos.length; i += PROJECTS_PER_SLIDE) {
            slides.push(projetos.slice(i, i + PROJECTS_PER_SLIDE));
        }

        portfolioInner.innerHTML = slides.map((grupo, indice) => criarSlide(grupo, indice === 0)).join("");
        portfolioIndicators.innerHTML = slides.map((_, indice) => criarIndicador(indice, indice === 0)).join("");

        ativarImagensComFallback();

        new bootstrap.Carousel(portfolioCarouselEl, { interval: 10000, ride: "carousel" });
    } catch (erro) {
        console.error("Falha ao carregar projetos do GitHub:", erro);
        mostrarMensagemPortfolio(`
            <p class="mb-0">Não foi possível carregar os projetos agora. Veja direto no
            <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener">GitHub</a>.</p>
        `);
    }
};

carregarPortfolioDoGithub();
/*-------------------------------------------------- Fim Portfólio (GitHub) ------------------------------------------------------*/

