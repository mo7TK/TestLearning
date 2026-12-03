import styles from "./Card.module.css";

interface CardProps {
  name: string;
  email: string;
  message?: string;
}

export default function Card({ name, email, message }: CardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.email}>{email}</p>
      <p>{message}</p>
    </article>
  );
}