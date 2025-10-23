const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-segment", async (req, res) => {
  try {
    // Use native fetch in Node 22+
    const response = await fetch(
      "https://webhook.site/8e71477c-e91e-417b-9e98-d6217aaf3f33",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const text = await response.text();
    res.send({ success: true, webhookResponse: text });
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, error: err.message });
  }
});

app.listen(4000, () => console.log("Proxy server running on http://localhost:4000"));
