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
  name: string;
}

interface Point {
  id: number;
  park_id: number;
  zone_id: number | null;
  park_name?: string;
  zone_name?: string | null;
  name: string;
  type: string | null;
  description: string | null;
  latitude: number | null;
  longitude: number | null;
  map_x: number | null;
  map_y: number | null;
  map_z: number | null;
  image_url: string | null;
}

type FormData = Omit<Point, "id" | "park_name" | "zone_name">;

const initialForm: FormData = {
  park_id: 1,
  zone_id: null,
  name: "",
  type: "",
  description: "",
  latitude: null,
  longitude: null,
  map_x: null,
  map_y: null,
  map_z: null,
  image_url: "",
};

function PointsInteret() {
  const [points, setPoints] = useState<Point[]>([]);
  const [parks, setParks] = useState<Park[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [form, setForm] = useState<FormData>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [p, pa, z] = await Promise.all([
        apiGet<Point[]>("/points-of-interest"),
        apiGet<Park[]>("/parks"),
        apiGet<Zone[]>("/zones"),
      ]);
      setPoints(p);
      setParks(pa);
      setZones(z);
    } catch {
      setError("Impossible de charger les données.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "park_id") {
      setForm({ ...form, park_id: Number(value), zone_id: null });
    } else if (name === "zone_id") {
      setForm({ ...form, zone_id: value ? Number(value) : null });
    } else if (["latitude", "longitude", "map_x", "map_y", "map_z"].includes(name)) {
      setForm({ ...form, [name]: value === "" ? null : Number(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const openNew = () => {
    setForm({ ...initialForm, park_id: parks[0]?.id ?? 1 });
    setEditingId(null);
    setShowForm(true);
    setError("");
  };

  const openEdit = (point: Point) => {
    const { id, park_name, zone_name, ...data } = point;
    setForm(data);
    setEditingId(id);
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId !== null) {
        await apiPut(`/points-of-interest/${editingId}`, form);
      } else {
        await apiPost("/points-of-interest", form);
      }
      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
      await loadData();
    } catch {
      setError("Erreur lors de l'enregistrement.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Supprimer ce point d'intérêt ?")) return;
    try {
      await apiDelete(`/points-of-interest/${id}`);
      await loadData();
    } catch {
      setError("Impossible de supprimer ce point.");
    }
  };

  const filteredZones = zones.filter(z => z.park_id === form.park_id);

  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestion des points d'intérêt</h1>
            <p>Gérer les lieux remarquables du parc.</p>
          </div>
          <button className="admin-btn-primary" onClick={openNew}>
            + Ajouter un point
          </button>
        </header>

        {error && <p className="admin-error">{error}</p>}

        {showForm && (
          <section className="admin-form-card">
            <h2>{editingId !== null ? "Modifier le point" : "Ajouter un point"}</h2>
            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <label>Parc *
                  <select name="park_id" value={form.park_id} onChange={handleChange} required>
                    {parks.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </label>

                <label>Zone
                  <select name="zone_id" value={form.zone_id ?? ""} onChange={handleChange}>
                    <option value="">Aucune zone</option>
                    {filteredZones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
                  </select>
                </label>

                <label>Nom *
                  <input name="name" value={form.name} onChange={handleChange} required />
                </label>

                <label>Type
                  <input name="type" value={form.type ?? ""} onChange={handleChange} />
                </label>

                <label>Latitude
                  <input type="number" step="any" name="latitude" value={form.latitude ?? ""} onChange={handleChange} />
                </label>

                <label>Longitude
                  <input type="number" step="any" name="longitude" value={form.longitude ?? ""} onChange={handleChange} />
                </label>

                <label>Position X (3D)
                  <input type="number" step="any" name="map_x" value={form.map_x ?? ""} onChange={handleChange} />
                </label>

                <label>Position Y (3D)
                  <input type="number" step="any" name="map_y" value={form.map_y ?? ""} onChange={handleChange} />
                </label>

                <label>Position Z (3D)
                  <input type="number" step="any" name="map_z" value={form.map_z ?? ""} onChange={handleChange} />
                </label>

                <label>URL de l'image
                  <input name="image_url" value={form.image_url ?? ""} onChange={handleChange} />
                </label>

                <label>Description
                  <textarea name="description" value={form.description ?? ""} onChange={handleChange} rows={4} />
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editingId !== null ? "Enregistrer" : "Ajouter"}
                </button>
                <button type="button" className="admin-btn-cancel" onClick={() => setShowForm(false)}>
                  Annuler
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="admin-table-section">
          <div className="admin-section-header">
            <h2>Liste des points ({points.length})</h2>
          </div>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                                  <th>ID</th>
                  <th>Nom</th>
                  <th>Type</th>
                  <th>Parc</th>
                  <th>Zone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {points.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>{p.type || "—"}</td>
                    <td>{p.park_name || "—"}</td>
                    <td>{p.zone_name || "—"}</td>
                    <td>
                      <button
                        className="admin-btn-edit"
                        onClick={() => openEdit(p)}
                      >
                        Modifier
                      </button>
                      <button
                        className="admin-btn-delete"
                        onClick={() => handleDelete(p.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
                {points.length === 0 && (
                  <tr>
                    <td colSpan={6}>Aucun point d'intérêt enregistré.</td>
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

export default PointsInteret;