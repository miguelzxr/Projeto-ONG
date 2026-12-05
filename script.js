
const formVoluntario = document.getElementById("form-voluntario");
const msgVoluntario = document.getElementById("msg-voluntario");

formVoluntario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const primeiroNome = nome.split(" ")[0];

    msgVoluntario.textContent =
        `Obrigado, ${primeiroNome}! Seu cadastro foi recebido. Entraremos em contato em breve.`;
    msgVoluntario.hidden = false;

    formVoluntario.reset();
});

const LOCAL_ONG = [-6.883536, -38.562247]; // localização da ONG

const mapa = L.map("mapa-ong").setView(LOCAL_ONG, 15);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; Contribuidores do OpenStreetMap",
}).addTo(mapa);

L.marker(LOCAL_ONG)
    .addTo(mapa)
    .bindPopup("<b>Solidariza Fafic</b><br>Venha nos conhecer e adotar um amigo!")
    .openPopup();
