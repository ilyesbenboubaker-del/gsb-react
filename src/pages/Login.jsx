import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

function Login() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const success = await loginUser(login, password);
            if (success) {
                navigate('/rapports');
            }
        } catch (err) {
            setError('Identifiant ou mot de passe incorrect');
        }
    };

    return (
        <div className="login-container">
            <h1>Authentification</h1>
            <form onSubmit={handleSubmit} className="login-form">
                <div className="mb-3">
                    <label className="form-label">Identifiant</label>
                    <input
                        type="text"
                        className="form-control"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        placeholder="votre identifiant"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Mot de passe</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="votre mot de passe"
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Se connecter</button>
                {error && <div className="alert alert-danger mt-3">{error}</div>}
            </form>
        </div>
    );
}

export default Login;
