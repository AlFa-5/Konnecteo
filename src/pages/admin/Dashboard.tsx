import Sidebar from "../../components/admin/Sidebar";

function Dashboard() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Tableau de bord</h1>
            <p>Bienvenue dans votre espace d'administration Konnecteo.</p>
          </div>
        </header>

        <section className="dashboard-stats">
          <div className="stat-card">
            <h3>Parcs</h3>
            <p>1</p>
          </div>

          <div className="stat-card">
            <h3>Zones</h3>
            <p>6</p>
          </div>

          <div className="stat-card">
            <h3>Animaux</h3>
            <p>0</p>
          </div>

          <div className="stat-card">
            <h3>Plantes</h3>
            <p>0</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
