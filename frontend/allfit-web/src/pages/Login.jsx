import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ setLoggedInUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5146/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await response.json();

    if (response.ok) {
      setLoggedInUser(data);
      navigate("/dashboard");
    } else {
      alert(data.message || "Login mislukt");
    }
  };

  return (
    <div className="page">
      <h1>Login</h1>
      <p>Log in om je dashboard en abonnement te bekijken.</p>

      <form className="form" onSubmit={handleSubmit}>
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

        <button type="submit">Inloggen</button>
      </form>
    </div>
  );
}

export default Login;