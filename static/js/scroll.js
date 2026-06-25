const sections = document.querySelectorAll(
".about-card, .skill-box, .project-card, .contact-box"
);

window.addEventListener("scroll", () => {

sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    const triggerBottom = window.innerHeight / 1.2;

    if(sectionTop < triggerBottom){

        section.classList.add("show");

    }

});

});