import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { apiGet, apiPost, apiPut, apiDelete } from "../../services/api";
import "./Dashboard.css";

interface Building {
  id: number;
  name: string;
  category: string | null;
  description: string | null;
  function: string | null;
  image_url: string | null;
}

type BuildingForm = Omit<Building, "id">;

const emptyForm: BuildingForm = {
  name: "",
  category: "",
  description: "",
  function: "",
  image_url: "",
};

function Batiments() {
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [form, setForm] = useState<BuildingForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const loadBuildings = async () => {
    try {
      const data = await apiGet<Building[]>("/buildings");
      setBuildings(data);
    } catch {
      setError("Impossible de charger les bâtiments.");
    }
  };

  useEffect(() => {
    loadBuildings();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openNewForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setError("");
  };

  const openEditForm = (building: Building) => {
    const { id, ...buildingData } = building;
    setForm(buildingData);
    setEditingId(id);
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Le nom du bâtiment est obligatoire.");
      return;
    }

    try {
      if (editingId !== null) {
        await apiPut(`/buildings/${editingId}`, form);
      } else {
        await apiPost("/buildings", form);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadBuildings();
    } catch {
      setError("Erreur lors de l'enregistrement du bâtiment.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce bâtiment ?")) {
      return;
    }

    try {
      await apiDelete(`/buildings/${id}`);
      await loadBuildings();
    } catch {
      setError("Impossible de supprimer ce bâtiment.");
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestion des bâtiments</h1>
            <p>Gérer les bâtiments et les infrastructures du parc.</p>
          </div>

          <button className="admin-btn-primary" onClick={openNewForm}>
            + Ajouter un bâtiment
          </button>
        </header>

        {error && <p className="admin-error">{error}</p>}

        {showForm && (
          <section className="admin-form-card">
            <h2>
              {editingId !== null ? "Modifier le bâtiment" : "Ajouter un bâtiment"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <label>
                  Nom *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Catégorie
                  <input
                    name="category"
                    value={form.category ?? ""}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Fonction
                  <input
                    name="function"
                    value={form.function ?? ""}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  URL de l'image
                  <input
                    name="image_url"
                    value={form.image_url ?? ""}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Description
                  <textarea
                    name="description"
                    value={form.description ?? ""}
                    onChange={handleChange}
                    rows={4}
                  />
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editingId !== null ? "Enregistrer les modifications" : "Ajouter"}
                </button>

                <button
                  type="button"
                  className="admin-btn-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="admin-table-section">
          <div className="admin-section-header">
            <h2>Liste des bâtiments ({buildings.length})</h2>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Catégorie</th>
                  <th>Fonction</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {buildings.map((building) => (
                  <tr key={building.id}>
                    <td>{building.id}</td>
                    <td>{building.name}</td>
                    <td>{building.category || "—"}</td>
                    <td>{building.function || "—"}</td>
                    <td>
                      <button
                        className="admin-btn-edit"
                        onClick={() => openEditForm(building)}
                      >
                        Modifier
                      </button>

                      <button
                        className="admin-btn-delete"
                        onClick={() => handleDelete(building.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {buildings.length === 0 && (
                  <tr>
                    <td colSpan={5}>Aucun bâtiment enregistré.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Batiments;