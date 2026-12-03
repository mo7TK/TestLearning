import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCards } from "../api/cardsApi";
import type { Card as CardType } from "../api/cardsApi";
import Card from "../components/Cards";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCards()
      .then(setCards)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1>My Cards</h1>
      <Link to="/new" className={styles.link}>
        Add a new card
      </Link>

      {loading && <p>Loading...</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !error && cards.length === 0 && <p>No cards yet.</p>}

      <div className={styles.grid}>
        {cards.map((c) => (
          <Card key={c._id} name={c.name} email={c.email} message={c.message} />
        ))}
      </div>
    </>
  );
}
