import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Jouw sport, jouw doelen, jouw plek.</h1>
        <p>
          Ontdek fitness, groepslessen en kickboksen bij AllFit.
          Vind een locatie bij jou in de buurt en word vandaag nog lid.
        </p>

        <div className="hero-buttons">
          <Link to="/lid-worden" className="primary-btn">Word lid</Link>
          <Link to="/aanbod" className="secondary-btn">Bekijk aanbod</Link>
        </div>
      </section>

      <section className="cards-section">
        <div className="card">
          <h2>Fitness</h2>
          <p>Train met moderne apparatuur en professionele begeleiding.</p>
        </div>

        <div className="card">
          <h2>Groepslessen</h2>
          <p>Volg energieke groepslessen samen met andere sporters.</p>
        </div>

        <div className="card">
          <h2>Kickboksen</h2>
          <p>Werk aan conditie, kracht en techniek met kickbokstrainingen.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;