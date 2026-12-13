import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Wallet } from "lucide-react";

type Categorie = { id: string; groupe: string; nom: string; prix: number };
type Tarifs = { exemple: boolean; devise: string; categories: Categorie[] };

const format = (n: number) => n.toLocaleString("fr-FR");

function Budget() {
  const navigate = useNavigate();
  const [tarifs, setTarifs] = useState<Tarifs | null>(null);
  const [erreur, setErreur] = useState(false);
  const [quantites, setQuantites] = useState<Record<string, number>>({});
  const [argent, setArgent] = useState("");

  useEffect(() => {
    fetch("/data/tarifs.json")
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(setTarifs)
      .catch(() => setErreur(true));
  }, []);

  const changer = (id: string, delta: number) =>
    setQuantites((q) => ({
      ...q,
      [id]: Math.min(99, Math.max(0, (q[id] ?? 0) + delta)),
    }));

  const categories = tarifs?.categories ?? [];
  const devise = tarifs?.devise ?? "Ar";
  const total = categories.reduce((s, c) => s + c.prix * (quantites[c.id] ?? 0), 0);
  const personnes = categories.reduce((s, c) => s + (quantites[c.id] ?? 0), 0);
  const groupes = [...new Set(categories.map((c) => c.groupe))];
  const reste = Number(argent) - total;

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-8 text-gray-900">
      <div className="mx-auto max-w-md">
        <button
          onClick={() => navigate("/")}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-emerald-700"
        >
          <ArrowLeft size={20} />
          Retour
        </button>

        <h1 className="flex items-center gap-3 text-3xl font-bold">
          <Wallet className="text-emerald-700" size={30} />
          Mon budget
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Calculez le prix des entrées avant de venir au parc.
        </p>

        {erreur && (
          <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            Impossible de charger les tarifs. Rechargez la page.
          </p>
        )}
        {!tarifs && !erreur && <p className="mt-6 text-sm">Chargement des tarifs…</p>}

        {tarifs && (
          <>
            {tarifs.exemple && (
              <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                Tarifs d'exemple, non officiels. Vérifiez les prix à l'entrée du parc.
              </p>
            )}

            {groupes.map((groupe) => (
              <section key={groupe} className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-2 font-bold">{groupe}</h2>
                {categories
                  .filter((c) => c.groupe === groupe)
                  .map((c) => (
                    <div key={c.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-medium">{c.nom}</p>
                        <p className="text-sm text-gray-500">
                          {format(c.prix)} {devise}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => changer(c.id, -1)}
                          disabled={!quantites[c.id]}
                          aria-label={`Retirer : ${c.nom}, ${groupe}`}
                          className="rounded-full border border-emerald-700 p-2 text-emerald-700 disabled:opacity-30"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-6 text-center font-bold">{quantites[c.id] ?? 0}</span>
                        <button
                          onClick={() => changer(c.id, 1)}
                          aria-label={`Ajouter : ${c.nom}, ${groupe}`}
                          className="rounded-full bg-emerald-700 p-2 text-white"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
              </section>
            ))}

            <section className="mt-6 rounded-2xl bg-emerald-800 p-5 text-white" aria-live="polite">
              <p className="text-sm text-emerald-100">
                Total pour {personnes} personne{personnes > 1 ? "s" : ""}
              </p>
              <p className="text-4xl font-bold">
                {format(total)} {devise}
              </p>

              <label className="mt-4 block text-sm text-emerald-100">
                L'argent que j'ai ({devise})
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={argent}
                  onChange={(e) => setArgent(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white px-4 py-3 text-gray-900"
                />
              </label>

              {argent !== "" && total > 0 && (
                <p className="mt-3 font-semibold">
                  {reste >= 0
                    ? `C'est suffisant. Il vous restera ${format(reste)} ${devise}.`
                    : `Il vous manque ${format(-reste)} ${devise}.`}
                </p>
              )}
            </section>

            <button
              onClick={() => {
                setQuantites({});
                setArgent("");
              }}
              className="mt-3 w-full rounded-xl py-3 text-sm font-semibold text-emerald-800"
            >
              Recommencer
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default Budget;