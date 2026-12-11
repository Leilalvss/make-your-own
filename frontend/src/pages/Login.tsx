import "./Login.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { UserRound, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Login() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");


function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (identifier.trim() === "" || password === "") {
        setError("Tous les champs sont obligatoires !");
        return;
    }

    alert("Formulaire valide ! La connexion sera bientôt disponible.");
}
    return (
        <>
            <Header />

            <div className="login-page">
                <div className="login-content">

                    <div className="login-logo">
                        <span className="logo-icon">&lt;/&gt;</span>

                        <span className="logo-text">
                            Code
                            <span className="logo-learn">Learn</span>
                            <span className="logo-way">Way</span>
                        </span>
                    </div>

                    <h1>Bon retour !</h1>

                    <p className="login-subtitle">
                        Connecte-toi pour continuer ton apprentissage.
                    </p>

<form onSubmit={handleSubmit}>
    <label htmlFor="identifier">
        Adresse e-mail ou nom d'utilisateur
    </label>

    <div className="input-group">
        <UserRound className="field-icon" />

        <input
            id="identifier"
            name="identifier"
            type="text"
            placeholder="E-mail ou nom d'utilisateur"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete="username"
            required
        />
    </div>

    <label htmlFor="password">
        Mot de passe
    </label>

    <div className="input-group">
        <LockKeyhole className="field-icon" />

        <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Ton mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
        />

        <button
            type="button"
            className="eye-button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
                showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
            }
        >
            {showPassword ? <EyeOff /> : <Eye />}
        </button>
    </div>

    <div className="forgot-password">
    <button
        type="button"
        onClick={() =>
            alert("La récupération du mot de passe sera bientôt disponible.")
        }
    >
        Mot de passe oublié ?
    </button>
</div>

    {error && (
    <p className="error-message" role="alert">
        {error}
    </p>
)}

    <button type="submit" className="login-submit">
        Se connecter
    </button>
</form>

<div className="login-divider">
    <span></span>
    <p>ou</p>
    <span></span>
</div>

<p className="login-register">
    Pas encore de compte ?{" "}
    <Link to="/register">S'inscrire</Link>
</p>


                </div>
            </div>

            <Footer />
        </>
    );
}

export default Login;