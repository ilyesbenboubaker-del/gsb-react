import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRapports, deleteRapport } from '../services/rapportService';

function ListeRapports() {
    const [rapports, setRapports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        chargerRapports();
    }, []);

    const chargerRapports = async () => {
        try {
            const data = await getRapports();
            setRapports(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirmer la suppression de ce rapport et de tous ses médicaments offerts ?')) {
            await deleteRapport(id);
            chargerRapports();
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div>
            <h1>Liste des rapports de visite</h1>
            <table className="table table-striped table-hover">
                <thead>
                <tr>
                    <th>Date</th>
                    <th>Praticien</th>
                    <th>Ville</th>
                    <th>Motif</th>
                    <th>Bilan</th>
                    <th>Médicaments offerts</th>
                    <th>Modifier</th>
                    <th>Supprimer</th>
                </tr>
                </thead>
                <tbody>
                {rapports.map((rapport) => (
                    <tr key={rapport.id_rapport}>
                        <td>{rapport.date_rapport}</td>
                        <td>{rapport.prenom_praticien} {rapport.nom_praticien}</td>
                        <td>{rapport.ville_praticien}</td>
                        <td>{rapport.motif}</td>
                        <td>{rapport.bilan}</td>
                        <td>
                            <Link to={`/offrir/${rapport.id_rapport}`} className="btn btn-sm btn-info">
                                Voir
                            </Link>
                        </td>
                        <td>
                            <Link to={`/rapport/editer/${rapport.id_rapport}`} className="btn btn-sm btn-warning">
                                Modifier
                            </Link>
                        </td>
                        <td>
                            <button onClick={() => handleDelete(rapport.id_rapport)} className="btn btn-sm btn-danger">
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

export default ListeRapports;
