// Typing Animation
const roles = [
  "Senior Backend Engineer",
  "Java & Spring Boot Specialist",
  "System Design Enthusiast",
  "Cloud & DevOps Learner"
];

let i = 0;
let j = 0;
let currentRole = "";
let isDeleting = false;
let typingElement = document.getElementById("typing");

function typeEffect() {
  currentRole = roles[i];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, j--);
  } else {
    typingElement.textContent = currentRole.substring(0, j++);
  }

  if (!isDeleting && j === currentRole.length + 1) {
    setTimeout(() => isDeleting = true, 1000);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % roles.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// Skills Hover Effect
const skills = document.querySelectorAll(".skills span");

skills.forEach(skill => {
  skill.addEventListener("mouseover", () => {
    skill.style.transform = "scale(1.1)";
  });

  skill.addEventListener("mouseout", () => {
    skill.style.transform = "scale(1)";
  });
});

// AOS Init
AOS.init();

// Particles
particlesJS("particles-js",{
particles:{
number:{value:80},
size:{value:3},
move:{speed:2},
line_linked:{enable:true},
color:{value:"#38bdf8"}
}
});

(function () {
    emailjs.init("_WywTAMtsHPFC-FNQ");
})();

document.getElementById("contact-form")
.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_1rtearg",
        "template_b8ex9ps",
        this
    )
    .then(function () {
        alert("Message Sent Successfully ✅");
        document.getElementById("contact-form").reset();
    })
    .catch(function (error) {
        alert("Failed to Send ❌");
        console.log("Error:", error);
    });

});