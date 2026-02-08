const API = "http://localhost:8080/api/films";

async function loadFilms() {
    const res = await fetch(API);
    const films = await res.json();

    const table = document.getElementById("filmsTable");
    table.innerHTML = "";

    films.forEach(f => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${f.id}</td>
            <td>${f.title}</td>
            <td>${f.genre}</td>
            <td>${f.price}</td>
            <td>
                <button class="btn danger" onclick="deleteFilm(${f.id})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

async function addFilm() {
    const title = document.getElementById("title").value;
    const genre = document.getElementById("genre").value;
    const price = document.getElementById("price").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, genre, price })
    });

    loadFilms();
}

async function deleteFilm(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadFilms();
}

async function updatePrice() {
    const id = document.getElementById("updateId").value;
    const newPrice = document.getElementById("updatePrice").value;

    await fetch(`${API}/${id}/price`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPrice })
    });

    loadFilms();
}

loadFilms();