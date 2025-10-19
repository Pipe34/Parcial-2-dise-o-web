class Libro {
  constructor(id, titulo, autor, categoria, disponible = true) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.categoria = categoria;
    this.disponible = disponible;
  }
}

class Usuario {
  constructor(id, nombre) {
    this.id = id;
    this.nombre = nombre;
  }
}

class Prestamo {
  constructor(usuario, libro, fechaPrestamo = new Date(), fechaDevolucion = null) {
    if (!libro.disponible) {
      throw new Error(`El libro "${libro.titulo}" no está disponible actualmente.`);
    }
    this.usuario = usuario;
    this.libro = libro;
    this.fechaPrestamo = fechaPrestamo;
    this.fechaDevolucion = fechaDevolucion;
    libro.disponible = false;
  }

  devolverLibro() {
    this.fechaDevolucion = new Date();
    this.libro.disponible = true;
  }
}

const libros = [
  new Libro(1, "Cien años de soledad", "Gabriel García Márquez", "Novela"),
  new Libro(2, "Don Quijote de la Mancha", "Miguel de Cervantes", "Clásico"),
  new Libro(3, "El Principito", "Antoine de Saint-Exupéry", "Infantil"),
  new Libro(4, "1984", "George Orwell", "Distopía"),
];

const usuarios = [
  new Usuario(1, "María"),
  new Usuario(2, "Juan"),
];

const prestamos = [];

function buscarPorTitulo(titulo) {
  const resultados = libros.filter(libro =>
    libro.titulo.toLowerCase().includes(titulo.toLowerCase())
  );
  if (resultados.length === 0) {
    console.log("No se encontraron libros con ese título.");
  } else {
    console.log("Resultados de búsqueda por título:");
    resultados.forEach(libro => {
      console.log(`- ${libro.titulo} (${libro.autor}) [${libro.categoria}]`);
    });
  }
}

function buscarPorAutor(autor) {
  const resultados = libros.filter(libro =>
    libro.autor.toLowerCase().includes(autor.toLowerCase())
  );
  if (resultados.length === 0) {
    console.log("No se encontraron libros de ese autor.");
  } else {
    console.log("Resultados de búsqueda por autor:");
    resultados.forEach(libro => {
      console.log(`- ${libro.titulo} (${libro.categoria})`);
    });
  }
}

function realizarPrestamo(idUsuario, idLibro) {
  try {
    const usuario = usuarios.find(u => u.id === idUsuario);
    const libro = libros.find(l => l.id === idLibro);

    if (!usuario) throw new Error("Usuario no encontrado.");
    if (!libro) throw new Error("Libro no encontrado.");

    const nuevoPrestamo = new Prestamo(usuario, libro);
    prestamos.push(nuevoPrestamo);
    console.log(`Préstamo realizado: "${libro.titulo}" para ${usuario.nombre}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}

function devolverLibro(idLibro) {
  const prestamo = prestamos.find(p => p.libro.id === idLibro && !p.fechaDevolucion);
  if (!prestamo) {
    console.log("No se encontró un préstamo activo para ese libro.");
    return;
  }
  prestamo.devolverLibro();
  console.log(`Libro devuelto: "${prestamo.libro.titulo}"`);
}


function reporteLibrosPrestados() {
  const prestados = prestamos.filter(p => !p.fechaDevolucion);
  if (prestados.length === 0) {
    console.log("No hay libros prestados actualmente.");
  } else {
    console.log("Libros prestados actualmente:");
    prestados.forEach(p => {
      console.log(`- "${p.libro.titulo}" → ${p.usuario.nombre} (desde ${p.fechaPrestamo.toLocaleDateString()})`);
    });
  }
}

function reportePorUsuario() {
  console.log("\nTotal de préstamos por usuario:");
  usuarios.forEach(u => {
    const total = prestamos.filter(p => p.usuario.id === u.id).length;
    console.log(`- ${u.nombre}: ${total} préstamo(s)`);
  });
}

console.log("Búsqueda por autor:");
buscarPorAutor("Gabriel");

realizarPrestamo(1, 1); 
realizarPrestamo(2, 3); 

console.log("\nReporte de libros prestados:");
reporteLibrosPrestados();

devolverLibro(1); 

reportePorUsuario();

//Se agregan funciones para buscar libros, prestar, validar errores y generar reportes.
// Controla errores y validaciones por ejemplo, si el libro no existe o no está disponible
// y se usa programación funcional con filter() y forEach() para generar reportes claros,
// Por ultimo muestra resultados con console.log() normal, sin cuadros ni tablas.