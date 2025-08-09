import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import styles from "./login.module.css";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    password: "",
    remember: false,
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("rememberedCredentials"));
      if (saved?.name && saved?.password) {
        setFormData({ name: saved.name, password: saved.password, remember: true });
      }
    } catch (e) {

    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!formData.name.trim() || !formData.password.trim()) {
      toast.error("Iltimos barcha maydonlarni to'ldiring");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://68961934039a1a2b28917ad2.mockapi.io/users");
      const users = await res.json();

      const user = users.find(
        (u) =>
          u.name.toLowerCase() === formData.name.toLowerCase() &&
          u.password === formData.password
      );

      if (user) {
        if (formData.remember) {
          localStorage.setItem(
            "rememberedCredentials",
            JSON.stringify({ name: formData.name, password: formData.password })
          );
        } else {
          localStorage.removeItem("rememberedCredentials");
        }

        localStorage.setItem("user", JSON.stringify(user));
        toast.success(`Xush kelibsiz, ${user.name}!`);
        setTimeout(() => navigate("/"), 900);
      } else {
        toast.error("Ism yoki parol noto'g'ri");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server bilan bog'lanishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.bg}>
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.visual}>

            <img src="/c.png" alt="hero" className={styles.hero} />
            <div className={styles.visualMask}>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} aria-label="login form">
            <h1 className={styles.title}>Sign in</h1>
            <p className={styles.desc}>Use your name and password to access the account</p>

            <label className={styles.inputWrap} aria-label="name">
              <span className={styles.icon}><FiUser /></span>
              <input
                className={styles.input}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                aria-required="true"
              />
            </label>

            <label className={styles.inputWrap} aria-label="password">
              <span className={styles.icon}><FiLock /></span>
              <input
                className={styles.input}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                type={showPass ? "text" : "password"}
                aria-required="true"
              />
              <button
                type="button"
                className={styles.eyeBtn}
                aria-label={showPass ? "Hide password" : "Show password"}
                onClick={() => setShowPass((s) => !s)}
              >
                {showPass ? <FiEyeOff /> : <FiEye />}
              </button>
            </label>

            <div className={styles.actions}>
              <label className={styles.remember}>
                <input
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  type="checkbox"
                />
                Remember me
              </label>

              <button
                type="button"
                className={styles.forgot}
                onClick={() => toast.info("Password reset link sent to your email (mock)")}
              >
                Forgot?
              </button>
            </div>

            <button
              className={styles.submit}
              type="submit"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className={styles.divider}>or</div>

            <div className={styles.socials}>
              <button
                type="button"
                className={styles.socialBtn}
                onClick={() => toast.info("Social sign-in (mock)")}
              >
                Continue with Google
              </button>
            </div>

            <p className={styles.signup}>
              Don’t have an account? <a href="/auth/register">Create account</a>
            </p>
          </form>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={2200}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          toastClassName={styles.toast}
          bodyClassName={styles.toastBody}
          theme="dark"
        />
      </div>
    </div>
  );
}
