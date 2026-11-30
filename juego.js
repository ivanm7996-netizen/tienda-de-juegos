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

} else {
    console.log("No se encontro el juego");
}