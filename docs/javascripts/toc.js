// Collapsible "On this page" list:
// sub-sections are folded; the section you are reading opens automatically,
// and the arrow button opens/closes any section by hand.
document$.subscribe(function () {
  document.querySelectorAll(".md-nav--secondary .md-nav__item").forEach(function (item) {
    var sub = item.querySelector(":scope > nav.md-nav");
    if (!sub || item.querySelector(":scope > .toc-toggle")) return;

    item.classList.add("toc-has-children");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toc-toggle";
    btn.setAttribute("aria-label", "Expand or collapse section");
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      var isOpen = getComputedStyle(sub).display !== "none";
      item.classList.toggle("toc-open", !isOpen);
      item.classList.toggle("toc-closed", isOpen);
    });
    item.insertBefore(btn, sub);
  });
});
