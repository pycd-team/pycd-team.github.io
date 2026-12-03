// Copy buttons on BibTeX citation cards (layouts/_markup/render-codeblock-bibtex.html).
(() => {
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for browsers or contexts without the async clipboard API.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  document.querySelectorAll(".cd-bib").forEach((card) => {
    const button = card.querySelector(".cd-bib__copy");
    const label = card.querySelector(".cd-bib__copytext");
    const raw = card.querySelector(".cd-bib__raw").value;
    let timer;
    button.addEventListener("click", async () => {
      const ok = await copy(raw);
      label.textContent = ok ? "Copied" : "Press ⌘C";
      button.classList.toggle("is-done", ok);
      if (!ok) {
        const range = document.createRange();
        range.selectNodeContents(card.querySelector(".cd-bib__body"));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = "Copy";
        button.classList.remove("is-done");
      }, 1800);
    });
  });
})();
