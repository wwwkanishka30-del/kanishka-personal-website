const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const config = window.PORTFOLIO_CONFIG || {};
const emailLink = document.querySelector("#email-link");
const linkedinLink = document.querySelector("#linkedin-link");
const githubLink = document.querySelector("#github-link");

if (config.email && !config.email.includes("YOUR_EMAIL")) {
  emailLink.href = `mailto:${config.email}`;
} else {
  emailLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your email address in config.js before publishing.");
  });
}
function setProfileLink(element, url, label) {
  if (url && /^https?:\/\//i.test(url)) {
    element.href = url;
  } else {
    element.addEventListener("click", event => {
      event.preventDefault();
      alert(`Please add your ${label} URL in config.js before publishing.`);
    });
  }
}
setProfileLink(linkedinLink, config.linkedin, "LinkedIn");
setProfileLink(githubLink, config.github, "GitHub");
