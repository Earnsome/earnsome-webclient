import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;

    try {
      const res = await fetch("http://localhost:3000/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
      });

      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="container">
      <img src="/earnLogo.png" alt="company logo"  className="logo"/>
      <img src="/earnLogo.png" alt="company logo"  className="float"/>
      <h1>Earnsome</h1>
      <p>Fractional Real Estate Investing — Coming Soon</p>

      <form onSubmit={handleSubmit}>
        <input name="name" type="text" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Your email" required />
        <button type="submit">Join Waitlist</button>
      </form>

      <p className="message">{message}</p>

      <p className="disclaimer">
        EarnSome is currently under development and does not provide financial services.
      </p>
    </div>
  );
}

export default App;