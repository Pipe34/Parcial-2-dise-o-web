let numeros = [4, 10, 2, 33, 18, 7, 25];

function mayorMenor(arr) {
    return {
        mayor: Math.max(...arr),
        menor: Math.min(...arr)
    };
}

function calcularPromedio(arr) {
    return arr.reduce((sum, n) => sum + n, 0) / arr.length;
}

function filtrarPares(arr) {
    return arr.filter(n => n % 2 === 0);
}

function ordenarAscendente(arr) {
    return [...arr].sort((a, b) => a - b);
}

console.log("Mayor y menor:", mayorMenor(numeros));
console.log("Promedio:", calcularPromedio(numeros));
console.log("Números pares:", filtrarPares(numeros));
console.log("Ordenados:", ordenarAscendente(numeros));

// Se crean funciones para encontrar el mayor/menor, calcular promedio, filtrar pares y ordenar.