import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { apiGet, apiPost, apiPut, apiDelete } from "../../services/api";
import "./Dashboard.css";

interface Plant {
  id: number;
  name: string;
  scientific_name: string | null;
  family: string | null;
  origin: string | null;
  description: string | null;
  habitat: string | null;
  height: string | null;
  particularities: string | null;
  medicinal_uses: string | null;
  properties: string | null;
  flowering_period: string | null;
  fruits: string | null;
  ecological_importance: string | null;
  image_url: string | null;
}

type PlantForm = Omit<Plant, "id">;

const emptyForm: PlantForm = {
  name: "",
  scientific_name: "",
  family: "",
  origin: "",
  description: "",
  habitat: "",
  height: "",
  particularities: "",
  medicinal_uses: "",
  properties: "",
  flowering_period: "",
  fruits: "",
  ecological_importance: "",
  image_url: "",
};

function Plantes() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [form, setForm] = useState<PlantForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const loadPlants = async () => {
    try {
      const data = await apiGet<Plant[]>("/plants");
      setPlants(data);
    } catch {
      setError("Impossible de charger les plantes.");
    }
  };

  useEffect(() => {
    loadPlants();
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

  const openEditForm = (plant: Plant) => {
    const { id, ...plantData } = plant;
    setForm(plantData);
    setEditingId(id);
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Le nom de la plante est obligatoire.");
      return;
    }

    try {
      if (editingId !== null) {
        await apiPut(`/plants/${editingId}`, form);
      } else {
        await apiPost("/plants", form);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadPlants();
    } catch {
      setError("Une erreur est survenue lors de l'enregistrement.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette plante ?")) {
      return;
    }

    try {
      await apiDelete(`/plants/${id}`);
      await loadPlants();
    } catch {
      setError("Impossible de supprimer cette plante.");
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestion des plantes</h1>
            <p>Gérer les informations des plantes du parc.</p>
          </div>

          <button className="admin-btn-primary" onClick={openNewForm}>
            + Ajouter une plante
          </button>
        </header>

        {error && <p className="admin-error">{error}</p>}

        {showForm && (
          <section className="admin-form-card">
            <h2>{editingId ? "Modifier la plante" : "Ajouter une plante"}</h2>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <label>
                  Nom *
                  <input name="name" value={form.name} onChange={handleChange} required />
                </label>

                <label>
                  Nom scientifique
                  <input name="scientific_name" value={form.scientific_name ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Famille
                  <input name="family" value={form.family ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Origine
                  <input name="origin" value={form.origin ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Habitat
                  <input name="habitat" value={form.habitat ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Hauteur
                  <input name="height" value={form.height ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Période de floraison
                  <input name="flowering_period" value={form.flowering_period ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Fruits
                  <input name="fruits" value={form.fruits ?? ""} onChange={handleChange} />
                </label>

                <label>
                  URL de l'image
                  <input name="image_url" value={form.image_url ?? ""} onChange={handleChange} />
                </label>

                <label>
                  Description
                  <textarea name="description" value={form.description ?? ""} onChange={handleChange} rows={3} />
                </label>

                <label>
                  Particularités
                  <textarea name="particularities" value={form.particularities ?? ""} onChange={handleChange} rows={3} />
                </label>

                <label>
                  Usages médicinaux
                  <textarea name="medicinal_uses" value={form.medicinal_uses ?? ""} onChange={handleChange} rows={3} />
                </label>

                <label>
                  Propriétés
                  <textarea name="properties" value={form.properties ?? ""} onChange={handleChange} rows={3} />
                </label>

                <label>
                  Importance écologique
                  <textarea name="ecological_importance" value={form.ecological_importance ?? ""} onChange={handleChange} rows={3} />
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editingId ? "Enregistrer les modifications" : "Ajouter"}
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
            <h2>Liste des plantes ({plants.length})</h2>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Nom scientifique</th>
                  <th>Famille</th>
                  <th>Origine</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {plants.map((plant) => (
                  <tr key={plant.id}>
                    <td>{plant.id}</td>
                    <td>{plant.name}</td>
                    <td>{plant.scientific_name || "—"}</td>
                    <td>{plant.family || "—"}</td>
                    <td>{plant.origin || "—"}</td>
                    <td>
                      <button
                        className="admin-btn-edit"
                        onClick={() => openEditForm(plant)}
                      >
                        Modifier
                      </button>

                      <button
                        className="admin-btn-delete"
                        onClick={() => handleDelete(plant.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {plants.length === 0 && (
                  <tr>
                    <td colSpan={6}>Aucune plante enregistrée.</td>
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

export default Plantes;
