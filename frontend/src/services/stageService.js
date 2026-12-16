const API_URL = "http://localhost:3000";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Serveur indisponible. Vérifiez que le backend est démarré.");
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Stage introuvable");
    }
    throw new Error(`Erreur serveur (${response.status})`);
  }

  return response.json();
}

export function getStages() {
  return request("/stages");
}

export function getStageById(id) {
  return request(`/stages/${id}`);
}

export function createStage(stage) {
  return request("/stages", { method: "POST", body: JSON.stringify(stage) });
}

export function updateStage(id, stage) {
  return request(`/stages/${id}`, {
    method: "PATCH",
    body: JSON.stringify(stage),
  });
}

export function deleteStage(id) {
  return request(`/stages/${id}`, { method: "DELETE" });
}