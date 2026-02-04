"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 3000);
  };

  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-6 py-10">
      <div className="login-card w-full max-w-xl rounded-3xl p-10 shadow-strong">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">Webelec SaaS</p>
            <h1 className="mt-2 text-3xl font-semibold text-primary">
              Gestion électrique simplifiée
            </h1>
          </div>
        </div>
        <p className="mt-6 text-base text-muted">
          Accédez au dashboard en mode local. Données en mémoire, sans backend, pour
          une démo rapide des flux CRUD.
        </p>
        <div className="mt-8">
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="primary-button"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-3">
                <span className="loader" />
                Connexion en cours...
              </span>
            ) : (
              "Entrer dans l'app"
            )}
          </button>
        </div>
        <div className="mt-6 grid gap-4 text-sm text-muted md:grid-cols-2">
          <div className="rounded-2xl border border-soft bg-surface p-4">
            <p className="font-medium text-primary">Mode jour/nuit</p>
            <p className="mt-1">Palette bleu/vert avec dégradé adaptatif.</p>
          </div>
          <div className="rounded-2xl border border-soft bg-surface p-4">
            <p className="font-medium text-primary">CRUD en mémoire</p>
            <p className="mt-1">Ajouts, éditions et suppressions instantanés.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
