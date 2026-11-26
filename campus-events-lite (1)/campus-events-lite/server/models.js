const { Schema, model } = require("mongoose");

const User = model("User", new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
}));

const Event = model("Event", new Schema({
  title: String,
  date: Date,
  venue: String,
  seats: Number,
}));

const bookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User" },
  event: { type: Schema.Types.ObjectId, ref: "Event" },
});
bookingSchema.index({ user: 1, event: 1 }, { unique: true }); // one booking per student per event
const Booking = model("Booking", bookingSchema);

module.exports = { User, Event, Booking };
