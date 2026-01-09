import { useTranslation } from "react-i18next";
import { redirectToAuth } from "../services/api";
import "./Login.css";

export default function Login() {
    const { t } = useTranslation('login');

    const handleLogin = () => {
        redirectToAuth();
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1 className="login-title">{t('title')}</h1>
                <p className="login-subtitle">Connectez-vous avec votre compte OVH</p>

                <button onClick={handleLogin} className="login-button">
                    Se connecter avec OVH
                </button>

                <div className="login-footer">
                    <p className="login-footer-text">Vous serez redirigé vers www.ovh.com pour vous authentifier</p>
                </div>
            </div>
        </div>
    );
}
