import { useState } from "react";
import Auth from "./Auth";
import Events from "./Events";

export default function App() {
  const [name, setName] = useState(localStorage.getItem("name"));
  const [tab, setTab] = useState("all");

  function logout() {
    localStorage.clear();
    setName(null);
  }

  return (
    <div className="container">
      <header>
        <h1>🎓 Campus Events</h1>
        {name && (
          <nav>
            <button className={tab === "all" ? "" : "outline"} onClick={() => setTab("all")}>All events</button>
            <button className={tab === "mine" ? "" : "outline"} onClick={() => setTab("mine")}>My bookings</button>
            <span>Hi, {name}</span>
            <button className="outline" onClick={logout}>Logout</button>
          </nav>
        )}
      </header>
      {name ? <Events mine={tab === "mine"} /> : <Auth onLogin={setName} />}
    </div>
  );
}
