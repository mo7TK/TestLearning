const API_URL = "http://localhost:5000/api/cards";

export interface Card {
  _id: string;
  name: string;
  email: string;
  message?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewCard {
  name: string;
  email: string;
  message?: string;
}

export async function fetchCards(): Promise<Card[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to load cards");
  return res.json();
}

export async function addCard(data: NewCard): Promise<Card> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to save card");
  return res.json();
}