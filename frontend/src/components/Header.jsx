import { Briefcase } from "lucide-react";

function Header() {
  return (
      <header className="bg-gradient-to-r from-blue-800 via-blue-700 to-sky-500 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-6">
        <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
          <Briefcase className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            SmartStage
          </h1>
          <p className="text-sm text-indigo-100 sm:text-base">
            Consultez et gérez les offres de stage en toute simplicité
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;