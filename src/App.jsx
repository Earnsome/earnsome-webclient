import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);


  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;

    try {
      const res = await fetch("http://localhost:3000/api/waitlist", {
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
      {/* Floating Logos */}
      <div className="floating-bg">
        <img src="/earnLogo.png" className="float float-1" alt="bg logo" />
        <img src="/earnLogo.png" className="float float-2" alt="bg logo" />
        <img src="/earnLogo.png" className="float float-3" alt="bg logo" />
      </div>
      
      {/* NAV */}
      <motion.nav
        className="nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="brand">
          <img src="/earnLogo.png" alt="Earnsome" />
          <span>Earnsome</span>
        </div>

        <button className="nav-btn">Launching Soon</button>
      </motion.nav>

      {/* HERO */}
      <section className="hero">
        {/* LEFT */}
        <motion.div
          className="hero-left"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            Invest in Real Estate.<br />
            Without Buying Property.
          </h1>

          <p>
            Earnsome lets you invest fractionally in real estate opportunities
            and build passive income with lower capital requirements.
          </p>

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
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="card"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="responsive-image">
              <img className="logo-contained" src="/earnLogo.png" alt="Earnsome logo" />
            </div>
            <h2>Join the Waitlist</h2>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                type="text"
                placeholder="Full name"
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Joining..." : "Get Early Access"}
              </button>
            </form>

            {message && <p className="message">{message}</p>}

            <p className="small">No spam. Only product updates.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section ">
        <h2>How It Works</h2>

        <motion.div
          className="grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          <motion.div
            className="box"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3>1. Sign Up</h3>
            <p>Join the waitlist and get early access.</p>
          </motion.div>

          <motion.div
            className="box"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3>2. Invest Fractionally</h3>
            <p>Put small amounts into real estate assets.</p>
          </motion.div>

          <motion.div
            className="box"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3>3. Earn Returns</h3>
            <p>Receive passive income from investments.</p>
          </motion.div>
        </motion.div>
      </section>

      <section>
        {/* LOGO INSIDE CARD */}
        <div className="css-banner">
          <div className="banner-text">This platform is under development! <img src="/earnLogo.png" className="emoji" /> Sign Up Now ! </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Earnsome is under development. Not yet a regulated financial service.
        </p>
      </footer>
    </motion.div>
  );
}

export default App;