import { useEffect, useState } from "react";
import { api } from "./api";

export default function Events({ mine }) {
  const [events, setEvents] = useState([]);
  const [booked, setBooked] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const my = await api("/my-bookings");
    setBooked(my.map((e) => e._id));
    setEvents(mine ? my : await api("/events"));
  }
  useEffect(() => { load(); }, [mine]);

  async function toggle(id) {
    try {
      const isBooked = booked.includes(id);
      const res = await api(`/events/${id}/book`, isBooked ? "DELETE" : "POST");
      setMsg(res.msg);
      load();
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <div>
      {msg && <p className="msg">{msg}</p>}
      {events.length === 0 && <p>No events here yet.</p>}
      <div className="grid">
        {events.map((e) => (
          <div className="card" key={e._id}>
            <h3>{e.title}</h3>
            <p>📅 {new Date(e.date).toDateString()}</p>
            <p>📍 {e.venue}</p>
            <p>🎟️ {e.seats} seats left</p>
            <button className={booked.includes(e._id) ? "outline" : ""} onClick={() => toggle(e._id)}>
              {booked.includes(e._id) ? "Cancel booking" : "Book seat"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
