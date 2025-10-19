function sistemaCalificacion(puntuacion) {
    if (typeof puntuacion !== "number" || puntuacion < 0 || puntuacion > 100) {
        return "Puntuación inválida";
    }

    let letra;
    if (puntuacion >= 90) letra = "A";
    else if (puntuacion >= 80) letra = "B";
    else if (puntuacion >= 70) letra = "C";
    else if (puntuacion >= 60) letra = "D";
    else letra = "F";

    let estado = letra === "F" ? "Reprobado" : "Aprobado";
    return `Nota: ${letra} - ${estado}`;
}

console.log(sistemaCalificacion(85));
console.log(sistemaCalificacion(42));
console.log(sistemaCalificacion("hola"));

// Se recibe una puntuación (0-100) y se convierte en calificación con letra.