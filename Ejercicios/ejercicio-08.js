const num1 = 10;
const num2 = 5;

const suma = num1 + num2;
const resta = num1 - num2;
const multiplicacion = num1 * num2;

const division = num2 !== 0 ? num1 / num2 : "Error: división por cero";
const modulo = num2 !== 0 ? num1 % num2 : "Error: módulo por cero";

const promedio = (num1 + num2) / 2;

console.log(`Número 1: ${num1}`);
console.log(`Número 2: ${num2}`);
console.log(`Suma: ${suma}`);
console.log(`Resta: ${resta}`);
console.log(`Multiplicación: ${multiplicacion}`);
console.log(`División: ${division}`);
console.log(`Módulo: ${modulo}`);
console.log(`Promedio: ${promedio}`);

if (num1 > num2) {
  console.log(`${num1} es mayor que ${num2}`);
} else if (num1 < num2) {
  console.log(`${num1} es menor que ${num2}`);
} else {
  console.log(`${num1} y ${num2} son iguales`);
}

//Se declaran dos variables num1 y num2. y se calculan las operaciones básicas con los operadores.
// Antes de dividir o usar módulo, se verifica si num2 es diferente de 0 para evitar errores y 
// Se calcula el promedio sumando ambos y dividiendo entre 2, Con una estructura if/else if/else, se compara cuál número es mayor, menor o igual.
// Y por ultimo, todos los resultados se muestran con mensajes claros en la consola.