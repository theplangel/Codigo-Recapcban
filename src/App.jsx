import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [player, setPlayer] = useState("");
  const [email, setEmail] = useState("");
  const [weapon, setWeapon] = useState("");
  const [mode, setMode] = useState("");
  const [rank, setRank] = useState("");
  const [country, setCountry] = useState("");
  const [clan, setClan] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");

  const SITE_KEY = "6LfJywYsAAAAAAbs3aI0VdG1lw2LipE4Dz12pAzs";

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${SITE_KEY}`;
    script.async = true;
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  const executeCaptcha = async (actionName = "submit") => {
    return new Promise((resolve) => {
      if (!window.grecaptcha?.enterprise) {
        alert("El reCAPTCHA aún no está listo. Espera unos segundos y reintenta.");
        resolve(null);
        return;
      }

      window.grecaptcha.enterprise.ready(async () => {
        try {
          const token = await window.grecaptcha.enterprise.execute(SITE_KEY, { action: actionName });
          setCaptchaToken(token);
          resolve(token);
        } catch (err) {
          console.error("Error ejecutando reCAPTCHA:", err);
          resolve(null);
        }
      });
    });
  };

  const validateForm = () => {
    const nameRegex = /^[a-zA-Z0-9\sáéíóúÁÉÍÓÚñÑ_-]{3,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const rankRegex = /^[a-zA-Z0-9\s#\-_.]{1,20}$/;

    if (!player.trim()) return "El nombre del jugador es obligatorio.";
    if (!nameRegex.test(player)) return "El nombre del jugador no debe contener símbolos extraños y debe tener entre 3 y 30 caracteres.";

    if (!email.trim()) return "El correo electrónico es obligatorio.";
    if (!emailRegex.test(email)) return "El correo electrónico no es válido.";

    if (!weapon.trim()) return "Debes seleccionar un arma.";

    if (!mode.trim()) return "Debes seleccionar un modo de juego.";

    if (!rank.trim()) return "El rango o nivel es obligatorio.";
    if (!rankRegex.test(rank)) return "El rango contiene caracteres inválidos.";

    if (!country.trim()) return "El país o región es obligatorio.";
    if (!nameRegex.test(country)) return "El país o región contiene caracteres inválidos.";

    if (!clan.trim()) return "El clan o grupo es obligatorio.";
    if (!nameRegex.test(clan)) return "El nombre del clan contiene caracteres inválidos.";

    return null;
  };

  const handleManualCaptcha = async (e) => {
    e.preventDefault();
    const token = await executeCaptcha("LOGIN");
    if (token) alert("reCAPTCHA ejecutado correctamente (LOGIN)");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      alert(validationError);
      return;
    }

    const token = await executeCaptcha("submit");
    if (!token) {
      alert("No se pudo verificar el reCAPTCHA. Intenta de nuevo.");
      return;
    }

    const playerData = { player, email, weapon, mode, rank, country, clan, captchaToken: token };

    try {
      const response = await axios.post("http://localhost:4000/api/players", playerData);
      alert(response.data.message || "Formulario enviado correctamente.");
      console.log("✅ Datos enviados al servidor:", response.data);

      setPlayer("");
      setEmail("");
      setWeapon("");
      setMode("");
      setRank("");
      setCountry("");
      setClan("");
      setCaptchaToken("");
    } catch (error) {
      console.error("❌ Error al enviar los datos:", error);
      alert("Ocurrió un error al registrar los datos.");
    }
  };

  return (
    <div className="container">
      <div className="overlay">
        <h1 className="title">Registro Black Ops 2</h1>

        <form onSubmit={handleSubmit} className="form">
          <label>Nombre del jugador:</label>
          <input type="text" value={player} onChange={(e) => setPlayer(e.target.value)} />

          <label>Correo electrónico:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label>Arma favorita:</label>
          <select value={weapon} onChange={(e) => setWeapon(e.target.value)}>
            <option value="">-- Selecciona un arma --</option>

            <optgroup label="Subfusiles">
              <option value="MP7">MP7</option>
              <option value="PDW-57">PDW-57</option>
              <option value="Vector K10">Vector K10</option>
              <option value="MSMC">MSMC</option>
              <option value="Chicom CQB">Chicom CQB</option>
              <option value="Skorpion EVO">Skorpion EVO</option>
              <option value="Peacekeeper">Peacekeeper</option>
            </optgroup>

            <optgroup label="Rifles de asalto">
              <option value="MTAR">MTAR</option>
              <option value="Type 25">Type 25</option>
              <option value="SWAT-556">SWAT-556</option>
              <option value="M27">M27</option>
              <option value="SCAR-H">SCAR-H</option>
              <option value="SMR">SMR</option>
              <option value="M8A1">M8A1</option>
              <option value="AN-94">AN-94</option>
              <option value="FAL OSW">FAL OSW</option>
            </optgroup>

            <optgroup label="Escopetas">
              <option value="R-870 MCS">R-870 MCS</option>
              <option value="S12">S12</option>
              <option value="KSG">KSG</option>
              <option value="M1216">M1216</option>
            </optgroup>

            <optgroup label="Ametralladoras ligeras">
              <option value="MK 48">MK 48</option>
              <option value="LSAT">LSAT</option>
              <option value="QBB LSW">QBB LSW</option>
              <option value="HAMR">HAMR</option>
            </optgroup>

            <optgroup label="Rifles de francotirador">
              <option value="SVU-AS">SVU-AS</option>
              <option value="DSR 50">DSR 50</option>
              <option value="Ballista">Ballista</option>
              <option value="XPR-50">XPR-50</option>
            </optgroup>

            <optgroup label="Especiales">
              <option value="Escudo de asalto">Escudo de asalto</option>
            </optgroup>

            <optgroup label="Pistolas">
              <option value="Five-Seven">Five-Seven</option>
              <option value="Tac-45">Tac-45</option>
              <option value="B23R">B23R</option>
              <option value="Executioner">Executioner</option>
              <option value="KAP-40">KAP-40</option>
            </optgroup>

            <optgroup label="Lanzacohetes">
              <option value="SMAW">SMAW</option>
              <option value="FHJ-18 AA">FHJ-18 AA</option>
              <option value="RPG">RPG</option>
            </optgroup>

            <optgroup label="Especiales adicionales">
              <option value="Crossbow">Crossbow</option>
              <option value="Cuchillo Balístico">Cuchillo Balístico</option>
            </optgroup>

            <optgroup label="Arma no equipada">
              <option value="Cuchillo de combate">Cuchillo de combate</option>
            </optgroup>
          </select>

          <label>Modo de juego:</label>
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="">-- Selecciona --</option>
            <option value="Multijugador">Multijugador</option>
            <option value="Zombies">Zombies</option>
            <option value="Campaña">Campaña</option>
          </select>

          <label>Rango / Nivel:</label>
          <input type="text" value={rank} onChange={(e) => setRank(e.target.value)} />

          <label>País o región:</label>
          <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} />

          <label>Clan o grupo:</label>
          <input type="text" value={clan} onChange={(e) => setClan(e.target.value)} />

          <div className="button-group">
            <button onClick={handleManualCaptcha} className="button secondary" type="button">
              Ejecutar reCAPTCHA
            </button>

            <button type="submit" className="button primary">
              Enviar datos
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
