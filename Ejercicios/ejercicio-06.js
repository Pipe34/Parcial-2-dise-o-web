const numero = 7; 
console.log(`Tabla de multiplicar del ${numero}:`);

for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}
// Se define la variable llamada numero con el valor 7 y Ese es el número del cual se generará la tabla de multiplicar.


const limite = 50; 

console.log(`Números primos hasta ${limite}:`);

for (let num = 2; num <= limite; num++) {
  let esPrimo = true;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      esPrimo = false;
      break;
    }
  }
  if (esPrimo) {
    console.log(num);
  }
}

// Se define el número máximo hasta donde se buscarán los números primos y se muestra en la pantalla el rango
// que se va analizar.
// En el bucle for recorre todos los números desde 2 hasta el valor de limite.
// Cada número se guarda en la variable num.