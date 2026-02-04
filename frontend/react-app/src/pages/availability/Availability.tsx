import { User, Clock, Building } from 'lucide-react';
import Card from '../../components/Card';
import Badge from '../../components/Badge';

export default function Availability() {
    const practitioners = [
        { id: 1, name: 'Dr. Sarah Laurent', specialization: 'Oncologue', availability: 'Disponible aujourd\'hui', type: 'Médecin' },
        { id: 2, name: 'Dr. Marc Bernard', specialization: 'Radiologue', availability: 'Demain à 14:00', type: 'Médecin' },
        { id: 3, name: 'Centre de Radiologie Sud', specialization: 'Imagerie', availability: 'Disponible ce soir', type: 'Clinique' },
        { id: 4, name: 'Dr. Julie Morel', specialization: 'Chirurgienne', availability: 'Lundi prochain', type: 'Médecin' },
    ];

    return (
        <div>
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
                    Disponibilité des Médecins & Cliniques
                </h1>
                <p style={{ fontSize: 'var(--text-lg)', color: 'var(--gray-600)' }}>
                    Consultez les créneaux disponibles pour vos prochaines consultations.
                </p>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
                {practitioners.map((item) => (
                    <Card key={item.id} hover>
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                                <div style={{
                                    width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
                                    backgroundColor: item.type === 'Médecin' ? 'var(--primary-100)' : 'var(--secondary-100)',
                                    color: item.type === 'Médecin' ? 'var(--primary-600)' : 'var(--secondary-600)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {item.type === 'Médecin' ? <User size={24} /> : <Building size={24} />}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)' }}>{item.name}</h3>
                                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>{item.specialization}</p>
                                </div>
                            </div>
                            <Badge variant={item.type === 'Médecin' ? 'primary' : 'secondary'}>{item.type}</Badge>
                        </div>

                        <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--gray-50)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <Clock size={16} color="var(--primary-600)" />
                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)', color: 'var(--gray-700)' }}>{item.availability}</span>
                        </div>

                        <button style={{
                            marginTop: 'var(--space-4)', width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)',
                            backgroundColor: 'white', border: '1px solid var(--primary-600)', color: 'var(--primary-600)',
                            fontWeight: 'var(--font-bold)', cursor: 'pointer', transition: 'all 0.2s'
                        }}>
                            Prendre Rendez-vous
                        </button>
                    </Card>
                ))}
            </div>
        </div>
    );
}
