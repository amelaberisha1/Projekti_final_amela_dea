document.addEventListener("DOMContentLoaded", function () {
  setActiveLink();
  initMenu();
  initSlider();
  initPasswordToggle();
  initForms();
});

function setActiveLink() {
  var page = location.pathname.split("/").pop() || "home.html";
  var links = document.querySelectorAll("nav a");

  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === page) {
      links[i].classList.add("active");
    } else {
      links[i].classList.remove("active");
    }
  }
}

function initMenu() {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

function initSlider() {
  var slider = document.querySelector(".slider");
  if (!slider) return;

  var track = slider.querySelector(".slides");
  var total = track.children.length;
  var dotsBox = slider.querySelector(".dots");
  var prevBtn = slider.querySelector(".prev");
  var nextBtn = slider.querySelector(".next");
  var index = 0;
  var timer;

  for (var i = 0; i < total; i++) {
    (function (slideIndex) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.addEventListener("click", function () {
        goTo(slideIndex);
        restart();
      });
      dotsBox.appendChild(dot);
    })(i);
  }
