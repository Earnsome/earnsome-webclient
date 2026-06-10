import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";
import "./index.css";
import { translations } from "./locales/translations";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const savedLang = localStorage.getItem("lang") || "en";
  const [lang, setLang] = useState(savedLang);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const t = translations[lang];

  const switchLang = () => {
    const newLang = lang === "en" ? "sv" : "en";
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;

    try {
      const res = await fetch(`${API_URL}/api/waitlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* FLOATING BACKGROUND */}
      <div className="floating-bg">
        <img src="/earnLogo.png" className="float float-1" alt="" />
        <img src="/earnLogo.png" className="float float-2" alt="" />
        <img src="/earnLogo.png" className="float float-3" alt="" />
      </div>

      {/* NAV */}
      <motion.nav className="nav">
        <div className="brand">
          <img src="/earnLogo.png" alt="Earnsome" />
          <span>Earnsome</span>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="nav-btn">{t.launch}</button>

          <button className="nav-btn" onClick={switchLang}>
            {lang === "en" ? "🇸🇪 Svenska" : "🇬🇧 English"}
          </button>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="hero">
        <motion.div className="hero-left">
          <h1 dangerouslySetInnerHTML={{ __html: t.title }} />
          <p>{t.subtitle}</p>

          <div className="badge-row">
            <span>📊 Fractional Investing</span>
            <span>🏡 Real Estate Access</span>
            <span>🔒 Secure & Transparent</span>
          </div>
        </motion.div>

        <motion.div className="hero-right">
          <div className="card">
            <img src="/earnLogo.png" className=" responsive-image" alt="" />

            <h2>{t.join}</h2>

            <form onSubmit={handleSubmit}>
              <input name="name" placeholder={t.name} required />
              <input name="email" placeholder={t.email} required />

              <button type="submit" disabled={loading}>
                {loading ? t.buttonLoading : t.buttonIdle}
              </button>
            </form>

            {message && <p className="message">{message}</p>}

            <p className="small">{t.noSpam}</p>
          </div>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <h2>{t.how}</h2>

        <div className="grid">
          <div className="box">
            <h3>{t.step1Title}</h3>
            <p>{t.step1Text}</p>
          </div>

          <div className="box">
            <h3>{t.step2Title}</h3>
            <p>{t.step2Text}</p>
          </div>

          <div className="box">
            <h3>{t.step3Title}</h3>
            <p>{t.step3Text}</p>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section>
        <div className="css-banner">
          <div className="banner-text">
            {t.banner}
            <img src="/earnLogo.png" className="emoji" alt="" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </motion.div>
  );
}

export default App;