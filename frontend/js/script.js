const movieList = document.getElementById("movieList");
const showTimingsSection = document.getElementById("showTimingsSection");
const showMovieTitle = document.getElementById("showMovieTitle");
const showTimings = document.getElementById("showTimings");
const backToMoviesBtn = document.getElementById("backToMoviesBtn");

const seatBookingSection = document.getElementById("seatBookingSection");
const seatMovieTitle = document.getElementById("seatMovieTitle");
const seatShowTime = document.getElementById("seatShowTime");
const seatLayout = document.getElementById("seatLayout");
const count = document.getElementById("count");
const total = document.getElementById("total");
const confirmBtn = document.getElementById("confirmBtn");
const backToShowsBtn = document.getElementById("backToShowsBtn");

const ticket = document.getElementById("ticket");
const tName = document.getElementById("tName");
const tTime = document.getElementById("tTime");
const tSeats = document.getElementById("tSeats");
const tTotal = document.getElementById("tTotal");
const bookAnotherBtn = document.getElementById("bookAnotherBtn");

let movies = [];
let selectedMovie = null;
let selectedShow = null;
let selectedSeats = [];

function showSection(section) {
  movieList.style.display = section === "movies" ? "flex" : "none";
  showTimingsSection.style.display = section === "shows" ? "block" : "none";
  seatBookingSection.style.display = section === "seats" ? "block" : "none";
  ticket.style.display = section === "ticket" ? "block" : "none";
}

function fetchMovies() {
  fetch("/api/movies")
    .then(res => res.json())
    .then(data => {
      movies = data;
      renderMovies();
    });
}

function renderMovies() {
  movieList.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.name}">
      <h3>${movie.name}</h3>
      <button class="book-btn" data-id="${movie.id}">Book Tickets</button>
    `;
    movieList.appendChild(card);
  });
  document.querySelectorAll(".book-btn").forEach(btn => {
    btn.onclick = () => showShows(btn.dataset.id);
  });
  showSection("movies");
}

function showShows(movieId) {
  selectedMovie = movies.find(m => m.id == movieId);
  fetch(`/api/shows/${movieId}`)
    .then(res => res.json())
    .then(shows => {
      showMovieTitle.innerText = `${selectedMovie.name} - Select Show`;
      showTimings.innerHTML = "";
      shows.forEach(show => {
        const div = document.createElement("div");
        div.className = "show-row";
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        div.style.margin = "10px 0";
        div.innerHTML = `
          <span>${show.time} (${show.label})</span>
          <span>Available: ${show.available}</span>
          <button class="show-book-btn" data-showid="${show.id}">Book Now</button>
        `;
        showTimings.appendChild(div);
      });
      document.querySelectorAll(".show-book-btn").forEach(btn => {
        btn.onclick = () => showSeatLayout(selectedMovie.id, btn.dataset.showid);
      });
      showSection("shows");
    });
}

backToMoviesBtn.onclick = () => {
  showSection("movies");
};

function showSeatLayout(movieId, showId) {
  selectedShow = null;
  selectedSeats = [];
  fetch(`/api/shows/${movieId}`)
    .then(res => res.json())
    .then(shows => {
      selectedShow = shows.find(s => s.id == showId);
      seatMovieTitle.innerText = selectedMovie.name;
      seatShowTime.innerText = `${selectedShow.time} (${selectedShow.label})`;
      fetch(`/api/seats/${movieId}/${showId}`)
        .then(res => res.json())
        .then(seats => {
          seatLayout.innerHTML = "";
          seats.forEach(seat => {
            const seatDiv = document.createElement("div");
            seatDiv.classList.add("seat");
            seatDiv.innerText = seat.seat_number;
            seatDiv.style.width = "32px";
            seatDiv.style.height = "32px";
            seatDiv.style.display = "flex";
            seatDiv.style.alignItems = "center";
            seatDiv.style.justifyContent = "center";
            seatDiv.style.borderRadius = "5px";
            seatDiv.style.background = seat.is_booked ? "#444" : "#81dc6c";
            seatDiv.style.color = seat.is_booked ? "#aaa" : "#222";
            seatDiv.style.cursor = seat.is_booked ? "not-allowed" : "pointer";
            seatDiv.style.border = "1px solid #333";
            seatDiv.style.userSelect = "none";
            seatDiv.style.marginBottom = "4px";
            if (seat.is_booked) seatDiv.classList.add("booked");
            seatDiv.addEventListener("click", () => {
              if (seat.is_booked) return;
              seatDiv.classList.toggle("selected");
              if (selectedSeats.includes(seat.seat_number)) {
                selectedSeats = selectedSeats.filter(s => s !== seat.seat_number);
                seatDiv.style.background = "#81dc6c";
              } else {
                selectedSeats.push(seat.seat_number);
                seatDiv.style.background = "#ffd166";
              }
              updateSummary();
            });
            seatLayout.appendChild(seatDiv);
          });
          updateSummary();
          showSection("seats");
        });
    });
}

function updateSummary() {
  count.innerText = selectedSeats.length;
  total.innerText = selectedMovie ? selectedSeats.length * selectedMovie.price : 0;
}

confirmBtn.onclick = () => {
  if (!selectedMovie || !selectedShow || selectedSeats.length === 0) {
    alert("Please select seats!");
    return;
  }
  fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      movieId: selectedMovie.id,
      showId: selectedShow.id,
      seats: selectedSeats
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        tName.innerText = selectedMovie.name;
        tTime.innerText = data.time + " (" + data.show + ")";
        tSeats.innerText = selectedSeats.join(", ");
        tTotal.innerText = data.total;
        showSection("ticket");
      } else {
        alert(data.error || "Booking failed");
      }
    });
};

backToShowsBtn.onclick = () => {
  showShows(selectedMovie.id);
};

bookAnotherBtn.onclick = () => {
  fetchMovies();
  showSection("movies");
};

fetchMovies();