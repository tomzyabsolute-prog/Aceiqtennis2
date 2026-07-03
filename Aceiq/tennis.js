const header = document.querySelector("header");
const hero = document.querySelector(".container");

window.addEventListener("scroll", () => {
    if(window.scrollY > hero.offsetHeight - header.offsetHeight){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }
});