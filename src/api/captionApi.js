const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function processTasks(tasks) {
  const response = await fetch(`${API_URL}/process`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tasks),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`Request failed (${response.status}): ${text || response.statusText}`);
  }

  return response.json();
}