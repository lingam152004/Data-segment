import React, { useState } from "react";
import SegmentPopup from "./SegmentPopup";
import "./App.css";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="app-container">
      <h1>Segment App (Send to Webhook)</h1>
      <button onClick={() => setShowPopup(true)}>Save Segment</button>

      {showPopup && <SegmentPopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}

export default App;
