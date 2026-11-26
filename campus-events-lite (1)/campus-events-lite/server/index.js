require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", require("./routes"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => app.listen(process.env.PORT || 4000, () => console.log("API on port", process.env.PORT || 4000)))
  .catch((err) => console.error("DB error:", err.message));
