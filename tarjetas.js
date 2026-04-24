function crearTarjetas() {
    // Obtenemos los elementos de la interfaz
    let txtDesde = document.getElementById("txtDesde");
    let txtHasta = document.getElementById("txtHasta");
    let txtSalto = document.getElementById("txtSalto");
    let divTarjetas = document.getElementById("divTarjetas");

    // Convertimos los valores a números (Punto 5 y 6)
    let desde = parseInt(txtDesde.value);
    let hasta = parseInt(txtHasta.value);
    let salto = parseInt(txtSalto.value);

    let contenido = "";

    // Validamos que los campos no estén vacíos para evitar errores
    if (isNaN(desde) || isNaN(hasta) || isNaN(salto)) {
        alert("Por favor, llena todos los campos con números.");
        return;
    }

    // El incremento del for ahora usa el valor de 'salto'
    for (let i = desde; i <= hasta; i += salto) {
        contenido += "<div class='item'>" + i + "</div>";
    }

    // Actualizamos el contenedor una sola vez al final del ciclo
    divTarjetas.innerHTML = contenido;
}