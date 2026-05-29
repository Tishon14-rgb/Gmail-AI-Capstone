const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const emailRoutes = require("./routes/emailRoutes");
const draftRoutes = require("./routes/draftRoutes");
const replyRoutes = require("./routes/replyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/emails", emailRoutes);
app.use("/api/drafts", draftRoutes);
app.use("/api/replies", replyRoutes);

app.get("/health", (req, res) => {
  res.json({
    status: "UP"
  });
});

module.exports = app;