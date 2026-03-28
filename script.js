{variant= "standard" ;id= "fix2"}
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function agregarTicket() {
const cliente = document.getElementById("cliente").value;
const dispositivo = document.getElementById("dispositivo").value;
const problema = document.getElementById("problema").value;
const precio = document.getElementById("precio").value;

const ticket = {
cliente: cliente,
dispositivo: dispositivo,
problema: problema,
precio: precio,
estado: "pendiente"
};

tickets.push(ticket);

localStorage.setItem("tickets", JSON.stringify(tickets));

mostrarTickets();
}

function mostrarTickets() {
const lista = document.getElementById("listaTickets");
lista.innerHTML = "";

tickets.forEach((ticket, index) => {
const li = document.createElement("li");
li.innerHTML = `
  <strong>${ticket.cliente}</strong> - ${ticket.dispositivo} <br>
  Problema: ${ticket.problema} <br>
  Precio: €${ticket.precio} <br>
  Estado: ${ticket.estado} <br>
  <button onclick="cambiarEstado(${index})">Cambiar estado</button>
`;

lista.appendChild(li);
});
}

function cambiarEstado(index) {
if (tickets[index].estado === "pendiente") {
tickets[index].estado = "aprobado";
} else {
tickets[index].estado = "pendiente";
}

localStorage.setItem("tickets", JSON.stringify(tickets));

mostrarTickets();
}
mostrarTickets();