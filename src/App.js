import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import ListeRapports from './pages/ListeRapports';
import FormRapport from './pages/FormRapport';
import ListeOffrir from './pages/ListeOffrir';
import FormOffrir from './pages/FormOffrir';
import './App.css';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <div className="container" style={{ marginTop: '80px' }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/rapports" element={
                            <PrivateRoute><ListeRapports /></PrivateRoute>
                        } />
                        <Route path="/rapport/ajouter" element={
                            <PrivateRoute><FormRapport /></PrivateRoute>
                        } />
                        <Route path="/rapport/editer/:id" element={
                            <PrivateRoute><FormRapport /></PrivateRoute>
                        } />
                        <Route path="/offrir/:idRapport" element={
                            <PrivateRoute><ListeOffrir /></PrivateRoute>
                        } />
                        <Route path="/offrir/:idRapport/ajouter" element={
                            <PrivateRoute><FormOffrir /></PrivateRoute>
                        } />
                    </Routes>
                </div>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;