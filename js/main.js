(function () {
  "use strict";
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      contactForm.classList.add("was-validated");

      const modalEl = document.getElementById("successModal");
      if (modalEl && window.bootstrap) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }

      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
})();
