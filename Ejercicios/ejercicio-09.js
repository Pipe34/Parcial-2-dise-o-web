const ventas = [
  { producto: "Camisa", categoria: "Ropa", cantidad: 12, precio: 25 },
  { producto: "Pantalón", categoria: "Ropa", cantidad: 3, precio: 30 },
  { producto: "Zapatos", categoria: "Calzado", cantidad: 20, precio: 65 },
  { producto: "Chanclas", categoria: "Calzado", cantidad: 9, precio: 40 },
  { producto: "Cadena", categoria: "Accesorios", cantidad: 6, precio: 200 },
];

const totalesPorCategoria = ventas.reduce((acumulador, venta) => {
  const totalVenta = venta.cantidad * venta.precio;

  if (!acumulador[venta.categoria]) {
    acumulador[venta.categoria] = 0;
  }

  acumulador[venta.categoria] += totalVenta;

  return acumulador;
}, {});

console.log("Totales por categoría:");
console.log(totalesPorCategoria);

const productoMasVendido = ventas.reduce((mayor, venta) => {
  return venta.cantidad > mayor.cantidad ? venta : mayor;
});

console.log("\nProducto más vendido:");
console.log(`Producto: ${productoMasVendido.producto}`);
console.log(`Cantidad vendida: ${productoMasVendido.cantidad}`);

// Se usa reduce() para recorrer todas las ventas en cada iteración