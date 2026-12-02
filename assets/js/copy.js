// "Copy BibTeX" buttons: copy the text of the element named in data-copy.
// If the clipboard is unavailable, show that text selected so it can be copied by hand.
(function () {
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    const source = document.getElementById(button.getAttribute("data-copy"));
    if (!source) return;
    const label = button.textContent;
    let timer;

    function done(text) {
      button.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(function () { button.textContent = label; }, 2000);
    }

    // Older or stricter browsers: select the text and try the legacy copy command.
    function showForManualCopy() {
      source.hidden = false;
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try { copied = document.execCommand("copy"); } catch (e) {}
      if (copied) {
        selection.removeAllRanges();
        source.hidden = true;
        done("Copied!");
      } else {
        done("Press Ctrl/⌘+C to copy");
      }
    }

    button.addEventListener("click", function () {
      if (!navigator.clipboard) return showForManualCopy();
      navigator.clipboard.writeText(source.textContent).then(function () { done("Copied!"); }, showForManualCopy);
    });
  });
})();
