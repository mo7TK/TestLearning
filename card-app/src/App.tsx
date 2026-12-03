import { Routes, Route } from "react-router-dom";
import styles from "./App.module.css";
import HomePage from "./pages/HomePage";
import NewCardPage from "./pages/NewCardPage";

export default function App() {
  return (
    <main className={styles.container}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new" element={<NewCardPage />} />
      </Routes>
    </main>
  );
}