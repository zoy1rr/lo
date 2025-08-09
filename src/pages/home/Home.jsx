// src/pages/home/Home.jsx
import { useEffect } from "react";
import styles from "./home.module.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user, navigate]);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/auth/login");
  };

  if (!user) return null;

  return (
    <div className={styles.homeContainer}>
      <div className={styles.card}>
        <h1 className={styles.greeting}>Assalomu alaykum, <span>{user.name}</span>!</h1>
        <p className={styles.message}>
          Sizning akkauntingizga xush kelibsiz. Bizning zamonaviy platformamizdan rohatlaning!
        </p>
        <button className={styles.logoutBtn} onClick={logout}>
          Chiqish
        </button>
      </div>
    </div>
  );
}

export default Home;
