'use strict';

const IVA = 0.12;
const carritoTexto = document.querySelector(".cart");
const botonesComprar = document.querySelectorAll(".btn-comprar");
const emailInput = document.getElementById("correo");
const formSuscripcion = document.getElementById("formSuscripcion");
const btnComprarAhora = document.getElementById("btnComprarAhora");
const btnEconomicos = document.getElementById("btnEconomicos");

let carrito = [];
let totalProductos = 0;
let totalCompra = 0;
let totalConIVA = 0;
let suscriptores = [];

const productos = [
    { id: 1, nombre: "Chaqueta Baby", precio: 120, categoria: "Niños" },
    { id: 2, nombre: "Pijama Suave", precio: 95, categoria: "Niñas" },
    { id: 3, nombre: "Conjunto Premium", precio: 140, categoria: "Niños" },
    { id: 4, nombre: "Body Clásico", precio: 80, categoria: "Niñas" }
];

function actualizarCarrito() {
    carritoTexto.textContent = `🛒 Carrito (${totalProductos})`;
}

function calcularTotal() {
    totalCompra = carrito.reduce((acumulador, producto) => {
        return acumulador + producto.precio;
    }, 0);

    totalConIVA = totalCompra + (totalCompra * IVA);

    return totalConIVA;
}

function agregarProducto(producto) {
    carrito.push(producto);
    totalProductos++;
    actualizarCarrito();
    mostrarResumen();
}

function mostrarResumen() {
    calcularTotal();

    Swal.fire({
        title: "Producto agregado",
        html: `
            <b>Productos:</b> ${totalProductos}<br>
            <b>Subtotal:</b> Q${totalCompra.toFixed(2)}<br>
            <b>Total + IVA:</b> Q${totalConIVA.toFixed(2)}
        `,
        icon: "success",
        confirmButtonText: "Aceptar"
    });
}

function mostrarProductosEconomicos() {
    const economicos = productos.filter(producto => producto.precio < 100);

    let lista = "";

    economicos.forEach(producto => {
        lista += `• ${producto.nombre} - Q${producto.precio.toFixed(2)}<br>`;
    });

    Swal.fire({
        title: "Productos Económicos",
        html: lista,
        icon: "info"
    });
}

function finalizarCompra(metodoPago) {
    const numeroPedido = Math.floor(Math.random() * 9000) + 1000;

    Swal.fire({
        icon: "success",
        title: "¡Compra realizada!",
        html: `
            <p>Tu pedido <b>#${numeroPedido}</b> fue registrado correctamente.</p>
            <p><b>Método de pago:</b> ${metodoPago}</p>
            <p><b>Total pagado:</b> Q${totalConIVA.toFixed(2)}</p>
            <p>Gracias por comprar en EL GUAPO.</p>
        `
    });

    carrito = [];
    totalProductos = 0;
    totalCompra = 0;
    totalConIVA = 0;
    actualizarCarrito();
}

const validarCorreo = (correo) => {
    return correo.includes("@") && correo.includes(".");
};

botonesComprar.forEach((boton, index) => {
    boton.addEventListener("click", () => {
        try {
            const producto = productos[index];

            if (producto) {
                agregarProducto(producto);
            } else {
                throw new Error("Producto no encontrado");
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message
            });
        }
    });
});

carritoTexto.addEventListener("click", () => {
    if (carrito.length === 0) {
        Swal.fire({
            icon: "info",
            title: "Carrito vacío",
            text: "Aún no has agregado productos al carrito."
        });

        return;
    }

    let listaProductos = "";

    carrito.forEach((producto, index) => {
        listaProductos += `
            <p><b>${index + 1}. ${producto.nombre}</b> - Q${producto.precio.toFixed(2)}</p>
        `;
    });

    calcularTotal();

    Swal.fire({
        title: "🛒 Mi carrito",
        html: `
            ${listaProductos}
            <hr>
            <p><b>Productos:</b> ${totalProductos}</p>
            <p><b>Subtotal:</b> Q${totalCompra.toFixed(2)}</p>
            <p><b>IVA:</b> Q${(totalCompra * IVA).toFixed(2)}</p>
            <p><b>Total a pagar:</b> Q${totalConIVA.toFixed(2)}</p>

            <label for="metodoPago"><b>Método de pago:</b></label><br>

            <select id="metodoPago" class="swal2-select">
                <option value="">Seleccione una opción</option>
                <option value="Tarjeta">Tarjeta de crédito o débito</option>
                <option value="Transferencia">Transferencia bancaria</option>
                <option value="Contra entrega">Pago contra entrega</option>
            </select>
        `,
        icon: "info",
        confirmButtonText: "Finalizar compra",
        showCancelButton: true,
        cancelButtonText: "Seguir comprando",
        preConfirm: () => {
            const metodoPago = document.getElementById("metodoPago").value;

            if (metodoPago === "") {
                Swal.showValidationMessage("Selecciona un método de pago");
                return false;
            }

            return metodoPago;
        }
    }).then((resultado) => {
        if (resultado.isConfirmed) {
            finalizarCompra(resultado.value);
        }
    });
});

if (formSuscripcion) {
    formSuscripcion.addEventListener("submit", (e) => {
        e.preventDefault();

        const correo = emailInput.value.trim();

        if (validarCorreo(correo)) {
            suscriptores.push(correo);

            Swal.fire({
                icon: "success",
                title: "Suscripción exitosa",
                text: "Gracias por suscribirte"
            });

            emailInput.value = "";
        } else {
            Swal.fire({
                icon: "warning",
                title: "Correo inválido",
                text: "Ingresa un correo válido"
            });
        }
    });
}

if (btnComprarAhora) {
    btnComprarAhora.addEventListener("click", () => {
        document.getElementById("productos").scrollIntoView({
            behavior: "smooth"
        });
    });
}

if (btnEconomicos) {
    btnEconomicos.addEventListener("click", mostrarProductosEconomicos);
}

$(document).ready(function () {
    $(".hero").hide().fadeIn(1200);
    $(".products").hide().slideDown(1200);

    $(".card").hover(
        function () {
            $(this).animate({ marginTop: "-10px" }, 200);
        },
        function () {
            $(this).animate({ marginTop: "0px" }, 200);
        }
    );
});