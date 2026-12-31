(() => {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }
  document.querySelectorAll("#primary-nav a").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  async function copyValue(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const original = button.textContent;
      try {
        await copyValue(button.dataset.copy);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      window.setTimeout(() => { button.textContent = original; }, 1600);
    });
  });

  document.querySelectorAll("[data-print-resume]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  const pdfFrame = document.querySelector("[data-pdf-frame]");
  if (pdfFrame) {
    fetch("assets/Prakhar_Kashyap_Resume.pdf", { method: "HEAD" })
      .then((response) => {
        if (response.ok) pdfFrame.src = "assets/Prakhar_Kashyap_Resume.pdf";
      })
      .catch(() => {});
  }

  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.projectFilter;
      document.querySelectorAll("[data-project-filter]").forEach((item) => item.classList.toggle("active", item === button));
      document.querySelectorAll("[data-project-category]").forEach((card) => {
        card.classList.toggle("hidden", category !== "all" && card.dataset.projectCategory !== category);
      });
    });
  });
  document.querySelectorAll("[data-project-expand]").forEach((button) => {
    button.addEventListener("click", () => {
      const details = button.closest(".project-card").querySelector(".project-details");
      const open = details.classList.toggle("open");
      button.textContent = open ? "Hide details" : "Show details";
      button.setAttribute("aria-expanded", String(open));
    });
  });

  if (window.jQuery) {
    window.jQuery(() => {
      window.jQuery("body").hide().fadeIn(180);
      window.jQuery("a[href]").on("click", function (event) {
        const href = window.jQuery(this).attr("href");
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http") || href.startsWith("assets/")) return;
        event.preventDefault();
        const destination = href;
        window.jQuery("body").fadeOut(120, () => { window.location.href = destination; });
      });
    });
  }
})();
