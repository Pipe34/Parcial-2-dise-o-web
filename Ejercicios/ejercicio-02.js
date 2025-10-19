function areaFigura(tipo, base, altura, radio) {
    switch (tipo.toLowerCase()) {
        case "rectángulo":
            return base * altura;
        case "triángulo":
            return (base * altura) / 2;
        case "círculo":
            return Math.PI * Math.pow(radio, 2);
        default:
            return "Figura no válida";
    }
}
console.log("Área del rectángulo:", areaFigura("rectángulo", 5, 10));
console.log("Área del triángulo:", areaFigura("triángulo", 4, 6));
console.log("Área del círculo:", areaFigura("círculo", 0, 0, 3));

// Se crea una función que calcula el área de rectángulo, triángulo o círculo