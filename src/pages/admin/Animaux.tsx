import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { apiGet, apiPost, apiPut, apiDelete } from "../../services/api";
import "./Dashboard.css";

interface ConservationStatus {
  id: number;
  code: string;
  name: string;
  description: string | null;
}

interface Animal {
  id: number;
  name: string;
  scientific_name: string | null;
  category: string | null;
  description: string | null;
  origin: string | null;
  habitat: string | null;
  diet: string | null;
  behavior: string | null;
  conservation_status_id: number | null;
  conservation_code?: string;
  lifespan: string | null;
  image_url: string | null;
}

interface AnimalForm {
  name: string;
  scientific_name: string;
  category: string;
  description: string;
  origin: string;
  habitat: string;
  diet: string;
  behavior: string;
  conservation_status_id: string;
  lifespan: string;
  image_url: string;
}

const emptyForm: AnimalForm = {
  name: "",
  scientific_name: "",
  category: "",
  description: "",
  origin: "",
  habitat: "",
  diet: "",
  behavior: "",
  conservation_status_id: "",
  lifespan: "",
  image_url: "",
};

function Animaux() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [statuses, setStatuses] = useState<ConservationStatus[]>([]);
  const [form, setForm] = useState<AnimalForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setError("");

      const [animalsData, statusesData] = await Promise.all([
        apiGet<Animal[]>("/animals"),
        apiGet<ConservationStatus[]>("/conservation-statuses"),
      ]);

      setAnimals(animalsData);
      setStatuses(statusesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les données."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openNewForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setError("");
  };

  const openEditForm = (animal: Animal) => {
    setForm({
      name: animal.name || "",
      scientific_name: animal.scientific_name || "",
      category: animal.category || "",
      description: animal.description || "",
      origin: animal.origin || "",
      habitat: animal.habitat || "",
      diet: animal.diet || "",
      behavior: animal.behavior || "",
      conservation_status_id: animal.conservation_status_id
        ? String(animal.conservation_status_id)
        : "",
      lifespan: animal.lifespan || "",
      image_url: animal.image_url || "",
    });

    setEditingId(animal.id);
    setShowForm(true);
    setError("");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Le nom de l'animal est obligatoire.");
      return;
    }

    const data = {
      name: form.name.trim(),
      scientific_name: form.scientific_name || null,
      category: form.category || null,
      description: form.description || null,
      origin: form.origin || null,
      habitat: form.habitat || null,
      diet: form.diet || null,
      behavior: form.behavior || null,
      conservation_status_id: form.conservation_status_id
        ? Number(form.conservation_status_id)
        : null,
      lifespan: form.lifespan || null,
      image_url: form.image_url || null,
    };

    try {
      setError("");

      if (editingId !== null) {
        await apiPut(`/animals/${editingId}`, data);
      } else {
        await apiPost("/animals", data);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de l'enregistrement."
      );
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer cet animal ?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await apiDelete(`/animals/${id}`);
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de supprimer cet animal."
      );
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <h1>Gestion des animaux</h1>
            <p>Ajouter, modifier et gérer les animaux du parc.</p>
          </div>
        </header>

        {error && <div className="admin-error">{error}</div>}

        <section className="admin-table-section">
          <div className="admin-section-header">
            <h2>Liste des animaux ({animals.length})</h2>

            <button
              className="admin-btn-primary"
              onClick={openNewForm}
            >
              + Ajouter un animal
            </button>
          </div>

          {loading ? (
            <p>Chargement des animaux...</p>
          ) : animals.length === 0 ? (
            <p>Aucun animal enregistré.</p>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Nom scientifique</th>
                    <th>Catégorie</th>
                    <th>Statut UICN</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {animals.map((animal) => (
                    <tr key={animal.id}>
                      <td>{animal.id}</td>
                      <td>{animal.name}</td>
                      <td>{animal.scientific_name || "-"}</td>
                      <td>{animal.category || "-"}</td>
                      <td>{animal.conservation_code || "-"}</td>
                      <td>
                        <button
                          className="admin-btn-edit"
                          onClick={() => openEditForm(animal)}
                        >
                          Modifier
                        </button>

                        <button
                          className="admin-btn-delete"
                          onClick={() => handleDelete(animal.id)}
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
            <h2>
              {editingId !== null
                ? "Modifier un animal"
                : "Ajouter un animal"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="admin-form-grid">
                <div>
                  <label>Nom *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>Nom scientifique</label>
                  <input
                    name="scientific_name"
                    value={form.scientific_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Catégorie</label>
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Origine</label>
                  <input
                    name="origin"
                    value={form.origin}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Habitat</label>
                  <input
                    name="habitat"
                    value={form.habitat}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Alimentation</label>
                  <input
                    name="diet"
                    value={form.diet}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Comportement</label>
                  <input
                    name="behavior"
                    value={form.behavior}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label>Durée de vie</label>
                  <input
                    name="lifespan"
                    value={form.lifespan}
                    onChange={handleChange}
                    placeholder="Ex : 20 ans"
                  />
                </div>

                <div>
                  <label>Statut de conservation (UICN)</label>
                  <select
                    name="conservation_status_id"
                    value={form.conservation_status_id}
                    onChange={handleChange}
                  >
                    <option value="">Non renseigné</option>

                    {statuses.map((status) => (
                      <option key={status.id} value={status.id}>
                        {status.code} - {status.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>URL de l'image</label>
                  <input
                    name="image_url"
                    value={form.image_url}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div>
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="admin-btn-primary">
                  {editingId !== null
                    ? "Enregistrer les modifications"
                    : "Ajouter l'animal"}
                </button>

                <button
                  type="button"
                  className="admin-btn-cancel"
                  onClick={() => {
                    setShowForm(false);
                    setForm(emptyForm);
                    setEditingId(null);
                  }}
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

export default Animaux;
