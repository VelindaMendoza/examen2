function menu() {
    let opcion;
    do {
        opcion = parseInt(prompt(
            "Seleccione una opción:\n" +
            "1. Cuadrado (Área y Perímetro)\n" +
            "2. Rectángulo (Área y Perímetro)\n" +
            "3. Triángulo (Área)\n" +
            "4. Esfera (Área)\n" +
            "5. Vector (Guardar 10 números y mostrarlos en orden inverso)\n" +
            "0. Salir"
        ));

        switch (opcion) {
            case 1:
                cuadrado();
                break;
            case 2:
                rectangulo();
                break;
            case 3:
                triangulo();
                break;
            case 4:
                esfera();
                break;
            case 5:
                vector();
                break;
            case 0:
                alert("Saliendo del programa...");
                break;
            default:
                alert("Opción no válida");
        }
    } while (opcion !== 0);
}

function cuadrado() {
    let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
    let area = lado * lado;
    let perimetro = lado * 4;
    document.getElementById("resultado").innerHTML = `
        <h2>Cuadrado</h2>
        <p>Área: ${area}</p>
        <p>Perímetro: ${perimetro}</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/Square_-_black_simple.svg">
    `;
}

function rectangulo() {
    let base = parseFloat(prompt("Ingrese la base del rectángulo:"));
    let altura = parseFloat(prompt("Ingrese la altura del rectángulo:"));
    let area = base * altura;
    let perimetro = 2 * (base + altura);
    document.getElementById("resultado").innerHTML = `
        <h2>Rectángulo</h2>
        <p>Área: ${area}</p>
        <p>Perímetro: ${perimetro}</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Rectangle_example.svg">
    `;
}

function triangulo() {
    let base = parseFloat(prompt("Ingrese la base del triángulo:"));
    let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));
    let area = (base * altura) / 2;
    document.getElementById("resultado").innerHTML = `
        <h2>Triángulo</h2>
        <p>Área: ${area}</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/99/Triangle_-_black_simple.svg">
    `;
}

function esfera() {
    let radio = parseFloat(prompt("Ingrese el radio de la esfera:"));
    const pi = 3.1416;
    let area = 4 * pi * (radio ** 2);
    document.getElementById("resultado").innerHTML = `
        <h2>Esfera</h2>
        <p>Área: ${area.toFixed(2)}</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Sphere_-_black_simple.svg">
    `;
}

function vector() {
    let numeros = [];
    for (let i = 0; i < 10; i++) {
        numeros.push(parseFloat(prompt(Ingrese el numero ${i+1}:)));
    }
    let invertido = [...numeros].reverse();
    document.getElementById("resultado").innerHTML = `
        <h2>Vector en Orden Inverso</h2>
        <p>Original: ${numeros.join(", ")}</p>
        <p>Invertido: ${invertido.join(", ")}</p>
    `;
}