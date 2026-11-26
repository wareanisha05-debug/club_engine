require("dotenv").config();
const mongoose = require("mongoose");
const { Event } = require("./models");

const day = (n) => new Date(Date.now() + n * 864e5);

mongoose.connect(process.env.MONGO_URL).then(async () => {
  await Event.deleteMany();
  await Event.insertMany([
    { title: "Hackathon 24h", date: day(5), venue: "Main Auditorium", seats: 100 },
    { title: "Intro to Git Workshop", date: day(8), venue: "Lab 3", seats: 40 },
    { title: "Cultural Night", date: day(12), venue: "Open Ground", seats: 300 },
    { title: "Football Tournament", date: day(15), venue: "Sports Complex", seats: 64 },
  ]);
  console.log("Events added");
  process.exit();
});
