import { useState } from "react";
import { api } from "./api";

export default function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      const data = await api(isSignup ? "/signup" : "/login", "POST", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      onLogin(data.name);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{isSignup ? "Create account" : "Student login"}</h2>
      {isSignup && <input name="name" placeholder="Full name" onChange={set} />}
      <input name="email" type="email" placeholder="Email" onChange={set} />
      <input name="password" type="password" placeholder="Password" onChange={set} />
      {error && <p className="error">{error}</p>}
      <button>{isSignup ? "Sign up" : "Log in"}</button>
      <p className="link" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
        {isSignup ? "Have an account? Log in" : "New here? Sign up"}
      </p>
    </form>
  );
}
