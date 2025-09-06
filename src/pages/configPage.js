export default function configPage() {
    const section = document.createElement('section');
    section.classList.add('config-page');

    const title = document.createElement('h2');
    title.textContent = "Configuración de Tasas";
    section.appendChild(title);


    let tasas = {
        "USD": { "EUR": 0.9, "COP": 4000 },
        "EUR": { "USD": 1.1, "COP": 4500 },
        "COP": { "USD": 0.00025, "EUR": 0.00022 }
    };
    const guardadas = localStorage.getItem("tasasDivisas");
    if (guardadas) {
        tasas = JSON.parse(guardadas);
    }

    const lista = document.createElement('div');
    lista.classList.add('lista-tasas');

    Object.keys(tasas).forEach(origen => {
        Object.keys(tasas[origen]).forEach(destino => {
            const div = document.createElement('div');
            div.classList.add('tasa-item');

            const label = document.createElement('label');
            label.textContent = `${origen} → ${destino}`;
            div.appendChild(label);

            const input = document.createElement('input');
            input.type = "number";
            input.value = tasas[origen][destino];
            input.step = "any";
            input.onchange = (e) => {
                tasas[origen][destino] = parseFloat(e.target.value);
            };
            div.appendChild(input);

            // Botón eliminar
            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = "Eliminar";
            btnEliminar.onclick = () => {
                delete tasas[origen][destino];
                if (Object.keys(tasas[origen]).length === 0) {
                    delete tasas[origen]; 
                }
                localStorage.setItem("tasasDivisas", JSON.stringify(tasas));
                alert(`Tasa ${origen} → ${destino} eliminada`);
                location.reload(); 
            };
            div.appendChild(btnEliminar);

            lista.appendChild(div);
        });
    });

    section.appendChild(lista);

    // Botón guardar
    const btnGuardar = document.createElement('button');
    btnGuardar.textContent = "Guardar Cambios";
    btnGuardar.onclick = () => {
        localStorage.setItem("tasasDivisas", JSON.stringify(tasas));
        alert("Tasas actualizadas ✅");
    };
    section.appendChild(btnGuardar);

    return section;
}
