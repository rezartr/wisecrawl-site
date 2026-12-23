// Tabs: the demo on the home page and the install choice in the guide.
for (const list of document.querySelectorAll("[role=tablist]")) {
  const tabs = [...list.querySelectorAll("[role=tab]")];
  const show = (tab) => {
    for (const other of tabs) {
      const on = other === tab;
      other.setAttribute("aria-selected", on);
      other.tabIndex = on ? 0 : -1;
      document.getElementById(other.getAttribute("aria-controls")).hidden = !on;
    }
  };
  list.addEventListener("click", (event) => { const tab = event.target.closest("[role=tab]"); if (tab) show(tab); });
  list.addEventListener("keydown", (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
    show(next); next.focus();
  });
  show(tabs[0]);
}
// Copy buttons
for (const button of document.querySelectorAll(".say button, .cmd button")) button.addEventListener("click", async () => {
  const text = button.previousElementSibling;
  try { await navigator.clipboard.writeText(text.textContent); button.textContent = "Copied"; }
  catch { getSelection().selectAllChildren(text); button.textContent = "Selected"; }
  setTimeout(() => { button.textContent = "Copy"; }, 1500);
});
// Mark the section being read in the guide's list
const links = [...document.querySelectorAll(".toc a")];
if (links.length) {
  const mark = () => {
    const parts = links.map((link) => document.getElementById(link.hash.slice(1)));
    let at = parts.findLastIndex((part) => part.getBoundingClientRect().top < 200);
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) at = parts.length - 1;
    links.forEach((link, i) => {
      const on = i === Math.max(at, 0);
      if (on && !link.classList.contains("on")) link.parentElement.scrollTo({ left: link.offsetLeft - 20 });
      link.classList.toggle("on", on);
    });
  };
  addEventListener("scroll", mark, { passive: true });
  mark();
}
