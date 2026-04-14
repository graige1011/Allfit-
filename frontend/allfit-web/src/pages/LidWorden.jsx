import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function LidWorden() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState("Maandelijks");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5146/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password,
        selectedPlan: plan
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registratie gelukt. Je kunt nu inloggen.");
      navigate("/login");
    } else {
      alert(data.message || "Registratie mislukt");
    }
  };

  return (
    <div className="page">
      <h1>Lid worden</h1>
      <p>
        Kies een abonnement dat bij jou past en schrijf je eenvoudig online in.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Naam
          <input
            type="text"
            placeholder="Jouw naam"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          E-mail
          <input
            type="email"
            placeholder="Jouw e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          Wachtwoord
          <input
            type="password"
            placeholder="Jouw wachtwoord"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <label>
          Abonnement
          <select value={plan} onChange={(e) => setPlan(e.target.value)}>
            <option>Maandelijks</option>
            <option>3 maanden</option>
            <option>6 maanden</option>
            <option>12 maanden</option>
            <option>Weekendpas</option>
            <option>Stille-uren pas</option>
          </select>
        </label>

        <button type="submit">Word nu lid</button>

        <p className="login-link-text">
          Heb je al een account?{" "}
          <Link to="/login" className="inline-link">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LidWorden;