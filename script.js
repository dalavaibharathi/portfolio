/* Typing Animation */

const text = "Software Developer | Python Developer";

let index = 0;

function typingEffect(){

document.getElementById("typing").innerHTML =
text.slice(0,index);

index++;

if(index <= text.length){

setTimeout(typingEffect,100);
}
}

typingEffect();

/* Scroll Top */

function scrollToTop(){

window.scrollTo({
top:0,
behavior:"smooth"
});
}

/* Project Slider */

let currentProject = 0;

const projects = document.querySelectorAll(".project-card");

function showProject(index){

projects.forEach(project => {
project.classList.remove("active");
});

projects[index].classList.add("active");
}

function nextProject(){

currentProject++;

if(currentProject >= projects.length){
currentProject = 0;
}

showProject(currentProject);
}

function prevProject(){

currentProject--;

if(currentProject < 0){
currentProject = projects.length - 1;
}

showProject(currentProject);
}

/* Show Contact Details */

function showPhone(){

document.getElementById("phoneText")
.innerHTML = "9000916405";
}

function showMail(){

document.getElementById("mailText")
.innerHTML = "bharathibharathi7741@gmail.com";
}