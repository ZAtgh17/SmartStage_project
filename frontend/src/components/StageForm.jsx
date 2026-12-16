import { useState } from "react";

const EMPTY = {
  titre: "",
  entreprise: "",
  ville: "",
  domaine: "",
  duree: "",
  description: "",
};

const FIELDS = [
  { name: "titre", label: "Titre" },
  { name: "entreprise", label: "Entreprise" },
  { name: "ville", label: "Ville" },
  { name: "domaine", label: "Domaine" },
  { name: "duree", label: "Durée (ex : 3 mois)" },
];

function StageForm({ stage, onSubmit, onCancel, saving }) {
  const [values, setValues] = useState(
    stage
      ? {
          titre: stage.titre,
          entreprise: stage.entreprise,
          ville: stage.ville,
          domaine: stage.domaine,
          duree: stage.duree,
          description: stage.description,
        }
      : EMPTY,
  );

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, v.trim()]),
    );
    onSubmit(cleaned);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h2 className="text-xl font-bold text-gray-900">
        {stage ? "Modifier l'offre" : "Ajouter une offre"}
      </h2>

      {FIELDS.map((f) => (
        <label key={f.name} className="block text-sm text-gray-700">
          {f.label}
          <input
            name={f.name}
            value={values[f.name]}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          />
        </label>
      ))}

      <label className="block text-sm text-gray-700">
        Description
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          required
          rows={4}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />
      </label>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? "Enregistrement..." : "Enregistrer"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded bg-gray-200 px-4 py-2 text-gray-800 hover:bg-gray-300"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

export default StageForm;