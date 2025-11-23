
const ingredientes = {
    "Pay de Limón": [
        "--  Galletas Marías",
        "--  Leche condensada",
        "--  Leche evaporada",
        "--  Jugo de limón",
        "--  Crema"
    ],
    "Gelatina de Fresa": [
        "--  Gelatina sabor fresa",
        "--  Agua caliente",
        "--  Agua fría",
        "--  Fresas picadas (opcional)"
    ],
    "Flan Casero": [
        "--  Huevos",
        "--  Leche evaporada",
        "--  Leche condensada",
        "--  Azúcar",
        "--  Vainilla"
    ],
    "Brownies": [
        "--  Harina",
        "--  Mantequilla",
        "--  Azúcar",
        "--  Chocolate derretido",
        "--  Huevos"
    ],
    "Pastel Tres Leches": [
        "--  Harina",
        "--  Huevos",
        "--  Leche evaporada",
        "--  Leche condensada",
        "--  Crema"
    ],
    "Galletas de Mantequilla": [
        "--  Harina",
        "--  Mantequilla",
        "--  Azúcar",
        "--  Huevo",
        "--  Vainilla"
    ],
    "Arroz con Leche": [
        "--  Arroz",
        "--  Leche",
        "--  Canela",
        "--  Azúcar",
        "--  Pasas (opcional)"
    ],
    "Paletas de Yogur": [
        "--  Yogur",
        "--  Frutas",
        "--  Miel",
        "--  Palitos para paleta"
    ]
};

document.querySelectorAll(".postre button").forEach(boton => {
    boton.addEventListener("click", (e) => {
        const titulo = e.target.parentElement.querySelector("h3").innerText;
        const lista = ingredientes[titulo].join("\n");

        alert("Ingredientes de " + titulo + ":\n\n" + lista);
    });
});
