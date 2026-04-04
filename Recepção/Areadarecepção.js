const menuItems = document.querySelectorAll(".menu-item");
const pages = document.querySelectorAll(".page");

menuItems.forEach(item => {

item.addEventListener("click", function(){

/* menu ativo */

menuItems.forEach(i => i.classList.remove("active"));
this.classList.add("active");

/* pega página */

let pageId = this.getAttribute("data-page");

/* troca página */

pages.forEach(page => {

page.classList.remove("active");

if(page.id === pageId){
page.classList.add("active");
}

});

});

});