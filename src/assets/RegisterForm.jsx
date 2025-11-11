import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      alert("Por favor, verifica que no eres un robot.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        username,
        email,
        password,
        captchaToken,
      });

      alert(response.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Error al registrar usuario.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Registro de usuario</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />

        <ReCAPTCHA
          sitekey="6LfJywYsAAAAAAbs3aI0VdG1lw2LipE4Dz12pAzs" // 🔹 pon tu clave del sitio
          onChange={(token) => setCaptchaToken(token)}
        />
        <br />

        <button type="submit">Registrarme</button>
      </form>
    </div>
  );
}
