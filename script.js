// Objeto con los datos curiosos para los 10 países
const datosCuriosos = {
    "Francia": "Dato Curioso: Francia es el país con más premios Nobel de Literatura.",
    "España": "Dato Curioso: El tren de alta velocidad español (AVE) es uno de los más extensos de Europa.",
    "Estados Unidos": "Dato Curioso: Estados Unidos tiene la carretera más larga del mundo, que atraviesa 14 estados.",
    "China": "Dato Curioso: China tiene más de 5,000 años de historia registrada y más de 300 idiomas vivos.",
    "Italia": "Dato Curioso: Italia alberga la mayor cantidad de sitios Patrimonio de la Humanidad por la UNESCO en el mundo.",
    "Turquía": "Dato Curioso: La ciudad de Estambul es la única metrópolis que se extiende por dos continentes (Europa y Asia).",
    "México": "Dato Curioso: México fue el lugar de nacimiento del chocolate, el maíz y el chile.",
    "Reino Unido": "Dato Curioso: El Big Ben es en realidad el apodo de la campana, no de la torre.",
    "Alemania": "Dato Curioso: Alemania tiene más de 1,500 tipos diferentes de salchichas.",
    "Grecia": "Dato Curioso: La civilización griega antigua sentó las bases de la democracia moderna."
};

// Función principal para manejar el clic en el botón de la tarjeta
function mostrarDatoCurioso(evento) {
    const nombrePais = evento.target.getAttribute('data-pais');
    const elementoResultado = document.getElementById('texto-curioso');
    const dato = datosCuriosos[nombrePais];
    
    if (dato) {
        elementoResultado.innerHTML = `<strong>${nombrePais}:</strong> ${dato}`;
        elementoResultado.style.color = 'var(--color-accent)'; 
        elementoResultado.style.fontWeight = 'normal';
    } else {
        elementoResultado.textContent = "No hay datos curiosos disponibles para este país.";
        elementoResultado.style.color = '#ff0000';
    }
}

// 4. Agregar el evento a todos los botones con la clase 'btn-details'
const botones = document.querySelectorAll('.btn-details');

botones.forEach(boton => {
    boton.addEventListener('click', mostrarDatoCurioso);
});

console.log('JavaScript de interactividad de países cargado.');