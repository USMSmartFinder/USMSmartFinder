/* Shared navigation + footer. To add a page, add one line to "pages". */
(function () {
  const pages = [["index.html","Home"],["map.html","Map"],["background.html","Background"],["markers.html","Markers"],["faq.html","FAQ"],["contact.html","Contact"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const links = pages.map(([h, l]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin",
    `<header class="topbar"><a class="logo" href="index.html">USM Smart Finder</a><nav aria-label="Main">${links}</nav></header>`);
  if (!document.body.hasAttribute("data-nofooter"))
    document.body.insertAdjacentHTML("beforeend", `<footer>USM Smart Finder · LEM313 Group 7 · Map data © OpenStreetMap contributors</footer>`);
})();
