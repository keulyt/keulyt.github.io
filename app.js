(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);

  $("year").textContent = new Date().getFullYear();

  // Mobile menu
  const menu = $("menu"), menuButton = $("menuButton");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.textContent = open ? "Close" : "Menu";
  };
  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Contact form (EmailJS)
  const form = $("contactForm"), button = $("formSubmit"), status = $("formStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      await window.emailjs.sendForm("service_n07qg9n", "template_pi5o6sg", form, { publicKey: "WcKIsGzx8-C4X1FMK" });
      form.reset();
      status.textContent = "Message sent. Thank you, I'll reply by email.";
    } catch (err) {
      console.error("Contact form:", err);
      status.textContent = "The message didn't send. Please email ops@platformedgesolutions.com instead.";
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
})();
