import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

// ----------------------------
// Define Quote type
// ----------------------------
export type Quote = {
  id: number;
  topic: string;
  tone: string;
  quote: string;
  created_at: string;
};

// ----------------------------
// Fetch all quotes
// ----------------------------
export const fetchQuotes = async (): Promise<Quote[]> => {
  const res = await axios.get<Quote[]>(`${API_BASE}/list/`);
  return res.data;
};

// ----------------------------
// Generate a new quote
// ----------------------------
export const generateQuote = async (
  topic: string,
  tone: string
): Promise<Quote> => {
  const res = await axios.post<Quote>(`${API_BASE}/generate/`, { topic, tone });
  return res.data;
};

// ----------------------------
// Delete a quote by ID
// ----------------------------
export const deleteQuote = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/delete/${id}/`);
};
