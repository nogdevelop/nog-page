const header = document.querySelector(".header");
const hero = document.querySelector(".hero");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#menu");

if (header && hero) {
  const markHeader = () => {
    header.classList.toggle("is-solid", window.scrollY > hero.offsetHeight - 72);
  };
  markHeader();
  window.addEventListener("scroll", markHeader, { passive: true });
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Fechar" : "Menu";
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    });
  });
}
