/*script.js*/
function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("ativo");
}

function mostrarSecao(id) {
    const secoes = document.querySelectorAll("main section");
    secoes.forEach(secao => secao.classList.remove("ativo"));

    const secao = document.getElementById(id);
    if (secao) {
        secao.classList.add("ativo");
    }

    // Fecha o menu no mobile após clicar em uma seção
    if (window.innerWidth <= 768) {
        document.getElementById("nav").classList.remove("ativo");
    }
}
