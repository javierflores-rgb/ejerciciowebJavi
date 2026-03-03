// ===============================
// ANIMACIÓN SCROLL
// ===============================

window.addEventListener("scroll", function() {
    let elementos = document.querySelectorAll(".card");
    elementos.forEach(el => {
        let posicion = el.getBoundingClientRect().top;
        let alturaPantalla = window.innerHeight;

        if (posicion < alturaPantalla - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});


// ===============================
// 1° BIMESTRE 
// ===============================

// Suma
function sumar() {
    let n1 = parseFloat(document.getElementById("suma1").value) || 0;
    let n2 = parseFloat(document.getElementById("suma2").value) || 0;

    document.getElementById("resultadoSuma").innerText =
        "Resultado: " + (n1 + n2);
}

// Resta
function restar() {
    let n1 = parseFloat(document.getElementById("resta1").value) || 0;
    let n2 = parseFloat(document.getElementById("resta2").value) || 0;

    document.getElementById("resultadoResta").innerText =
        "Resultado: " + (n1 - n2);
}

// Multiplicación
function multiplicar() {
    let n1 = parseFloat(document.getElementById("multi1").value) || 0;
    let n2 = parseFloat(document.getElementById("multi2").value) || 0;

    document.getElementById("resultadoMulti").innerText =
        "Resultado: " + (n1 * n2);
}

// División
function dividir() {
    let n1 = parseFloat(document.getElementById("div1").value) || 0;
    let n2 = parseFloat(document.getElementById("div2").value) || 0;

    if (n2 === 0) {
        document.getElementById("resultadoDiv").innerText =
            "No se puede dividir entre 0";
    } else {
        document.getElementById("resultadoDiv").innerText =
            "Resultado: " + (n1 / n2);
    }
}
// ===============================
// 2° BIMESTRE 
// ===============================

// Potencia
function calcularPotencia() {
    let base = parseFloat(document.getElementById("base").value) || 0;
    let exponente = parseFloat(document.getElementById("exponente").value) || 0;

    let resultado = Math.pow(base, exponente);

    document.getElementById("resultadoPotencia").innerText =
        "Resultado: " + resultado;
}

// Raíz Cuadrada
function calcularRaiz() {
    let numero = parseFloat(document.getElementById("numeroRaiz").value) || 0;

    if (numero < 0) {
        document.getElementById("resultadoRaiz").innerText =
            "No existe raíz real de número negativo";
    } else {
        document.getElementById("resultadoRaiz").innerText =
            "Resultado: " + Math.sqrt(numero);
    }
}

// Promedio
function calcularPromedio() {
    let n1 = parseFloat(document.getElementById("prom1").value) || 0;
    let n2 = parseFloat(document.getElementById("prom2").value) || 0;
    let n3 = parseFloat(document.getElementById("prom3").value) || 0;

    let promedio = (n1 + n2 + n3) / 3;

    document.getElementById("resultadoPromedio").innerText =
        "Promedio: " + promedio;
}

// Porcentaje
function calcularPorcentaje() {
    let cantidad = parseFloat(document.getElementById("cantidad").value) || 0;
    let porcentaje = parseFloat(document.getElementById("porcentaje").value) || 0;

    let resultado = (cantidad * porcentaje) / 100;

    document.getElementById("resultadoPorcentaje").innerText =
        porcentaje + "% de " + cantidad + " es: " + resultado;
}

// ===============================
// 3° BIMESTRE 
// ===============================

// Área de Círculo
function areaCirculo() {
    let radio = parseFloat(document.getElementById("radio").value) || 0;

    if (radio < 0) {
        document.getElementById("resultadoCirculo").innerText =
            "El radio no puede ser negativo";
    } else {
        let area = Math.PI * Math.pow(radio, 2);
        document.getElementById("resultadoCirculo").innerText =
            "Área: " + area.toFixed(2);
    }
}

// Área de Triángulo
function areaTriangulo() {
    let base = parseFloat(document.getElementById("baseTri").value) || 0;
    let altura = parseFloat(document.getElementById("alturaTri").value) || 0;

    let area = (base * altura) / 2;

    document.getElementById("resultadoTriangulo").innerText =
        "Área: " + area;
}

// Teorema de Pitágoras
function pitagoras() {
    let a = parseFloat(document.getElementById("catetoA").value) || 0;
    let b = parseFloat(document.getElementById("catetoB").value) || 0;

    let hipotenusa = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));

    document.getElementById("resultadoPitagoras").innerText =
        "Hipotenusa: " + hipotenusa.toFixed(2);
}

// Conversión Metros a Kilómetros
function convertirMetros() {
    let metros = parseFloat(document.getElementById("metros").value) || 0;

    let kilometros = metros / 1000;

    document.getElementById("resultadoConversion").innerText =
        metros + " metros = " + kilometros + " km";
}

// ===============================
// 4° BIMESTRE 
// ===============================

// Ecuación Lineal ax + b = 0
function resolverEcuacion() {
    let a = parseFloat(document.getElementById("coefA").value) || 0;
    let b = parseFloat(document.getElementById("coefB").value) || 0;

    if (a === 0) {
        document.getElementById("resultadoEcuacion").innerText =
            "No es ecuación válida (a no puede ser 0)";
    } else {
        let x = -b / a;
        document.getElementById("resultadoEcuacion").innerText =
            "Solución: x = " + x;
    }
}

// Tabla de multiplicar
function generarTabla() {
    let num = parseInt(document.getElementById("numeroTabla").value) || 0;
    let resultado = "";

    for (let i = 1; i <= 10; i++) {
        resultado += num + " x " + i + " = " + (num * i) + "<br>";
    }

    document.getElementById("resultadoTabla").innerHTML = resultado;
}

// Mini Calculadora Científica
function cuadrado() {
    let num = parseFloat(document.getElementById("numCientifico").value) || 0;
    document.getElementById("resultadoCientifico").innerText =
        "Resultado: " + Math.pow(num, 2);
}

function raiz() {
    let num = parseFloat(document.getElementById("numCientifico").value) || 0;
    document.getElementById("resultadoCientifico").innerText =
        "Resultado: " + Math.sqrt(num);
}

function logaritmo() {
    let num = parseFloat(document.getElementById("numCientifico").value) || 0;

    if (num <= 0) {
        document.getElementById("resultadoCientifico").innerText =
            "El logaritmo solo existe para números positivos";
    } else {
        document.getElementById("resultadoCientifico").innerText =
            "Resultado: " + Math.log10(num);
    }
}

// Número aleatorio
function numeroAleatorio() {
    let min = parseInt(document.getElementById("min").value) || 0;
    let max = parseInt(document.getElementById("max").value) || 0;

    if (min >= max) {
        document.getElementById("resultadoAleatorio").innerText =
            "El mínimo debe ser menor que el máximo";
    } else {
        let aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
        document.getElementById("resultadoAleatorio").innerText =
            "Número generado: " + aleatorio;
    }
}