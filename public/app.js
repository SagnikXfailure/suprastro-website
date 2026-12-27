(function () {
  const API_URL =
    "https://api.github.com/repos/SagnikXfailure/SuprAstro-Downloads/releases/latest";

  async function hydrateLatestRelease() {
    try {
      const res = await fetch(API_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return;
      const release = await res.json();
      const exe = (release.assets || []).find(
        (a) => a.name === "SuprAstro_Setup.exe"
      );
      if (!exe) return;

      const sizeMiB = (exe.size / (1024 * 1024)).toFixed(2);
      const metaEl = document.getElementById("release-meta");
      if (metaEl && release.tag_name) {
        metaEl.textContent = `${release.tag_name} · ${sizeMiB} MiB · x64`;
      }

      document.querySelectorAll("[data-download-link]").forEach((el) => {
        el.setAttribute("href", exe.browser_download_url);
      });

      const pageLink = document.getElementById("release-page-link");
      if (pageLink && release.html_url) {
        pageLink.setAttribute("href", release.html_url);
      }

      const shaEl = document.getElementById("release-sha256");
      if (shaEl && exe.digest && exe.digest.startsWith("sha256:")) {
        shaEl.textContent = exe.digest.slice(7).toUpperCase();
      }
    } catch {
      // Static fallback links remain active.
    }
  }

  hydrateLatestRelease();
})();
