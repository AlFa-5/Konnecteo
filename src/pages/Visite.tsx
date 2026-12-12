
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Compass,
  Headphones,
  ArrowRight,
  Map
} from "lucide-react";
import heroImage from "../assets/hero.png";

function Visite() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-gray-900">

      <header className="flex items-center justify-between px-6 py-5">
        <h1 className="text-2xl font-bold text-emerald-700">
          Konnecteo
        </h1>

        <span className="text-sm text-gray-500">
          Guide touristique
        </span>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">

        <p className="mb-3 font-medium text-emerald-700">
          VOTRE AVENTURE COMMENCE
        </p>

        <h2 className="mb-4 text-4xl font-bold">
          Explorez, découvrez et apprenez.
        </h2>

        <p className="mb-8 max-w-2xl leading-7 text-gray-600">
          Découvrez les lieux remarquables de ce site
          touristique grâce à votre guide numérique.
          Suivez votre parcours et écoutez les histoires
          qui font la richesse de cet endroit.
        </p>

        <div className="overflow-hidden rounded-3xl">
          <img
            src={heroImage}
            alt="Paysage touristique"
            className="h-72 w-full object-cover"
          />
        </div>

        <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <MapPin className="mb-3 text-emerald-700" />
            <h3 className="font-semibold">Points d'intérêt</h3>
            <p className="mt-1 text-sm text-gray-500">
              Découvrez les lieux remarquables.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Headphones className="mb-3 text-emerald-700" />
            <h3 className="font-semibold">Guide audio</h3>
            <p className="mt-1 text-sm text-gray-500">
              Écoutez les histoires du site.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Compass className="mb-3 text-emerald-700" />
            <h3 className="font-semibold">Orientation</h3>
            <p className="mt-1 text-sm text-gray-500">
              Retrouvez votre position.
            </p>
          </div>

        </div>

        <button
          onClick={() => navigate("/carte")}
          className="flex items-center gap-3 rounded-xl bg-emerald-700 px-7 py-4 font-semibold text-white transition hover:bg-emerald-800"
        >
          <Map size={20} />
          Commencer l'exploration
          <ArrowRight size={20} />
        </button>

        <button
          onClick={() => navigate("/scanner")}
          className="mt-3 rounded-xl border border-emerald-700/30 bg-white px-7 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
        >
          Scanner un QR code
        </button>

      </section>
    </main>
  );
}

export default Visite;
