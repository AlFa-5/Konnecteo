
import { MapPin, Map, Clock, Compass, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/image.webp";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#F8F7F2]">

      {/* Hero */}
      <section className="relative h-[65vh] min-h-[450px] overflow-hidden bg-[#17251e]">

        {/* Image */}
        <img
          src={heroImage}
          alt="Site touristique de Tsimbazaza"
          className="absolute inset-0 h-full w-full object-contain object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

        {/* Logo */}
        <div className="relative z-10 flex items-center justify-between p-6">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            Konnecteo<span className="text-emerald-400">.</span>
          </h1>

          <span className="rounded-full bg-white/20 px-4 py-2 text-sm text-white backdrop-blur-md">
            Guide touristique
          </span>
        </div>

        {/* Presentation */}
        <div className="absolute bottom-0 z-10 w-full p-6 pb-10 text-white">

          <span className="mb-4 inline-block rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Bienvenue
          </span>

          <h2 className="mb-3 text-4xl font-bold leading-tight">
            Découvrez un lieu exceptionnel
          </h2>

          <div className="mb-4 flex items-center gap-2 text-sm text-white/80">
            <MapPin size={17} />
            <span>Madagascar</span>
          </div>

          <p className="max-w-lg text-sm leading-6 text-white/80">
            Explorez ce lieu à votre rythme, découvrez son histoire,
            ses richesses et ses secrets grâce à votre guide numérique.
          </p>

        </div>
      </section>

      {/* Informations */}
      <section className="mx-auto max-w-2xl px-5 py-7">

        <div className="mb-7 grid grid-cols-2 gap-3">

          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <Compass className="mb-3 text-emerald-600" size={24} />
            <p className="text-2xl font-bold text-gray-800">08</p>
            <p className="text-sm text-gray-500">Points à découvrir</p>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <Clock className="mb-3 text-emerald-600" size={24} />
            <p className="text-2xl font-bold text-gray-800">45 min</p>
            <p className="text-sm text-gray-500">Durée estimée</p>
          </div>

        </div>

        {/* Map access */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3">
              <Map className="text-emerald-600" size={25} />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">
                Votre parcours
              </h3>
              <p className="text-sm text-gray-500">
                Découvrez les différents points du site.
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/carte")}
            className="w-full rounded-xl border border-emerald-600 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            Consulter la carte
          </button>

        </div>

        {/* Start */}
        <button
          onClick={() => navigate("/carte")}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-700 py-4 font-bold text-white shadow-lg transition hover:bg-emerald-800"
        >
          Commencer la visite
          <ArrowRight size={20} />
        </button>

        <button
          onClick={() => navigate("/scanner")}
          className="mt-3 w-full rounded-2xl border border-emerald-700/30 bg-white py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
        >
          Scanner un QR code
        </button>

        <p className="mt-5 text-center text-xs text-gray-400">
          Votre guide touristique numérique · Konnecteo
        </p>
        {/*ambinintsoa*/}

        <button
          onClick={() => navigate("/budget")}
          className="mt-3 w-full rounded-2xl border border-emerald-700/30 bg-white py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
        >
          Calculer mon budget
        </button>


      </section>

    </main>
  );
}

export default Home;
