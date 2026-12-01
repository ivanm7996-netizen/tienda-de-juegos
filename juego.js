const parametros = new URLSearchParams(window.location.search);

const id = parametros.get("id");

const juego = juegos.find(juego => juego.id === id);


if (juego) {

    document.getElementById("titulo").textContent = juego.nombre;
    document.getElementById("imagen").src = juego.imagen;
    document.getElementById("plataforma").textContent = juego.plataforma;
    document.getElementById("precio").textContent = juego.precio.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });

    let carrito;
    const boton = document.getElementById("agregar");
    boton.addEventListener("click", function () {
        const pedido = localStorage.getItem("carrito")
        if (pedido) {

            carrito = JSON.parse(pedido);

        } else {
            carrito = [];

        }
        const existe = carrito.find(juego => juego.id === id);
        if (existe) {

            existe.cantidad += 1;

        } else {

            carrito.push({
                id: juego.id,
                nombre: juego.nombre,
                imagen: juego.imagen,
                precio: juego.precio,
                cantidad: 1
            })
        }
        localStorage.setItem("carrito", JSON.stringify(carrito));
    });


} else {
    console.log("No se encontro el juego");
}