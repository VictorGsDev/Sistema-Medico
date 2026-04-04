function openPage(page) {
    // 1. Esconder todas as seções de conteúdo
    let pages = document.querySelectorAll(".page");
    pages.forEach(p => {
        p.classList.remove("active");
    });

    // 2. Mostrar a seção clicada
    document.getElementById(page).classList.add("active");

    // 3. Atualizar o menu lateral (CORREÇÃO AQUI)
    let menuItems = document.querySelectorAll(".menu li");
    menuItems.forEach(item => {
        item.classList.remove("active"); // Remove a cor de todos
    });

    // Encontra o item que foi clicado e adiciona a cor
    // O event.currentTarget pega o elemento que disparou o clique
    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}