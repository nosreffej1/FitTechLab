// ano no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// menu mobile
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => nav.classList.remove("is-open"))
  );
}

// animação ao rolar
const animated = document.querySelectorAll("[data-animate]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(
            () => entry.target.classList.add("is-visible"),
            Number(delay)
          );
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  animated.forEach((el) => observer.observe(el));
} else {
  animated.forEach((el) => el.classList.add("is-visible"));
}

// FAQ accordion
const faqItems = document.querySelectorAll("[data-faq]");

faqItems.forEach((item) => {
  const answer = item.querySelector(".faq-answer");
  const icon = item.querySelector(".faq-icon");

  item.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((i) => {
      i.classList.remove("open");
      const a = i.querySelector(".faq-answer");
      const ic = i.querySelector(".faq-icon");
      if (a) a.style.maxHeight = null;
      if (ic) ic.textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      icon.textContent = "−";
    }
  });
});
