const opciones = ["Punto +", "Tarea", "Examen", "Beca", "Exento", "Reprobado"];
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let anguloActual = 0;
let filaSeleccionada = null;

// Función para seleccionar usuario
function seleccionarUsuario(fila, nombre) {
    if (filaSeleccionada) filaSeleccionada.classList.remove('selected');
    filaSeleccionada = fila;
    fila.classList.add('selected');
    document.getElementById('user-actual').innerText = nombre;
}

function dibujarRuleta() {
    const arco = (Math.PI * 2) / opciones.length;
    opciones.forEach((txt, i) => {
        ctx.beginPath();
        ctx.fillStyle = i % 2 === 0 ? '#800000' : '#f0f0f0';
        ctx.moveTo(175, 175);
        ctx.arc(175, 175, 170, i * arco, (i + 1) * arco);
        ctx.fill();
        ctx.stroke();
        
        ctx.save();
        ctx.translate(175, 175);
        ctx.rotate(i * arco + arco/2);
        ctx.fillStyle = i % 2 === 0 ? "white" : "black";
        ctx.font = "bold 14px Arial";
        ctx.fillText(txt, 100, 5);
        ctx.restore();
    });
}

function girar() {
    if (!filaSeleccionada) {
        alert("Primero selecciona un usuario de la tabla izquierda.");
        return;
    }
    
    let vueltas = Math.floor(Math.random() * 5) + 5;
    let extra = Math.floor(Math.random() * 360);
    anguloActual += (vueltas * 360) + extra;
    
    canvas.style.transition = "transform 4s cubic-bezier(0.1, 0.5, 0.1, 1)";
    canvas.style.transform = `rotate(${anguloActual}deg)`;

    setTimeout(() => {
        const gradosReales = anguloActual % 360;
        const indice = Math.floor(((360 - gradosReales + 270) % 360) / (360 / opciones.length));
        const resultado = opciones[indice];

        document.getElementById('resultado-texto-ruleta').innerText = resultado;
        // Pone el resultado SOLO en la fila del usuario seleccionado
        filaSeleccionada.cells[1].innerText = resultado;
    }, 4000);
}

// LÓGICA CHICHARRONERA ARREGLADA
function resolverCuadratica() {
    const a = parseFloat(document.getElementById('valA').value);
    const b = parseFloat(document.getElementById('valB').value);
    const c = parseFloat(document.getElementById('valC').value);
    const palla = document.getElementById('resultado-pantalla');

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        palla.innerText = "Error: Ingresa números válidos.";
        return;
    }

    let discriminante = (b * b) - (4 * a * c);
    
    if (discriminante < 0) {
        palla.innerHTML = "Resultado: Raíces Complejas";
    } else {
        let x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        let x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        palla.innerHTML = `X1 = ${x1.toFixed(4)}<br>X2 = ${x2.toFixed(4)}`;
    }
}

window.onload = dibujarRuleta;