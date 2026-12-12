
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";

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

        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
          <h2 className="text-3xl font-bold">
            Parc de Tsimbazaza
          </h2>

          <p className="mt-2 text-gray-500">
            Explorez la maquette 3D, ses zones et ses points d’intérêt.
          </p>
          </div>
          <a
            href="/park.html"
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-xl border border-emerald-700 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 sm:flex"
          >
            Ouvrir en plein écran <ExternalLink size={16} />
          </a>
        </div>

        <iframe
          title="Maquette 3D interactive du parc de Tsimbazaza"
          src="/park.html"
          className="h-[calc(100vh-245px)] min-h-[480px] w-full rounded-3xl border border-emerald-900/10 bg-[#dce7db] shadow-xl"
          allowFullScreen
        />

      </section>
    </main>
  );
}

export default InteractiveMap;
