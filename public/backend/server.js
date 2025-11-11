// FILE: server.js
import express from "express";
import cors from "cors";
import sql from "mssql";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// ✅ Permitir solicitudes desde tu frontend (React)
app.use(cors({
  origin: "http://localhost:5173", // Cambia si usas otro puerto o dominio
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json());

// ✅ Configuración de conexión a SQL Server
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

// ✅ Ruta principal para guardar datos de jugadores
app.post("/api/players", async (req, res) => {
  const { player, email, weapon, mode, rank, country, clan, captchaToken } = req.body;

  try {
    // 1️⃣ Verificación de reCAPTCHA usando tu clave secreta
    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_API_KEY}&response=${captchaToken}`;
    const response = await fetch(verifyUrl, { method: "POST" });
    const data = await response.json();

    if (!data.success) {
      return res.status(403).json({ message: "❌ Verificación de reCAPTCHA fallida. Intenta de nuevo." });
    }

    // 2️⃣ Conexión a la base de datos
    const pool = await sql.connect(dbConfig);

    // 3️⃣ Inserción del registro
    await pool.request()
      .input("player", sql.VarChar, player)
      .input("email", sql.VarChar, email)
      .input("weapon", sql.VarChar, weapon)
      .input("mode", sql.VarChar, mode)
      .input("rank", sql.VarChar, rank)
      .input("country", sql.VarChar, country)
      .input("clan", sql.VarChar, clan)
      .query(`
        INSERT INTO players (player, email, weapon, mode, rank, country, clan)
        VALUES (@player, @email, @weapon, @mode, @rank, @country, @clan)
      `);

    res.json({ message: "✅ Registro exitoso. Jugador guardado correctamente." });

  } catch (err) {
    console.error("❌ Error en el servidor:", err);
    res.status(500).json({ error: "Ocurrió un error al procesar tu solicitud." });
  }
});

// ✅ Arranque del servidor
app.listen(process.env.PORT || 4000, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${process.env.PORT || 4000}`);
});
