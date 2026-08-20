const API_KEY = "2fc99efd-bcac-4e51-a31d-5fbbef046aad"

fetch("https://api.balldontlie.io/v1/teams", {
    headers: {
        "Authorization": API_KEY
    }
})

.then(function(respuesta) {
    return respuesta.json();
})

.then(function(datos) {

    let lista = document.getElementById("equipo");

    datos.data.forEach(function(equipo) {

        lista.innerHTML +=
            "<option value=" + equipo.id + ">" +
            equipo.full_name +
            "</option>";

    });

});


function BuscarEquipos() {

    let id = document.getElementById("equipo").value;

    fetch("https://api.balldontlie.io/v1/teams/" + id, {
        headers: {
            "Authorization": API_KEY
        }
    })

    .then(function(respuesta) {
        return respuesta.json();
    })

    .then(function(equipo) {

        let resultado = document.getElementById("resultado");

        resultado.innerHTML =
            "<h2>" + equipo.data.full_name + "</h2>" +
            "<p>Ciudad: " + equipo.data.city + "</p>" +
            "<p>Conferencia: " + equipo.data.conference + "</p>" +
            "<p>División: " + equipo.data.division + "</p>" +
            "<p>Abreviatura: " + equipo.data.abbreviation + "</p>";

    });

}