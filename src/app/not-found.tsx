import Link from "next/link";
import "./globals.css";

// 404 hors des routes localisées (rare : le middleware ajoute la langue à toutes les URL).
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body className="bg-ink grid min-h-screen place-items-center p-8 text-center text-white">
        <div>
          <p className="text-brand-red-light text-[13px] font-bold tracking-[3px]">404</p>
          <p className="mt-4 text-2xl font-bold">Page introuvable · Page not found</p>
          <Link href="/fr" className="bg-brand-red mt-8 inline-block px-7 py-4 font-bold">
            Complexe Immofitness Club
          </Link>
        </div>
      </body>
    </html>
  );
}
