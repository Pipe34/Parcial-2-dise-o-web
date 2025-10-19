let estudiantes = [
    { nombre: "Sebastian", promedio: 7 },
    { nombre: "Cesar", promedio: 8.5 },
    { nombre: "Ana", promedio: 5 }
];

let estudiantesConEstado = estudiantes.map(est => ({
    ...est,
    estado: est.promedio >= 6 ? "Aprobado" : "Reprobado"
}));

console.log(estudiantesConEstado);

// El .map() recorre cada elemento del arreglo original sin modificarlo en cada vuelta.
// Calcula si el promedio es mayor o igual a 3.0. Crea un nuevo objeto copiando las propiedades anteriores (...est)
// y agregando una nueva (estado).