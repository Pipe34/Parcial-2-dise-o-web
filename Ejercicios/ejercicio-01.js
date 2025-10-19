let nombre = "Ana";
let edad = 20;
let promedio = 8.5;
let semestre = 3;

let mensaje = `Estudiante: ${nombre}, Edad: ${edad}, Promedio: ${promedio}, Semestre: ${semestre}\n`;

if (promedio >= 9) {
    mensaje += "Estado académico: Excelente";
} else if (promedio >= 7) {
    mensaje += "Estado académico: Bueno";
} else if (promedio >= 5) {
    mensaje += "Estado académico: Regular";
} else {
    mensaje += "Estado académico: Reprobado";
}

console.log(mensaje);
// Se declaran variables para guardar datos de un estudiante.
// Se evalúa su estado académico según el promedio.