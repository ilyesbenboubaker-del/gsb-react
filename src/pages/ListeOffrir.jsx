import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getOffres, deleteOffrir } from '../services/offrirService';

function ListeOffrir() {
    const { idRapport } = useParams();
    const navigate = useNavigate();
    const [offres, setOffres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        chargerOffres();
    }, [idRapport]);

    const chargerOffres = async () => {
        try {
            const data = await getOffres(idRapport);
            setOffres(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (idMedicament) => {
        if (window.confirm('Confirmer la suppression ?')) {
            await deleteOffrir(idRapport, idMedicament);
            chargerOffres();
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <h1>Médicaments offerts</h1>
            <Link to={`/offrir/${idRapport}/ajouter`} className="btn btn-success mb-3 me-2">
                + Ajouter un médicament
            </Link>
            <button onClick={() => navigate('/rapports')} className="btn btn-secondary mb-3">
                Retour à la liste
            </button>

            <table className="table table-striped table-hover">
                <thead>
                <tr>
                    <th>Médicament</th>
                    <th>Famille</th>
                    <th>Quantité offerte</th>
                    <th>Supprimer</th>
                </tr>
                </thead>
                <tbody>
                {offres.map((offre) => (
                    <tr key={offre.id_medicament}>
                        <td>{offre.nom_commercial}</td>
                        <td>{offre.lib_famille}</td>
                        <td>{offre.qte_offerte}</td>
                        <td>
                            <button onClick={() => handleDelete(offre.id_medicament)}
                                    className="btn btn-sm btn-danger">
                                Supprimer
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListeOffrir;
