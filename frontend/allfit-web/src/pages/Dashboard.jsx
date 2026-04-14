function Dashboard({ loggedInUser }) {
  if (!loggedInUser) {
    return (
      <div className="page">
        <h1>Dashboard</h1>
        <p>Je bent nog niet ingelogd.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Welkom terug, {loggedInUser.name}.</p>

      <div className="card dashboard-card">
        <h2>Mijn abonnement</h2>
        <p>
          <strong>Naam:</strong> {loggedInUser.name}
        </p>
        <p>
          <strong>E-mail:</strong> {loggedInUser.email}
        </p>
        <p>
          <strong>Gekozen plan:</strong> {loggedInUser.selectedPlan}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;