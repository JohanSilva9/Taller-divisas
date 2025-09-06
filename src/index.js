import "./sass/app.scss";
import header from "./components/header.js";
import footer from "./components/footer.js";
import inicioPage from "./pages/inicioPage.js";
import conversorPage from "./pages/conversorPage.js";
import configPage from "./pages/configPage.js";
import acercaPage from "./pages/acercaPage.js";

const app = document.getElementById("app");

function renderPage(page) {
  app.innerHTML = "";
  app.appendChild(header());
  app.appendChild(page()); 
  app.appendChild(footer());
}

function navigate(route) {
  switch (route) {
    case "inicio":
      renderPage(inicioPage);
      break;
    case "conversor":
      renderPage(conversorPage);
      break;
    case "config":
      renderPage(configPage);
      break;
    case "acerca":
      renderPage(acercaPage);
      break;
    default:
      renderPage(inicioPage);
  }
}

window.addEventListener("hashchange", () => {
  const route = location.hash.slice(1);
  navigate(route);
});


navigate(location.hash.slice(1) || "inicio");

