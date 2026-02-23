/*************************************************
                GLOBAL VARIABLES
**************************************************/
let slideIndex = 0;
let slideContainer;
let totalImages;
let autoSlider;

/*************************************************
                PAGE LOAD
**************************************************/
document.addEventListener("DOMContentLoaded", function(){

/* ================= LOGIN VALIDATION ================= */

const form = document.querySelector(".login-form");
const emailInput = form.querySelector("input[type='text']");
const passwordInput = form.querySelector("input[type='password']");

form.addEventListener("submit", function(e){

  if(emailInput.value.trim() === "" || 
     passwordInput.value.trim() === ""){

    e.preventDefault();
    alert("All fields are required!");
  }
  else if(passwordInput.value.length < 6){
    e.preventDefault();
    alert("Password must be minimum 6 characters!");
  }
  else{
    alert("Login Successful!");
  }

});


/* ================= 5 MOUSE EVENTS ================= */

let loginBox = document.querySelector(".login-section");

loginBox.addEventListener("click", () => 
  console.log("Mouse Clicked"));

loginBox.addEventListener("dblclick", () => 
  alert("Double Clicked"));

loginBox.addEventListener("mouseover", () => 
  loginBox.style.background = "#ecfdf5");

loginBox.addEventListener("mouseout", () => 
  loginBox.style.background = "white");

loginBox.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  alert("Right Click Disabled");
});


/* ================= 5 KEYBOARD EVENTS ================= */

document.addEventListener("keydown", () => 
  console.log("Key Down"));

document.addEventListener("keyup", () => 
  console.log("Key Up"));

document.addEventListener("keypress", () => 
  console.log("Key Press"));

emailInput.addEventListener("focus", () => 
  console.log("Email Focus"));

passwordInput.addEventListener("blur", () => 
  console.log("Password Blur"));


/* ================= TAB SWITCH RESTRICTION ================= */

document.addEventListener("visibilitychange", function(){
  if(document.hidden){
    alert("Tab Switching is Restricted!");
  }
});


/* ================= RIGHT CARD CAROUSEL ================= */

let cards = document.querySelectorAll(".card");
let dots = document.querySelectorAll(".dot");
let index = 0;

function showCard(i){
  cards.forEach(c => c.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  cards[i].classList.add("active");
  dots[i].classList.add("active");
}

setInterval(() => {
  index = (index + 1) % cards.length;
  showCard(index);
}, 2500);


/* ================= TOP IMAGE SLIDER ================= */

slideContainer = document.querySelector(".slides");
const slideImages = document.querySelectorAll(".slides img");
totalImages = slideImages.length;

autoSlider = setInterval(() => {
  slideIndex++;
  if (slideIndex >= totalImages) {
    slideIndex = 0;
  }
  slideContainer.style.transform =
    `translateX(-${slideIndex * 100}%)`;
}, 3000);

/* Pause on Hover */
const sliderBox = document.querySelector(".slider");

sliderBox.addEventListener("mouseenter", () => {
  clearInterval(autoSlider);
});

sliderBox.addEventListener("mouseleave", () => {
  autoSlider = setInterval(() => {
    slideIndex++;
    if (slideIndex >= totalImages) {
      slideIndex = 0;
    }
    slideContainer.style.transform =
      `translateX(-${slideIndex * 100}%)`;
  }, 3000);
});


/* ================= BUTTON VALIDATION COLOR ================= */

let btn = document.querySelector(".login-form button");

btn.addEventListener("mouseenter", function(){

  if(emailInput.value.trim() === "" ||
     passwordInput.value.trim() === ""){
    btn.style.background = "red";
  }
  else{
    btn.style.background = "#10b981";
  }

});


/* ================= SCROLL EVENT ================= */

window.addEventListener("scroll", function(){
  console.log("Page Scrolling...");
});

});  // END DOMContentLoaded



/*************************************************
    GLOBAL FUNCTION FOR ARROW BUTTONS
**************************************************/
function moveSlide(direction){

  slideIndex += direction;

  if (slideIndex < 0) {
    slideIndex = totalImages - 1;
  }

  if (slideIndex >= totalImages) {
    slideIndex = 0;
  }

  slideContainer.style.transform =
    `translateX(-${slideIndex * 100}%)`;
}
