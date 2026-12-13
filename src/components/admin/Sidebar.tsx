import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h2>Konnecteo</h2>
        <span>Administration</span>
      </div>

      <nav className="sidebar-nav">
        <Link to="/admin">Tableau de bord</Link>
        <Link to="/admin/parcs">Gestion des parcs</Link>
        <Link to="/admin/zones">Gestion des zones</Link>
        <Link to="/admin/animaux">Gestion des animaux</Link>
        <Link to="/admin/plantes">Gestion des plantes</Link>
        <Link to="/admin/batiments">Gestion des bâtiments</Link>
        <Link to="/admin/points-interet">Points d'intérêt</Link>
      </nav>

      <div className="sidebar-footer">
        <Link to="/">Retour au site</Link>
      </div>
    </aside>
  );
}

export default Sidebar;
