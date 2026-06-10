import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

// 🌍 Load saved language or default to English
const savedLang = localStorage.getItem("lang") || "en";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState(savedLang);

  // 🌍 Translation object
  const t = {
    en: {
      title: "Invest in Real Estate.<br />Without Buying Property.",
      subtitle:
        "Earnsome lets you invest fractionally in real estate opportunities and build passive income with lower capital requirements.",
      join: "Join the Waitlist",
      name: "Full name",
      email: "Email address",
      button: "Get Early Access",
      how: "How It Works",
      step1: "Sign Up",
      step2: "Invest Fractionally",
      step3: "Earn Returns",
      footer:
        "Earnsome is under development. Not yet a regulated financial service.",
      banner: "This platform is under development! Sign Up Now!",
    },

    sv: {
      title: "Investera i fastigheter.<br />Utan att köpa en bostad.",
      subtitle:
        "Earnsome låter dig investera fraktionellt i fastigheter och bygga passiv inkomst med lägre kapital.",
      join: "Gå med i väntelistan",
      name: "Fullständigt namn",
      email: "E-postadress",
      button: "Få tidig åtkomst",
      how: "Så fungerar det",
      step1: "Registrera dig",
      step2: "Investera fraktionellt",
      step3: "Få avkastning",
      footer:
        "Earnsome är under utveckling och är inte en reglerad finansiell tjänst.",
      banner: "Plattformen är under utveckling! Registrera dig nu!",
    },
  };

  // 🌍 Handle language switch
  const switchLang = () => {
    const newLang = lang === "en" ? "sv" : "en";
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  // 📩 Submit waitlist form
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
      {/* 🌟 Floating Background */}
      <div className="floating-bg">
        <img src="/earnLogo.png" className="float float-1" alt="" />
        <img src="/earnLogo.png" className="float float-2" alt="" />
        <img src="/earnLogo.png" className="float float-3" alt="" />
      </div>

      {/* NAV */}
      <motion.nav
        className="nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="brand">
          <img src="/earnLogo.png" alt="Earnsome" />
          <span>Earnsome</span>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="nav-btn">Launching Soon</button>

          {/* 🌍 Language Toggle */}
          <button className="nav-btn" onClick={switchLang}>
            {lang === "en" ? "🇸🇪 Svenska" : "🇬🇧 English"}
          </button>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="hero">
        {/* LEFT */}
        <motion.div
          className="hero-left"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1 dangerouslySetInnerHTML={{ __html: t[lang].title }} />

          <p>{t[lang].subtitle}</p>

          <div className="badge-row">
            <span>📊 Fractional Investing</span>
            <span>🏡 Real Estate Access</span>
            <span>🔒 Secure & Transparent</span>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          className="hero-right"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <motion.div className="card" whileHover={{ scale: 1.02 }}>
            <div className="responsive-image">
              <img
                className="logo-contained"
                src="/earnLogo.png"
                alt="Earnsome"
              />
            </div>

            <h2>{t[lang].join}</h2>

            <form onSubmit={handleSubmit}>
              <input name="name" placeholder={t[lang].name} required />
              <input name="email" placeholder={t[lang].email} required />

              <button type="submit" disabled={loading}>
                {loading ? "Joining..." : t[lang].button}
              </button>
            </form>

            {message && <p className="message">{message}</p>}

            <p className="small">No spam. Only product updates.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <h2>{t[lang].how}</h2>

        <div className="grid">
          <div className="box">
            <h3>{t[lang].step1}</h3>
            <p>Join the waitlist and get early access.</p>
          </div>

          <div className="box">
            <h3>{t[lang].step2}</h3>
            <p>Put small amounts into real estate assets.</p>
          </div>

          <div className="box">
            <h3>{t[lang].step3}</h3>
            <p>Receive passive income from investments.</p>
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section>
        <div className="css-banner">
          <div className="banner-text">
            {t[lang].banner}
            <img src="/earnLogo.png" className="emoji" alt="" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>{t[lang].footer}</p>
      </footer>
    </motion.div>
  );
}

export default App;