import { Building2, MapPin, Tag, Clock, ArrowRight } from "lucide-react";

function StageCard({ stage, index = 0, onViewDetails }) {
  return (
    <article
      onClick={() => onViewDetails(stage.id)}
      style={{ animationDelay: `${index * 60}ms` }}
      className="group flex animate-card-in cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900 transition group-hover:text-indigo-700">
          {stage.titre}
        </h2>
        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-indigo-600">
          <Building2 className="h-4 w-4" />
          {stage.entreprise}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-slate-400" />
            {stage.ville}
          </li>
          <li className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-slate-400" />
            {stage.domaine}
          </li>
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-slate-400" />
            {stage.duree}
          </li>
        </ul>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onViewDetails(stage.id);
        }}
        className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 active:scale-95"
      >
        Voir les détails
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
    </article>
  );
}

export default StageCard;