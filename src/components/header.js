export default function header() {
  const headerEl = document.createElement("header");
  headerEl.classList.add("main-header");

  const nav = document.createElement("nav");

  const links = [
    { text: "Inicio", route: "#inicio" },
    { text: "Conversor", route: "#conversor" },
    { text: "Configuración", route: "#config" },
    { text: "Acerca", route: "#acerca" }
  ];

  links.forEach(link => {
    const a = document.createElement("a");
    a.href = link.route;
    a.textContent = link.text;
    nav.appendChild(a);
  });

  headerEl.appendChild(nav);
  return headerEl;
}
