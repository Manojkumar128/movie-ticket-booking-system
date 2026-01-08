const db = require("../models/db");

exports.getMovies = (req, res) => {
  res.json(db.getMovies());
};

exports.getShows = (req, res) => {
  const movieId = req.params.movieId;
  res.json(db.getShows(movieId));
};

exports.getSeats = (req, res) => {
  const movieId = req.params.movieId;
  const showId = req.params.showId;
  res.json(db.getSeats(movieId, showId));
};

exports.bookSeats = (req, res) => {
  const { movieId, showId, seats } = req.body;
  const result = db.bookSeats(movieId, showId, seats);
  if (result.success) {
    res.json(result);
  } else {
    res.status(400).json(result);
  }
};