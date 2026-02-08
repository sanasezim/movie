const API = "http://localhost:8080/api/films";

const FALLBACK =
    "https://via.placeholder.com/300x450?text=No+Poster";

let selectedFilm = null;
let selectedSeats = [];

/* LOAD */

async function loadFilms() {

    const res = await fetch(API);
    const films = await res.json();

    const grid = document.getElementById("filmsGrid");
    grid.innerHTML = "";

    films.forEach(f => {

        const poster = f.posterUrl && f.posterUrl.length > 5
            ? f.posterUrl
            : FALLBACK;

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
          <div class="poster"
               style="background-image:url('${poster}')"></div>

          <div class="card-body">
              <h3>${f.title}</h3>
              <p>${f.genre}</p>
              <p class="price">$${f.price}</p>

              <button class="btn primary"
                      onclick="openModal(${f.id})">
                      🎟 Buy
              </button>

              <button class="btn danger"
                      onclick="deleteFilm(${f.id})">
                      Delete
              </button>
          </div>
        `;

        grid.appendChild(card);
    });
}

/* SEAT MODAL */

async function openModal(id){

    const res = await fetch(API);
    const films = await res.json();

    selectedFilm = films.find(f => f.id === id);
    selectedSeats = [];

    document.getElementById("modalTitle").innerText =
        selectedFilm.title;

    document.getElementById("selectedSeats").innerText = "—";
    document.getElementById("totalPrice").innerText = "0";

    const seatsDiv = document.getElementById("seats");
    seatsDiv.innerHTML = "";

    const taken = randomTakenSeats();

    for(let i=1;i<=60;i++){
        const s=document.createElement("div");
        s.className="seat";
        s.innerText=i;

        if(taken.includes(i))
            s.classList.add("taken");

        s.onclick=()=>toggleSeat(s,i);

        seatsDiv.appendChild(s);
    }

    document.getElementById("ticketModal")
        .classList.remove("hidden");
}

function toggleSeat(el,num){

    if(el.classList.contains("taken")) return;

    if(selectedSeats.includes(num)){
        selectedSeats=selectedSeats.filter(s=>s!==num);
        el.classList.remove("selected");
    }else{
        selectedSeats.push(num);
        el.classList.add("selected");
    }

    document.getElementById("selectedSeats")
        .innerText = selectedSeats.join(", ");

    document.getElementById("totalPrice")
        .innerText =
        (selectedSeats.length *
            selectedFilm.price).toFixed(2);
}

function randomTakenSeats(){
    const arr=[];
    while(arr.length<12){
        let r=Math.floor(Math.random()*60)+1;
        if(!arr.includes(r)) arr.push(r);
    }
    return arr;
}

function closeModal(){
    document.getElementById("ticketModal")
        .classList.add("hidden");
}

function confirmBooking(){
    alert(
        `🎉 Booked!\nFilm: ${selectedFilm.title}\nSeats: ${selectedSeats.join(", ")}`
    );
    closeModal();
}

/* ADMIN */

async function addFilm(){

    const title=document.getElementById("title").value;
    const genre=document.getElementById("genre").value;
    const price=document.getElementById("price").value;
    const posterUrl=document.getElementById("poster").value;

    await fetch(API,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            title,genre,price,posterUrl
        })
    });

    loadFilms();
}

async function updateFilm(){

    const id=document.getElementById("updateId").value;
    const title=document.getElementById("updateTitle").value;
    const posterUrl=document.getElementById("updatePoster").value;

    await fetch(`${API}/${id}`,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ title, posterUrl })
    });

    loadFilms();
}

async function updatePrice(){

    const id=document.getElementById("updateId").value;
    const newPrice=
        document.getElementById("updatePrice").value;

    await fetch(`${API}/${id}/price`,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({newPrice})
    });

    loadFilms();
}

async function deleteFilm(id){
    await fetch(`${API}/${id}`,{method:"DELETE"});
    loadFilms();
}

loadFilms();