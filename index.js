import { configDotenv } from "dotenv";
configDotenv({ quiet: true });

import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import router from "./routes/routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

/* ---------------- VIEW ENGINE ---------------- */
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/* ---------------- STATIC FILES ---------------- */
app.use(express.static(path.join(__dirname, "public")));

/* ---------------- BODY PARSER ---------------- */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* ---------------- ROUTES ---------------- */
app.use("/", router);

/* ---------------- SERVER ---------------- */
const envPort = Number(process.env.PORT);
const nginxPort = Number(process.env.NGINX_PORT);
const PORT = envPort && envPort !== nginxPort ? envPort : 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

export default app;
