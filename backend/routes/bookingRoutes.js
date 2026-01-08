// // const express = require("express");
// // const router = express.Router();
// // const bookingController = require("../controllers/bookingController");

// // router.get("/movies", bookingController.getMovies);
// // router.get("/seats/:movieId", bookingController.getSeats);
// // router.post("/book", bookingController.bookSeats);

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const bookingController = require("../controllers/bookingController");

// // Get all movies
// router.get("/movies", bookingController.getMovies);

// // Book seats
// router.post("/book", bookingController.bookSeats);

// module.exports = router;
const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

router.get("/movies", bookingController.getMovies);
router.get("/shows/:movieId", bookingController.getShows);
router.get("/seats/:movieId/:showId", bookingController.getSeats);
router.post("/book", bookingController.bookSeats);

module.exports = router;