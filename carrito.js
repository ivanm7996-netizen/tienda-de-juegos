let carrito;

const pedido = localStorage.getItem("carrito");

if (pedido) {
    carrito = JSON.parse(pedido);
} else {
    carrito = [];
}


function calcularTotal() {
    let sumaTotal = 0;

    carrito.forEach(producto => {
        sumaTotal += producto.precio * producto.cantidad;
    });

    document.getElementById("total").textContent = sumaTotal.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });
}

const contenedor = document.querySelector(".tarjetas");

carrito.forEach(producto => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-producto");
    contenedor.appendChild(tarjeta);
    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    tarjeta.appendChild(imagen);
    const subContenedor = document.createElement("div");
    subContenedor.classList.add("informacion-producto");
    tarjeta.appendChild(subContenedor);
    const nombre = document.createElement("p");
    nombre.textContent = producto.nombre;
    subContenedor.appendChild(nombre);
    const precio = document.createElement("p");
    precio.textContent = producto.precio.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });
    subContenedor.appendChild(precio);
    const cantidad = document.createElement("p");
    cantidad.textContent = producto.cantidad;
    subContenedor.appendChild(cantidad);
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    tarjeta.appendChild(eliminar);


    eliminar.addEventListener("click", function () {
        if (producto.cantidad > 1) {
            producto.cantidad--;
            cantidad.textContent = producto.cantidad;

        } else {

            const indice = carrito.findIndex(juego => juego.id === producto.id);

            carrito.splice(indice, 1);

            tarjeta.remove();

        }

        localStorage.setItem("carrito", JSON.stringify(carrito));
        calcularTotal()

    });

});

calcularTotal()

const vaciar = document.getElementById("vaciar");
vaciar.addEventListener("click", function () {
    carrito = [];
    contenedor.innerHTML = "";
    localStorage.setItem("carrito", JSON.stringify(carrito));
    calcularTotal()

});

