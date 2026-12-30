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
document.getElementById("idade").innerHTML = age +" anos"; // Colcoar o valor da constante no site onde tem o id = #idade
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
const changeThemeToDefault = () => {
    //Aqui vou mudar um atributo utlizando o documentElement neste caso no CSS modifiando o data-theme e add no fim 'light'
    document.documentElement.setAttribute("data-theme", "");
    localStorage.setItem("data-theme", "light");
}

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
        changeThemeToDefault();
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

