let producto = {
    nombre: "Laptop",
    precio: 1500,
    stock: 5,

    precioConDescuento(porcentaje) {
        return this.precio * (1 - porcentaje / 100);
    },

    disponible() {
        return this.stock > 0 ? "Disponible" : "Agotado";
    },

    infoCompleta() {
        return `${this.nombre} - Precio: $${this.precio} - Stock: ${this.stock}`;
    }
};

console.log("Precio con 10% de descuento:", producto.precioConDescuento(10));
console.log("Disponibilidad:", producto.disponible());
console.log("Información completa:", producto.infoCompleta());

// Se agregan métodos para aplicar descuento, verificar stock y mostrar su información.