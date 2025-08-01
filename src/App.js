import "./App.css";

import React, { useState } from "react";

import Form from "./Form.js";
import Header from "./Header.js";
import Preview from "./Preview.js";

// TODO: Connect form to preview
function App() {
  const [feedback, setFeedback] = useState("");
  const [partySize, setPartySize] = useState(2);
  const [sentiment, setSentiment] = useState("🧐");

  const feedbackPlaceholder =
    "Let us know what we did well or could improve...";

  const handleTextInput = (e) => {
    setFeedback(e.target.value);
  };

  const handlePartySizeInput = (e) => {
    setPartySize(e.target.value);
  };

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <section className="app-left">
          <Form
            feedbackPlaceholder={feedbackPlaceholder}
            setFeedback={handleTextInput}
            setPartySize={handlePartySizeInput}
            sentiment={sentiment}
            setSentiment={setSentiment}
          />
        </section>
        <section className="app-right">
          <Preview
            feedback={feedback || feedbackPlaceholder}
            partySize={partySize}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
