// 
let movies = [
  {
    id: 1,
    name: "Salaar",
    price: 200,
    poster: "https://im.jdmagicbox.com/comp/jd_social/news/2024jan05/image-1016160-d5q408wsvq.jpg?clr=#49281d",
    shows: [
      { id: 1, time: "4:00 AM", label: "Benefit Show", available: 50 },
      { id: 2, time: "11:00 AM", label: "Morning Show", available: 50 },
      { id: 3, time: "2:30 PM", label: "Matinee Show", available: 50 },
      { id: 4, time: "6:00 PM", label: "First Show", available: 50 },
      { id: 5, time: "9:00 PM", label: "Second Show", available: 50 }
    ]
  },
  {
    id: 2,
    name: "Spirit",
    price: 280,
    poster: "https://m.media-amazon.com/images/M/MV5BOGJkMTYzYzctODkxMi00MjljLWI5MDMtNDg3MTZiZWY1NTU1XkEyXkFqcGc@._V1_QL75_UY281_CR24,0,190,281_.jpg",
    shows: [
      { id: 1, time: "4:00 AM", label: "Benefit Show", available: 50 },
      { id: 2, time: "11:00 AM", label: "Morning Show", available: 50 },
      { id: 3, time: "2:30 PM", label: "Matinee Show", available: 50 },
      { id: 4, time: "6:00 PM", label: "First Show", available: 50 },
      { id: 5, time: "9:00 PM", label: "Second Show", available: 50 }
    ]
  },
    {
    id: 3,
    name: "Raktha charitra",
    price: 180,
    poster: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRfj5t0-L2PgUHvowo7RCKn4dnvE9PleGjNqwScpT1C27goIvxX",
    shows: [
      { id: 1, time: "4:00 AM", label: "Benefit Show", available: 50 },
      { id: 2, time: "11:00 AM", label: "Morning Show", available: 50 },
      { id: 3, time: "2:30 PM", label: "Matinee Show", available: 50 },
      { id: 4, time: "6:00 PM", label: "First Show", available: 50 },
      { id: 5, time: "9:00 PM", label: "Second Show", available: 50 }
    ]
  },
  {
    id: 4,
    name: "Midhunam ",
    price: 220,
    poster: "https://m.media-amazon.com/images/M/MV5BNTcyZGJhM2QtMGYwNC00ZTM1LTgxMWEtOTEzOGRhNTQ3MTg3XkEyXkFqcGc@._V1_QL75_UX127.5_.jpg",
    shows: [
      { id: 1, time: "4:00 AM", label: "Benefit Show", available: 50 },
      { id: 2, time: "11:00 AM", label: "Morning Show", available: 50 },
      { id: 3, time: "2:30 PM", label: "Matinee Show", available: 50 },
      { id: 4, time: "6:00 PM", label: "First Show", available: 50 },
      { id: 5, time: "9:00 PM", label: "Second Show", available: 50 }
    ]
  },
  {
    id: 5,
    name: "Kaithi",
    price: 210,
    poster: "https://m.media-amazon.com/images/M/MV5BYzNmOGUxYmEtMjAyYi00NWYzLWEzMmEtYzA3YzEwMDVkNWNlXkEyXkFqcGc@._V1_QL75_UX217.5_.jpg",
    shows: [
      { id: 1, time: "4:00 AM", label: "Benefit Show", available: 50 },
      { id: 2, time: "11:00 AM", label: "Morning Show", available: 50 },
      { id: 3, time: "2:30 PM", label: "Matinee Show", available: 50 },
      { id: 4, time: "6:00 PM", label: "First Show", available: 50 },
      { id: 5, time: "9:00 PM", label: "Second Show", available: 50 }
    ]
  }
];

// For each movie and show, keep seat layout
let seats = {};
movies.forEach(movie => {
  seats[movie.id] = {};
  movie.shows.forEach(show => {
    seats[movie.id][show.id] = Array.from({ length: 50 }, (_, i) => ({
      seat_number: i + 1,
      is_booked: false
    }));
  });
});

module.exports = {
  getMovies: () => movies,
  getShows: (movieId) => {
    const movie = movies.find(m => m.id == movieId);
    return movie ? movie.shows : [];
  },
  getSeats: (movieId, showId) => {
    if (seats[movieId] && seats[movieId][showId]) {
      return seats[movieId][showId];
    }
    return [];
  },
  bookSeats: (movieId, showId, seatNumbers) => {
    const movie = movies.find(m => m.id == movieId);
    if (!movie) return { success: false, error: "Movie not found" };
    const show = movie.shows.find(s => s.id == showId);
    if (!show) return { success: false, error: "Show not found" };
    const seatArr = seats[movieId][showId];
    // Check if all seats are available
    for (let sn of seatNumbers) {
      let seat = seatArr.find(s => s.seat_number == sn);
      if (!seat || seat.is_booked) return { success: false, error: "Some seats already booked" };
    }
    // Book seats
    for (let sn of seatNumbers) {
      let seat = seatArr.find(s => s.seat_number == sn);
      seat.is_booked = true;
    }
    show.available -= seatNumbers.length;
    return {
      success: true,
      movie: movie.name,
      show: show.label,
      time: show.time,
      seats: seatNumbers,
      total: seatNumbers.length * movie.price,
      remainingSeats: show.available
    };
  }
};