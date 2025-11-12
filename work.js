const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {
  const linkPopup = card.nextElementSibling;
  const linkTag = linkPopup.querySelector("a");
  const linkURL = card.getAttribute("data-link");

  linkTag.href = linkURL;
  linkTag.textContent = linkURL;

  card.addEventListener("click", () => {
    // Remove active state from all other cards
    document.querySelectorAll(".project-card").forEach((c) => {
      if (c !== card) c.classList.remove("active");
    });
    document.querySelectorAll(".link-popup").forEach((popup) => {
      if (popup !== linkPopup) popup.classList.remove("show-link");
    });

    // Toggle current card
    card.classList.toggle("active");
    linkPopup.classList.toggle("show-link");
  });
});
