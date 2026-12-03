import { Link } from "react-router-dom";
import CardForm from "../components/CardForm";
import styles from "./NewCardPage.module.css";

export default function NewCardPage() {
  return (
    <>
      <Link to="/" className={styles.back}>
        ← Back to cards
      </Link>
      <h1>New card</h1>
      <CardForm />
    </>
  );
}