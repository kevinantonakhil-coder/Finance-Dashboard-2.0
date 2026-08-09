const navigationButtons = document.querySelectorAll(".nav-tab");
const appPages = document.querySelectorAll(".app-page");

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetPageId = button.dataset.pageTarget;

    appPages.forEach((page) => {
      page.hidden = page.id !== targetPageId;
    });

    navigationButtons.forEach((navButton) => {
      navButton.classList.remove("active");
    });

    button.classList.add("active");
  });
});