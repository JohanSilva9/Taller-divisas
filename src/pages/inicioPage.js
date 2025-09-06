export default function inicioPage() {
  const section = document.createElement("section");
  section.classList.add("inicio-page");

  const title = document.createElement("h2");
  title.textContent = "Bienvenido al Conversor de Divisas";
  section.appendChild(title);

  const p = document.createElement("p");
  p.textContent = "Usa el menú superior para navegar al conversor o configurar tasas.";
  section.appendChild(p);

  return section;
}
