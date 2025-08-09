// src/pages/auth/register/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FaUser, FaEnvelope, FaLock, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import styles from "./register.module.css";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Token va chat ID to'g'ridan-to'g'ri shu yerda yoziladi (faqat test uchun!)
  const BOT_TOKEN = "8237040476:AAHXLol6nZ9H6noIZpO8fRrR7aA9fSSqH_Q";
  const CHAT_ID = "7875234877";

  async function sendTelegramMessage(text) {
    if (!BOT_TOKEN || !CHAT_ID) {
      console.error("Telegram token yoki chat ID topilmadi!");
      return;
    }

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: "HTML",
        }),
      });
    } catch (error) {
      console.error("Telegramga xabar yuborishda xatolik:", error);
    }
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (Object.values(formData).some((v) => !v.trim())) {
      toast.error("Barcha maydonlarni to‘ldiring!");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Email noto‘g‘ri formatda!");
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("Parol kamida 6 belgidan iborat bo‘lishi kerak!");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Parollar bir xil emas!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch("https://68961934039a1a2b28917ad2.mockapi.io/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Ro‘yxatdan o‘tish muvaffaqiyatli!");

        const message = `<b>Yangi foydalanuvchi ro'yxatdan o'tdi!</b>\n
<b>Ism:</b> ${formData.name}\n
<b>Email:</b> ${formData.email}\n
<b>Telefon:</b> ${formData.phone}\n
<b>Manzil:</b> ${formData.address}`;
        await sendTelegramMessage(message);

        setTimeout(() => navigate("/auth/login"), 2000);
      } else {
        toast.error("Serverda xatolik yuz berdi!");
      }
    } catch {
      toast.error("Server bilan aloqa yo‘q!");
    }
  };

  return (
    <div className={styles.registerContainer}>
      <div className={styles.formBox}>
        <h2 className={styles.title}>Create Account</h2>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label className={styles.inputGroup}>
            <FaUser className={styles.icon} />
            <input
              className={styles.input}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </label>

          <label className={styles.inputGroup}>
            <FaEnvelope className={styles.icon} />
            <input
              className={styles.input}
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </label>

          <label className={styles.inputGroup}>
            <FaMapMarkerAlt className={styles.icon} />
            <input
              className={styles.input}
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              autoComplete="street-address"
              required
            />
          </label>

          <label className={styles.inputGroup}>
            <FaPhone className={styles.icon} />
            <input
              className={styles.input}
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />
          </label>

          <label className={styles.inputGroup}>
            <FaLock className={styles.icon} />
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </label>

          <label className={styles.inputGroup}>
            <FaLock className={styles.icon} />
            <input
              className={styles.input}
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </label>

          <button type="submit" className={styles.submitBtn}>
            Register
          </button>
        </form>

        <p className={styles.redirect}>
          Already have an account? <a href="/auth/login" className={styles.link}>Login</a>
        </p>
      </div>

      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </div>
  );
}
