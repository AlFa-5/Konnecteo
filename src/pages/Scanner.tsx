
import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, ScanLine } from "lucide-react";

function Scanner() {
  const navigate = useNavigate();

  const handledRef = useRef(false);

  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    const scanner = new Html5Qrcode("konnecteo-reader");

    let active = true;

    async function startScanner() {
      try {
        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1,
          },
          (decodedText) => {
            if (handledRef.current || !active) return;

            let url: URL;

            try {
              url = new URL(decodedText);
            } catch {
              setError("Le QR Code ne contient pas une adresse valide.");
              return;
            }

            if (
              url.protocol !== "https:" &&
              url.protocol !== "http:"
            ) {
              setError("Ce type de lien n'est pas autorisé.");
              return;
            }

            // Pour cette première version,
            // seuls les liens du même domaine sont acceptés.
            if (url.origin !== window.location.origin) {
              setError("Ce QR Code ne correspond pas à ce site.");
              return;
            }

            if (!["/", "/carte", "/visite", "/scanner"].includes(url.pathname)) {
              setError("Cette page n'existe pas dans le guide.");
              return;
            }

            handledRef.current = true;

            scanner.stop().then(() => {
              if (active) {
                navigate(url.pathname + url.search + url.hash);
              }
            });
          },
          () => {}
        );

        if (!active) {
          if (scanner.isScanning) await scanner.stop();
          return;
        }
        setScanning(true);

      } catch {
        if (active) {
          setError(
            "Impossible d'accéder à la caméra. Vérifiez les autorisations."
          );
        }
      }
    }

    startScanner();

    return () => {
      active = false;

      if (scanner.isScanning) {
        scanner.stop().catch(() => {});
      }
    };
  }, [navigate]);

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-8">

      <button
        onClick={() => navigate("/")}
        className="mb-8 flex items-center gap-2 text-gray-600"
      >
        <ArrowLeft size={20} />
        Retour
      </button>

      <div className="mx-auto max-w-md">

        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
            <ScanLine size={32} className="text-emerald-700" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Scanner QR Code
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Placez le QR Code dans le cadre pour accéder
            aux informations touristiques.
          </p>

        </div>

        <div className="overflow-hidden rounded-3xl bg-gray-950 p-3 shadow-xl">

          <div
            id="konnecteo-reader"
            className="min-h-[300px] overflow-hidden rounded-2xl"
          />

          {!scanning && !error && (
            <div className="flex items-center justify-center gap-2 py-4 text-sm text-white">
              <Camera size={18} />
              Initialisation de la caméra...
            </div>
          )}

        </div>

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-gray-400">
          Konnecteo · Votre guide touristique numérique
        </p>

      </div>

    </main>
  );
}

export default Scanner;
