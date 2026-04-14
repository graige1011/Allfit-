function Locaties() {
  return (
    <div className="page">
      <h1>Locaties</h1>
      <p>
        AllFit heeft op dit moment vestigingen in Den Haag en Delft.
      </p>

      <div className="cards-section">
        <div className="card">
          <h2>Den Haag</h2>
          <p>
            Moderne fitnessruimte, groepslessen, kickboksruimte, douches en kleedkamers.
          </p>
        </div>

        <div className="card">
          <h2>Delft</h2>
          <p>
            Toegankelijke sportfaciliteiten met professionele trainers en persoonlijke begeleiding.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Locaties;