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
function goTo(i) {
    index = (i + total) % total;
    track.style.transform = "translateX(-" + (index * 100) + "%)";

    var dots = dotsBox.querySelectorAll(".dot");
    for (var j = 0; j < dots.length; j++) {
      if (j === index) {
        dots[j].classList.add("active");
      } else {
        dots[j].classList.remove("active");
      }
    }
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () {
      goTo(index + 1);
    }, 5000);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
      restart();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
      restart();
    });
  }

  goTo(0);
  restart();
}

function initPasswordToggle() {
  var buttons = document.querySelectorAll(".toggle-pw");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      var input = this.previousElementSibling;
      if (!input) return;

      if (input.type === "password") {
        input.type = "text";
        this.textContent = "Fshih";
      } else {
        input.type = "password";
        this.textContent = "Shfaq";
      }
    });
  }
}
  function goTo(i) {
    index = (i + total) % total;
    track.style.transform = "translateX(-" + (index * 100) + "%)";

    var dots = dotsBox.querySelectorAll(".dot");
    for (var j = 0; j < dots.length; j++) {
      if (j === index) {
        dots[j].classList.add("active");
      } else {
        dots[j].classList.remove("active");
      }
    }
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () {
      goTo(index + 1);
    }, 5000);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
      restart();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
      restart();
    });
  }

  goTo(0);
  restart();
}