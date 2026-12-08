/* Hamburger menu */
const navBtn = document.querySelector(".nav-btn");
const navLinks = document.querySelectorAll(".nav-link");
const hamburgerCloseBtn = document.querySelector(".hamburger-close");
const hamburgerOpenBtn = document.querySelector(".hamburger-open");
const hamburgerBtn = document.querySelector(".hamburger-btn");

hamburgerBtn.addEventListener("click", function() {
   navBtn.classList.toggle("active");
   if (navBtn.classList.contains("active")) {
      hamburgerOpenBtn.style.display = "none";
      hamburgerCloseBtn.style.display = "block";
   } else {
      hamburgerOpenBtn.style.display = "block";
      hamburgerCloseBtn.style.display = "none";
   }
})

navLinks.forEach(links => {
   links.addEventListener("click", function() {
      navBtn.classList.toggle("active");
      hamburgerOpenBtn.style.display = "block";
      hamburgerCloseBtn.style.display = "none";
   })
})