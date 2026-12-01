import type { Training } from "./types";

export function getTrainings() {
  return fetch(import.meta.env.VITE_API_URL + "gettrainings").then(
    (response) => {
      if (!response.ok) {
        throw new Error("Error when fetching trainings");
      }
      return response.json();
    }
  );
}

export function addTraining(training: Training) {
  return fetch(import.meta.env.VITE_API_URL + "trainings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(training)
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Error when creating training");
    }
    return response.json();
  });
}

export function deleteTraining(id: number) {
  return fetch(import.meta.env.VITE_API_URL + "trainings/" + id, {
    method: "DELETE"
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Error when deleting training");
    }
    return response.json();
  });
}
