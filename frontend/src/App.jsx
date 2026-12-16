import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  RotateCcw,
  X,
  Pencil,
  Trash2,
  Building2,
  MapPin,
  Tag,
  Clock,
  AlertCircle,
  SearchX,
  Loader2,
} from "lucide-react";
import Header from "./components/Header.jsx";
import StageCard from "./components/StageCard.jsx";
import StageForm from "./components/StageForm.jsx";
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage,
} from "./services/stageService.js";

function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [selectedStage, setSelectedStage] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingStage, setEditingStage] = useState(null);
  const [saving, setSaving] = useState(false);

  async function loadStages() {
    try {
      const data = await getStages();
      setStages(data);
      setError("");
    } catch (err) {
      setError(err.message || "Impossible de charger les offres");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStages();
  }, []);

  const cities = [...new Set(stages.map((s) => s.ville))].sort();

  const filteredStages = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(search.trim().toLowerCase()) &&
      (cityFilter === "" || s.ville === cityFilter),
  );

  function resetFilters() {
    setSearch("");
    setCityFilter("");
  }

  async function handleViewDetails(id) {
    setDetailsLoading(true);
    setError("");
    try {
      const stage = await getStageById(id);
      setSelectedStage(stage);
    } catch (err) {
      setError(err.message || "Impossible de charger les détails");
    } finally {
      setDetailsLoading(false);
    }
  }

  function openAddForm() {
    setEditingStage(null);
    setShowForm(true);
  }

  function openEditForm(stage) {
    setSelectedStage(null);
    setEditingStage(stage);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingStage(null);
  }

  async function handleSave(values) {
    setSaving(true);
    setError("");
    try {
      if (editingStage) {
        await updateStage(editingStage.id, values);
      } else {
        await createStage(values);
      }
      closeForm();
      await loadStages();
    } catch (err) {
      setError(err.message || "Échec de l'enregistrement");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(stage) {
    if (!window.confirm(`Supprimer l'offre « ${stage.titre} » ?`)) return;
    setError("");
    try {
      await deleteStage(stage.id);
    } catch (err) {
      setError(err.message || "Échec de la suppression");
    }
    setSelectedStage(null);
    await loadStages();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Barre de recherche et filtres */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par titre..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          >
            <option value="">Toutes les villes</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <button
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 rounded-lg bg-slate-200 px-4 py-2.5 text-slate-700 transition hover:bg-slate-300 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            Réinitialiser
          </button>
          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 font-medium text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md active:scale-95"
          >
            <Plus className="h-5 w-5" />
            Ajouter une offre
          </button>
        </div>

        {error && (
          <div className="mt-4 flex animate-fade-in items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="mt-6">
            <p className="flex items-center gap-2 text-slate-600">
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              Chargement des offres...
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-56 animate-pulse rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            <p className="mt-5 text-sm font-medium text-slate-500">
              {filteredStages.length} résultat(s)
            </p>

            {filteredStages.length === 0 ? (
              <div className="mt-6 flex animate-fade-in flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-slate-500">
                <SearchX className="h-10 w-10 text-slate-400" />
                <p>Aucune offre ne correspond à votre recherche.</p>
              </div>
            ) : (
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredStages.map((stage, index) => (
                  <StageCard
                    key={stage.id}
                    stage={stage}
                    index={index}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Fenêtre de détails */}
      {(selectedStage || detailsLoading) && (
        <div
          onClick={() => setSelectedStage(null)}
          className="fixed inset-0 z-10 flex animate-fade-in items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg animate-pop-in rounded-2xl bg-white p-6 shadow-2xl"
          >
            {detailsLoading ? (
              <p className="flex items-center gap-2 text-slate-600">
                <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
                Chargement des détails...
              </p>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedStage.titre}
                  </h2>
                  <button
                    onClick={() => setSelectedStage(null)}
                    aria-label="Fermer"
                    className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-1 flex items-center gap-2 font-medium text-indigo-600">
                  <Building2 className="h-4 w-4" />
                  {selectedStage.entreprise}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    <MapPin className="h-4 w-4" />
                    {selectedStage.ville}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    <Tag className="h-4 w-4" />
                    {selectedStage.domaine}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                    <Clock className="h-4 w-4" />
                    {selectedStage.duree}
                  </span>
                </div>

                <p className="mt-4 leading-relaxed text-slate-700">
                  {selectedStage.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    onClick={() => openEditForm(selectedStage)}
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700 active:scale-95"
                  >
                    <Pencil className="h-4 w-4" />
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(selectedStage)}
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700 active:scale-95"
                  >
                    <Trash2 className="h-4 w-4" />
                    Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Fenêtre du formulaire */}
      {showForm && (
        <div className="fixed inset-0 z-20 flex animate-fade-in items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg animate-pop-in rounded-2xl bg-white p-6 shadow-2xl">
            <StageForm
              stage={editingStage}
              onSubmit={handleSave}
              onCancel={closeForm}
              saving={saving}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;