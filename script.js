// Navbar background change on scroll

window.addEventListener("scroll", function(){

const header = document.querySelector("header");

if(window.scrollY > 50){
header.style.background = "#020617";
}

else{
header.style.background = "transparent";
}

});


// Contact form demo

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Message sent successfully!");

form.reset();

});