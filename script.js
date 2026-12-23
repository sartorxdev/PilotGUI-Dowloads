(() => {
  const links = window.PILOTGUI_DOWNLOADS || {};
  const setup = (id, url, platform) => {
    const button = document.getElementById(id);
    if (!button) return;
    if (typeof url === "string" && url.trim()) {
      try {
        const parsed = new URL(url, window.location.href);
        if (["https:", "http:", "file:"].includes(parsed.protocol)) {
          button.href = parsed.href;
          button.setAttribute("download", "");
          button.removeAttribute("target");
          button.classList.remove("is-unconfigured");
          return;
        }
      } catch (_) {}
    }
    button.href = "#";
    button.classList.add("is-unconfigured");
    button.addEventListener("click", (event) => {
      event.preventDefault();
      alert("O link de download para " + platform + " não está configurado.");
    });
  };
  setup("windows-download", links.windows, "Windows");
  setup("mac-download", links.mac, "macOS");
})();
