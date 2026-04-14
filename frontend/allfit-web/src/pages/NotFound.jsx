import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page">
      <h1>Pagina niet gevonden</h1>
      <p>De pagina die je zoekt bestaat niet.</p>
      <Link to="/" className="primary-btn">Terug naar home</Link>
    </div>
  );
}

export default NotFound;