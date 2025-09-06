export default function acercaPage() {
    const section = document.createElement('section');
    section.classList.add('acerca-page');

    const title = document.createElement('h2');
    title.textContent = "Acerca de la aplicación";
    section.appendChild(title);

    const p = document.createElement('p');
    p.textContent = "Esta aplicación es un conversor de divisas sencillo y práctico que permite calcular el valor de una moneda en otra en tiempo real. Su diseño ligero y fácil de usar incluye un menú de navegación, opciones de configuración y una interfaz intuitiva con colores neutros que brindan una experiencia clara y agradable";
    section.appendChild(p);

    return section;
}
