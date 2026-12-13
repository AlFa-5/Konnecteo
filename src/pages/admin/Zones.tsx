import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { apiGet, apiPost, apiPut, apiDelete } from "../../services/api";
import "./Dashboard.css";

interface Park {
  id: number;
  name: string;
}

interface Zone {
  id: number;
  park_id: number;
  park_name?: string;
  name: string;
  description: string | null;
  category: string | null;
  map_x: number | null;
  map_z: number | null;
  radius_x: number | null;
  radius_z: number | null;
}

const emptyForm = {
  park_id: "",
  name: "",
  description: "",
  category: "",
  map_x: "",
  map_z: "",
  radius_x: "",
  radius_z: "",
};

function Zones() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [parks, setParks] = useState<Park[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [zonesData, parksData] = await Promise.all([
        apiGet<Zone[]>("/zones"),
        apiGet<Park[]>("/parks"),
      ]);

      setZones(zonesData);
      setParks(parksData);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      park_id: parks.length > 0 ? String(parks[0].id) : "",
    });
    setShowForm(true);
    setError("");
  };

  const openEditForm = (zone: Zone) => {
    setEditingId(zone.id);
    setForm({
      park_id: String(zone.park_id),
      name: zone.name,
      description: zone.description ?? "",
      category: zone.category ?? "",
      map_x: zone.map_x === null ? "" : String(zone.map_x),
      map_z: zone.map_z === null ? "" : String(zone.map_z),
      radius_x: zone.radius_x === null ? "" : String(zone.radius_x),
      radius_z: zone.radius_z === null ? "" : String(zone.radius_z),
    });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const data = {
      park_id: Number(form.park_id),
      name: form.name.trim(),
      description: form.description || null,
      category: form.category || null,
      map_x: form.map_x === "" ? null : Number(form.map_x),
      map_z: form.map_z === "" ? null : Number(form.map_z),
      radius_x: form.radius_x === "" ? null : Number(form.radius_x),
      radius_z: form.radius_z === "" ? null : Number(form.radius_z),
    };

    try {
      if (editingId !== null) {
        await apiPut(`/zones/${editingId}`, data);
      } else {
        await apiPost("/zones", data);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette zone ?")) return;

    try {
      await apiDelete(`/zones/${id}`);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <h1>Gestion des zones</h1>
          <p>Gérez les différentes zones de vos parcs.</p>
        </header>

        <section className="admin-table-section">
          <div className="admin-section-header">
            <h2>Liste des zones ({zones.length})</h2>
            <button className="admin-btn-primary" onClick={openNewForm}>
              + Ajouter une zone
            </button>
          </div>

          {error && <p className="admin-error">{error}</p>}

          {loading ? (
            <p>Chargement des zones...</p>
          ) : zones.length === 0 ? (
            <p>Aucune zone enregistrée.</p>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Parc</th>
                    <th>Catégorie</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {zones.map((zone) => (
                    <tr key={zone.id}>
                      <td>{zone.id}</td>
                      <td>{zone.name}</td>
                      <td>{zone.park_name ?? zone.park_id}</td>
                      <td>{zone.category ?? "—"}</td>
                      <td>
                        <button
                          className="admin-btn-edit"
                          onClick={() => openEditForm(zone)}
                        >
                          Modifier
                        </button>

                        <button
                          className="admin-btn-delete"
                          onClick={() => handleDelete(zone.id)}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {showForm && (
          <section className="admin-form-card">
            <h2>{editingId !== null ? "Modifier la zone" : "Nouvelle zone"}</h2>

            <form onSubmit={handleSubmit}>
              <label>Parc</label>
              <select
                name="park_id"
                value={form.park_id}
                onChange={handleChange}
                required
              >
                {parks.map((park) => (
                  <option key={park.id} value={park.id}>
                    {park.name}
                  </option>
                ))}
              </select>

              <label>Nom de la zone</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
              />

              <label>Catégorie</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
              />

              <label>Position X (map_x)</label>
              <input
                type="number"
                step="any"
                name="map_x"
                value={form.map_x}
                onChange={handleChange}
              />

              <label>Position Z (map_z)</label>
              <input
                type="number"
                step="any"
                name="map_z"
                value={form.map_z}
                onChange={handleChange}
              />

              <label>Rayon X</label>
              <input
                type="number"
                step="any"
                min="0"
                name="radius_x"
                value={form.radius_x}
                onChange={handleChange}
              />

              <label>Rayon Z</label>
              <input
                type="number"
                step="any"
                min="0"
                name="radius_z"
                value={form.radius_z}
                onChange={handleChange}
              />

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editingId !== null ? "Enregistrer" : "Ajouter"}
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
      </main>
    </div>
  );
}

export default Zones;
