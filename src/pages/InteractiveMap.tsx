
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Compass } from "lucide-react";

function InteractiveMap() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#F8F7F2]">

      <header className="flex items-center justify-between border-b bg-white px-6 py-5">
        <h1 className="text-xl font-bold text-emerald-700">
          Konnecteo
        </h1>

        <span className="text-sm text-gray-500">
          Votre guide touristique
        </span>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-8">

        <button
          onClick={() => navigate("/visite")}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-emerald-700"
        >
          <ArrowLeft size={18} />
          Retour à la présentation
        </button>

        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            Carte touristique
          </h2>

          <p className="mt-2 text-gray-500">
            Explorez les différents points d'intérêt du site.
          </p>
        </div>

        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-emerald-300 bg-emerald-50 p-8 text-center">

          <MapPin size={48} className="mb-4 text-emerald-700" />

          <h3 className="text-xl font-semibold">
            Votre carte interactive arrivera ici
          </h3>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
            Nous allons intégrer Leaflet pour afficher la carte,
            les différents lieux touristiques et votre position.
          </p>

          <Compass size={28} className="mt-5 text-emerald-700" />

        </div>

      </section>
    </main>
  );
}

export default InteractiveMap;
