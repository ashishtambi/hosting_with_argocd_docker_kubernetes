(function () {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((item) => observer.observe(item));
  } else {
    revealElements.forEach((item) => item.classList.add("is-visible"));
  }

  const buttons = document.querySelectorAll(".toggle-btn");
  if (buttons.length > 0) {
    const priceBlocks = document.querySelectorAll(".price[data-monthly][data-yearly]");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const mode = button.dataset.billing;
        priceBlocks.forEach((price) => {
          const targetValue = mode === "yearly" ? price.dataset.yearly : price.dataset.monthly;
          const valueNode = price.querySelector(".price-value");
          const unitNode = price.querySelector(".price-unit");

          if (valueNode) {
            valueNode.textContent = targetValue;
          }

          if (unitNode) {
            unitNode.textContent = mode === "yearly" ? "/year" : "/month";
          }
        });
      });
    });
  }

  const chatLaunch = document.getElementById("chatLaunch");
  const chatClose = document.getElementById("chatClose");
  const chatWidget = document.getElementById("chatWidget");

  function setChatOpen(nextState) {
    if (!chatWidget || !chatLaunch) {
      return;
    }

    chatWidget.classList.toggle("open", nextState);
    chatLaunch.setAttribute("aria-expanded", String(nextState));
  }

  if (chatLaunch && chatWidget) {
    chatLaunch.addEventListener("click", () => {
      const shouldOpen = !chatWidget.classList.contains("open");
      setChatOpen(shouldOpen);
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", () => setChatOpen(false));
  }
})();
