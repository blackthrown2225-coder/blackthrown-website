import React, { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import { supabase } from "./supabase";
import "./Admin.css";

function Admin() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [session, setSession] = useState(null);
const [checking, setChecking] = useState(true);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

useEffect(() => {
supabase.auth.getSession().then(({ data }) => {
setSession(data.session);
setChecking(false);
});

const {
  data: { subscription },
} = supabase.auth.onAuthStateChange((_event, newSession) => {
  setSession(newSession);
});

return () => subscription.unsubscribe();

}, []);

const handleLogin = async (e) => {
e.preventDefault();
setLoading(true);
setError("");

const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

setLoading(false);

if (error) {
  setError("Invalid email or password. Please try again.");
  return;
}

setSession(data.session);

};

if (checking) {
return <p>Checking login...</p>;
}

if (session) {
return <Dashboard />;
}

return (
<div className="admin-page">
<div className="admin-box">
<h1>
BLACK<span>THROWN</span>
</h1>

    <p>OWNER ADMIN PANEL</p>

    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Owner Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "PLEASE WAIT..." : "OWNER LOGIN"}
      </button>
    </form>

    {error && <p className="admin-note">{error}</p>}

    <p className="admin-note">
      PRIVATE ACCESS • BLACKTHROWN
    </p>
  </div>
</div>

);
}

export default Admin;