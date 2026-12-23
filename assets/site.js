/* Set repo to your GitHub repository URL (no trailing slash),
   e.g. https://github.com/yourname/bio-server-panel
   Download links then point to the latest Release asset. */
const SITE_CONFIG = {
  repo: "",
};

(function () {
  const repo = (SITE_CONFIG.repo || "").replace(/\/+$/, "");

  document.querySelectorAll("[data-repo-link]").forEach((el) => {
    if (!repo) { el.style.display = "none"; return; }
    const kind = el.dataset.repoLink;
    if (kind === "exe") el.setAttribute("href", repo + "/releases/latest/download/bio-server-panel.exe");
    else if (kind === "releases") el.setAttribute("href", repo + "/releases/latest");
    else el.setAttribute("href", repo);
  });

  const tip = document.getElementById("repo-tip");
  if (tip && !repo) tip.style.display = "block";

  // Copy code blocks
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.innerText.trim());
        const old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = old; }, 1600);
      } catch {
        btn.textContent = "Failed";
        setTimeout(() => { btn.textContent = "Copy"; }, 1600);
      }
    });
  });

  // Highlight the current section in the nav
  const links = Array.from(document.querySelectorAll(".nav-links a"));
  if ("IntersectionObserver" in window && links.length) {
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }
})();
