const text = [
"Python Developer",
"Flask Developer",
"Web Developer",
"Data Science Learner"
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type(){

```
if(count === text.length){
    count = 0;
}

currentText = text[count];

letter = currentText.slice(0, ++index);

document.getElementById('typing').textContent = letter;

if(letter.length === currentText.length){

    count++;
    index = 0;

}

setTimeout(type, 150);
```

})();

/* ACTIVE NAVBAR */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

        current = section.getAttribute("id");

    }

});

navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href") === "#" + current){

        link.classList.add("active");

    }

});

});

/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){

    navbar.classList.add("sticky");

}else{

    navbar.classList.remove("sticky");

}

});

/* MOBILE MENU */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});