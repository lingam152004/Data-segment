import React, { useState } from "react";
import "./App.css";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function SegmentPopup({ onClose }) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchema, setSelectedSchema] = useState("");
  const [addedSchemas, setAddedSchemas] = useState([]);

  const handleAddSchema = () => {
    if (selectedSchema && !addedSchemas.includes(selectedSchema)) {
      setAddedSchemas([...addedSchemas, selectedSchema]);
      setSelectedSchema("");
    }
  };

  const handleDropdownChange = (index, value) => {
    const newAdded = [...addedSchemas];
    newAdded[index] = value;
    setAddedSchemas(newAdded);
  };

  const handleSave = async () => {
    if (!segmentName || addedSchemas.length === 0) {
      alert("Please enter a segment name and select at least one schema.");
      return;
    }

    const data = { segmentName, schemas: addedSchemas };

    try {
      const response = await fetch("http://localhost:4000/send-segment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("Webhook sent:", result);
      alert("Segment data sent successfully!");
      onClose();
    } catch (error) {
      console.error("Error sending to webhook:", error);
      alert("Failed to send segment data.");
    }
  };

  const getAvailableOptions = (currentValue = "") =>
    schemaOptions.filter(
      (opt) => !addedSchemas.includes(opt.value) || opt.value === currentValue
    );

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h2>Save Segment</h2>

        <input
          type="text"
          placeholder="Segment Name"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
        />

        <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
          <select value={selectedSchema} onChange={(e) => setSelectedSchema(e.target.value)}>
            <option value="">Add schema to segment</option>
            {getAvailableOptions().map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button className="add-schema-btn" onClick={handleAddSchema}>
            + Add new schema
          </button>
        </div>

        {addedSchemas.map((value, index) => (
          <select
            key={index}
            value={value}
            onChange={(e) => handleDropdownChange(index, e.target.value)}
            style={{ marginBottom: "10px" }}
          >
            {getAvailableOptions(value).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}

        <div style={{ marginTop: "20px" }}>
          <button className="action-btn" onClick={handleSave}>
            Save Segment
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default SegmentPopup;
