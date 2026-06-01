import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getMedicaments, saveOffrir } from '../services/offrirService';

function FormOffrir() {
    const { idRapport } = useParams();
    const navigate = useNavigate();

    const [medicaments, setMedicaments] = useState([]);
    const [form, setForm] = useState({
        id_medicament: '',
        qte_offerte: 1
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        chargerMedicaments();
    }, []);

    const chargerMedicaments = async () => {
        try {
            const data = await getMedicaments();
            setMedicaments(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await saveOffrir(form.id_medicament, idRapport, form.qte_offerte);
            navigate(`/offrir/${idRapport}`);
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la sauvegarde');
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <h1>Ajout d'un médicament offert</h1>
            <form onSubmit={handleSubmit}>
                <div className="card card-body bg-light">

                    <div className="mb-3">
                        <label className="form-label">Médicament</label>
                        <select
                            name="id_medicament"
                            className="form-control"
                            value={form.id_medicament}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Choisir un médicament --</option>
                            {medicaments.map((m) => (
                                <option key={m.id_medicament} value={m.id_medicament}>
                                    {m.nom_commercial}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Quantité offerte</label>
                        <input
                            type="number"
                            name="qte_offerte"
                            className="form-control"
                            min="1"
                            value={form.qte_offerte}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <hr />

                    <div>
                        <button type="submit" className="btn btn-primary">Valider</button>
                        <button type="button" onClick={() => navigate(`/offrir/${idRapport}`)} className="btn btn-secondary ms-2">
                            Annuler
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default FormOffrir;
