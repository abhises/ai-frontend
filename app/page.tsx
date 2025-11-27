"use client";

import { useEffect, useState, FormEvent } from "react";
import { fetchQuotes, generateQuote, deleteQuote, Quote } from "../utils/api";

export default function Home() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [topic, setTopic] = useState<string>("");
  const [tone, setTone] = useState<string>("motivational");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    loadQuotes();
  }, []);

  const loadQuotes = async () => {
    try {
      const data = await fetchQuotes();
      setQuotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!topic) return;

    setLoading(true);
    try {
      const newQuote = await generateQuote(topic, tone);
      setQuotes([newQuote, ...quotes]);
      setTopic("");
    } catch (err) {
      console.error(err);
      alert("Failed to generate quote");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteQuote(id);
      setQuotes(quotes.filter((q) => q.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete quote");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">AI Quote Generator</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter topic"
          className="border p-2 flex-grow"
        />
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="border p-2 cursor-pointer"
        >
          <option value="motivational">Motivational</option>
          <option value="inspirational">Inspirational</option>
          <option value="funny">Funny</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 cursor-pointer"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-2">Quotes</h2>
      <ul>
        {quotes.map((q) => (
          <li key={q.id} className="mb-4 p-4 border rounded relative">
            <p><strong>Topic:</strong> {q.topic}</p>
            <p><strong>Tone:</strong> {q.tone}</p>
            <p><strong>Quote:</strong> {q.quote}</p>
            <p className="text-sm text-gray-500">
              Created at: {new Date(q.created_at).toLocaleString()}
            </p>
            <button
              onClick={() => handleDelete(q.id)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
