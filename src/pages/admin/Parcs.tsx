import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { apiGet, apiPost, apiPut, apiDelete } from "../../services/api";
import "./Dashboard.css";

interface Park {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  image_url: string | null;
  is_active: number;
}

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  address: "",
  latitude: "",
  longitude: "",
  image_url: "",
  is_active: 1,
};

function Parcs() {
  const [parks, setParks] = useState<Park[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadParks() {
    try {
      setLoading(true);
      const data = await apiGet<Park[]>("/parks");
      setParks(data);
      setError("");
    } catch (err) {
      setError("Impossible de charger les parcs.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadParks();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function openNewForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(park: Park) {
    setForm({
      name: park.name,
      slug: park.slug,
      description: park.description || "",
      address: park.address || "",
      latitude: park.latitude?.toString() || "",
      longitude: park.longitude?.toString() || "",
      image_url: park.image_url || "",
      is_active: park.is_active,
    });
    setEditingId(park.id);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = {
      ...form,
      latitude: form.latitude === "" ? null : Number(form.latitude),
      longitude: form.longitude === "" ? null : Number(form.longitude),
      is_active: Number(form.is_active),
    };

    try {
      if (editingId !== null) {
        await apiPut(`/parks/${editingId}`, data);
        alert("Parc modifié avec succès !");
      } else {
        await apiPost("/parks", data);
        alert("Parc ajouté avec succès !");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadParks();
    } catch (err) {
      console.error(err);
      alert("Une erreur est survenue lors de l'enregistrement.");
    }
  }

  async function handleDelete(park: Park) {
    if (park.id === 1) {
      alert("Le parc principal de Tsimbazaza ne peut pas être supprimé.");
      return;
    }

    if (!window.confirm(`Voulez-vous vraiment supprimer le parc "${park.name}" ?`)) {
      return;
    }

    try {
      await apiDelete(`/parks/${park.id}`);
      alert("Parc supprimé avec succès !");
      await loadParks();
    } catch (err) {
      console.error(err);
      alert("Impossible de supprimer ce parc.");
    }
  }

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestion des parcs</h1>
            <p>Gérez les différents parcs disponibles dans Konnecteo.</p>
          </div>
        </header>

        <section className="admin-table-section">
          <div className="admin-section-header">
            <h2>Liste des parcs ({parks.length})</h2>
            <button className="admin-btn-primary" onClick={openNewForm}>
              + Ajouter un parc
            </button>
          </div>

          {error && <p className="admin-error">{error}</p>}

          {loading ? (
            <p>Chargement des parcs...</p>
          ) : parks.length === 0 ? (
            <p>Aucun parc enregistré.</p>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Adresse</th>
                    <th>Slug</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {parks.map((park) => (
                    <tr key={park.id}>
                      <td>{park.name}</td>
                      <td>{park.address || "Non renseignée"}</td>
                      <td>{park.slug}</td>
                      <td>
                        {park.is_active ? "Actif" : "Inactif"}
                      </td>
                      <td>
                        <button
                          className="admin-btn-edit"
                          onClick={() => openEditForm(park)}
                        >
                          Modifier
                        </button>

                        <button
                          className="admin-btn-delete"
                          onClick={() => handleDelete(park)}
                          disabled={park.id === 1}
                          title={
                            park.id === 1
                              ? "Le parc principal est protégé"
                              : "Supprimer ce parc"
                          }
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
          <div className="admin-form-card">
            <h2>
              {editingId !== null ? "Modifier le parc" : "Ajouter un parc"}
            </h2>

            <form onSubmit={handleSubmit}>
              <label>Nom du parc *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Slug *</label>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="exemple-parc"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
              />

              <label>Adresse</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
              />

              <label>Latitude</label>
              <input
                type="number"
                step="any"
                name="latitude"
                value={form.latitude}
                onChange={handleChange}
              />

              <label>Longitude</label>
              <input
                type="number"
                step="any"
                name="longitude"
                value={form.longitude}
                onChange={handleChange}
              />

              <label>URL de l'image</label>
              <input
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
              />

              <label>Statut</label>
              <select
                name="is_active"
                value={form.is_active}
                onChange={handleChange}
              >
                <option value={1}>Actif</option>
                <option value={0}>Inactif</option>
              </select>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  Enregistrer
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
          </div>
        )}
      </main>
    </div>
  );
}

export default Parcs;
