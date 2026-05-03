require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./config/db");

const startServer = async () => {
  await connectDB(); 

  const app = express();

  app.use(express.json());
  app.use(cors());
  app.use(helmet());
  app.use(morgan("dev"));

  const authRoutes = require("./routes/authRoutes");
  app.use("/api/auth", authRoutes);

  app.get("/", (req, res) => {
    res.send("LMS API running...");
  });

  const PORT = process.env.PORT || 5001;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();