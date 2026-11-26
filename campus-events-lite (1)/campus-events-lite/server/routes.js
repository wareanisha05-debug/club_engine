const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("./auth");
const { User, Event, Booking } = require("./models");

const makeToken = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ msg: "Fill all fields (password min 6 chars)" });
  if (await User.findOne({ email })) return res.status(400).json({ msg: "Email already used" });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.json({ token: makeToken(user), name: user.name });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email?.toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password)))
    return res.status(400).json({ msg: "Wrong email or password" });
  res.json({ token: makeToken(user), name: user.name });
});

router.get("/events", async (req, res) => {
  res.json(await Event.find().sort({ date: 1 }));
});

router.post("/events/:id/book", auth, async (req, res) => {
  // take a seat only if one is left (atomic, so it never goes below 0)
  const event = await Event.findOneAndUpdate({ _id: req.params.id, seats: { $gt: 0 } }, { $inc: { seats: -1 } });
  if (!event) return res.status(400).json({ msg: "No seats left" });
  try {
    await Booking.create({ user: req.userId, event: event._id });
    res.json({ msg: "Booked!" });
  } catch {
    await Event.updateOne({ _id: event._id }, { $inc: { seats: 1 } }); // give the seat back
    res.status(400).json({ msg: "Already booked" });
  }
});

router.delete("/events/:id/book", auth, async (req, res) => {
  const removed = await Booking.findOneAndDelete({ user: req.userId, event: req.params.id });
  if (removed) await Event.updateOne({ _id: req.params.id }, { $inc: { seats: 1 } });
  res.json({ msg: removed ? "Cancelled" : "Not booked" });
});

router.get("/my-bookings", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.userId }).populate("event");
  res.json(bookings.map((b) => b.event).filter(Boolean));
});

module.exports = router;
