export default function button({ text, className = "", onClick = null }) {
  const btn = document.createElement("button");
  btn.textContent = text;
  if (className) btn.classList.add(className);
  if (onClick) btn.addEventListener("click", onClick);
  return btn;
}
