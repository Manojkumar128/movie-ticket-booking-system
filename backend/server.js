// // const express = require("express");
// // const cors = require("cors");
// // const bodyParser = require("body-parser");

// // const app = express();
// // app.use(cors());
// // app.use(bodyParser.json());

// // const path = require("path");
// // app.use(express.static(path.join(__dirname, "../frontend")));


// // const bookingRoutes = require("./routes/bookingRoutes");
// // app.use("/api", bookingRoutes);

// // app.listen(5000, () => {
// //   console.log("🚀 Server running on http://localhost:5000");
// // });
// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const path = require("path");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Serve frontend files
// app.use(express.static(path.join(__dirname, "../frontend")));

// const bookingRoutes = require("./routes/bookingRoutes");
// app.use("/api", bookingRoutes);

// // Serve index.html at root
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../frontend/index.html"));
// });

// app.listen(5000, () => {
//   console.log("✅ Connected to MySQL database!");
//   console.log("🚀 Server running on http://localhost:5000");
// });

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api", bookingRoutes);

// Serve index.html for root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(5000, () => {
  console.log("✅ Connected to MySQL database!");
  console.log("🚀 Server running on http://localhost:5000");
});


