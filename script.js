/*==============================
SCROLL REVEAL
==============================*/

const hiddenElements = document.querySelectorAll(
".about-card,.skill-card,.education-card,.timeline-item,.project-card,.cert-card,.contact-card"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

hiddenElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});


/*==============================
BACK TO TOP
==============================*/

const topBtn=document.createElement("button");

topBtn.id="topBtn";

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.onscroll=()=>{

if(document.documentElement.scrollTop>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


/*==============================
ACTIVE NAVIGATION
==============================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/*==============================
MOBILE MENU
==============================*/

const menuBtn=document.querySelector(".menu-btn");

const nav=document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

nav.classList.toggle("open");

});


/*==============================
TYPEWRITER EFFECT
==============================*/

const subtitle=document.querySelector(".hero h2");

if(subtitle){

const text=subtitle.textContent;

subtitle.textContent="";

let i=0;

function typing(){

if(i<text.length){

subtitle.textContent+=text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();

}


/*==============================
FLOATING BACKGROUND
==============================*/

const bg=document.querySelector(".background");

document.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

bg.style.transform=`translate(${x*20}px,${y*20}px)`;

});


/*==============================
SMOOTH FADE HERO
==============================*/

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});


/*==============================
CONSOLE MESSAGE
==============================*/

console.log("%cWelcome to Jan Russel's Portfolio","color:#3b82f6;font-size:18px;font-weight:bold;");


/*==============================
CAROUSEL FUNCTIONALITY
==============================*/

function changeSlide(button, direction){

const carousel = button.closest('.carousel-container');

const slides = carousel.querySelectorAll('.carousel-slide');

const dots = carousel.querySelectorAll('.dot');

let currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));

let newIndex = (currentIndex + direction + slides.length) % slides.length;

slides[currentIndex].classList.remove('active');

dots[currentIndex].classList.remove('active');

slides[newIndex].classList.add('active');

dots[newIndex].classList.add('active');

}

function currentSlide(dot, index){

const carousel = dot.closest('.carousel-container');

const slides = carousel.querySelectorAll('.carousel-slide');

const dots = carousel.querySelectorAll('.dot');

const currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));

slides[currentIndex].classList.remove('active');

dots[currentIndex].classList.remove('active');

slides[index].classList.add('active');

dots[index].classList.add('active');

}

const carouselContainers = document.querySelectorAll('.carousel-container');

if(carouselContainers.length){

setInterval(()=>{

carouselContainers.forEach(carousel=>{

const slides = carousel.querySelectorAll('.carousel-slide');

const dots = carousel.querySelectorAll('.dot');

const currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));

const nextIndex = (currentIndex + 1) % slides.length;

slides[currentIndex].classList.remove('active');

dots[currentIndex].classList.remove('active');

slides[nextIndex].classList.add('active');

dots[nextIndex].classList.add('active');

});

}, 4000);

}
