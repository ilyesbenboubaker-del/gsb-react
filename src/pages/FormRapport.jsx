import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    getRapport,
    getPraticiens,
    createRapport,
    updateRapport
} from '../services/rapportService';

function FormRapport() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [praticiens, setPraticiens] = useState([]);
    const [form, setForm] = useState({
        id_praticien: '',
        date_rapport: '',
        motif: '',
        bilan: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        chargerDonnees();
    }, [id]);

    const chargerDonnees = async () => {
        try {
            const listePraticiens = await getPraticiens();
            setPraticiens(listePraticiens);
            if (isEdit) {
                const rapport = await getRapport(id);
                setForm({
                    id_praticien: rapport.id_praticien,
                    date_rapport: rapport.date_rapport,
                    motif: rapport.motif,
                    bilan: rapport.bilan
                });
            }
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
            if (isEdit) {
                await updateRapport(id, form);
            } else {
                await createRapport(form);
            }
            navigate('/rapports');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la sauvegarde');
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <h1>{isEdit ? 'Modification' : 'Ajout'} d'un rapport de visite</h1>
            <form onSubmit={handleSubmit}>
                <div className="card card-body bg-light">

                    <div className="mb-3">
                        <label className="form-label">Praticien</label>
                        <select
                            name="id_praticien"
                            className="form-control"
                            value={form.id_praticien}
                            onChange={handleChange}
                            required
                        >
                            <option value="">-- Choisir un praticien --</option>
                            {praticiens.map((p) => (
                                <option key={p.id_praticien} value={p.id_praticien}>
                                    {p.prenom_praticien} {p.nom_praticien} ({p.ville_praticien})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Date de visite</label>
                        <input
                            type="date"
                            name="date_rapport"
                            className="form-control"
                            value={form.date_rapport}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Motif</label>
                        <input
                            type="text"
                            name="motif"
                            className="form-control"
                            value={form.motif}
                            onChange={handleChange}
                            maxLength="100"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Bilan</label>
                        <textarea
                            name="bilan"
                            className="form-control"
                            rows="3"
                            maxLength="200"
                            value={form.bilan}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <hr />

                    <div>
                        <button type="submit" className="btn btn-primary">Valider</button>
                        <button type="button" onClick={() => navigate('/rapports')} className="btn btn-secondary ms-2">
                            Annuler
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default FormRapport;
