import button from "./buttons.js";

export default function menu(onSelect) {
  const nav = document.createElement("nav");
  nav.classList.add("menu");

  const items = ["Inicio", "Ionic", "React Native", "Android", "Consultar Logs"];

  items.forEach(item => {
    const btn = button({
      text: item,
      className: "menu-btn",
      onClick: () => onSelect(item)
    });
    nav.appendChild(btn);
  });

  return nav;
}
