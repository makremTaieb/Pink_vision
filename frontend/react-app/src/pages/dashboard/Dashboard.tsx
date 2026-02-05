import {
    Calendar,
    MessageSquare,
    User,
    Activity,
    Shield,
    CheckCircle,
    ClipboardList,
    FileText
} from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
    const { user } = useAuth();

    // Mock patient data
    const patientInfo = {
        age: 45,
        bloodType: 'A+',
        lastCheckup: '2024-01-15',
        nextAppointment: '2024-02-10',
        height: '165 cm',
        weight: '62 kg',
        illness: 'Dépistage Cancer du Sein'
    };

    const nameParts = user?.fullName?.split(' ') || [];
    const firstName = nameParts[0] || 'N/A';
    const lastName = nameParts.slice(1).join(' ') || 'N/A';

    const upcomingAppointments = [
        { id: 1, doctor: 'Dr. Laurent', date: '10 Fév 2024', time: '10:30', reason: 'Suivi Annuel' },
        { id: 2, doctor: 'Dr. Bernard', date: '15 Fév 2024', time: '14:00', reason: 'Consultation Spécialisée' },
    ];

    const medicalDocuments = [
        { id: 1, title: 'Mammographie - Janvier 2024', date: '2024-01-15', type: 'Examen' },
        { id: 2, title: 'Analyse de sang - Décembre 2023', date: '2023-12-20', type: 'Laboratoire' },
    ];

    if (user?.role === 'Doctor') {
        return (
            <div>
                {/* Doctor Dashboard Header */}
                <div className="flex justify-between items-end" style={{ marginBottom: 'var(--space-8)' }}>
                    <div>
                        <h1 style={{
                            fontSize: 'var(--text-4xl)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--gray-900)',
                            marginBottom: 'var(--space-2)',
                        }}>
                            Tableau de bord Médical
                        </h1>
                        <p style={{ fontSize: 'var(--text-lg)', color: 'var(--gray-600)' }}>
                            Bonjour, {user?.fullName}. Voici vos patients et outils de diagnostic.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => window.open('http://localhost:8501', '_blank')}
                            style={{
                                background: 'linear-gradient(135deg, var(--secondary-600), var(--secondary-700))',
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            <Activity size={20} style={{ marginRight: 'var(--space-2)' }} />
                            Application Prédictive
                        </Button>

                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={() => window.location.href = '/chatbot'}
                            style={{
                                background: 'linear-gradient(135deg, var(--primary-500), var(--primary-600))',
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            <MessageSquare size={20} style={{ marginRight: 'var(--space-2)' }} />
                            Assistant Chatbot AI
                        </Button>
                    </div>
                </div>

                {/* Doctor Stats & Tools */}
                <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-6">
                    <Card hover>
                        <div className="flex items-center gap-4">
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                backgroundColor: 'var(--primary-100)',
                                color: 'var(--primary-600)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <ClipboardList size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 'var(--font-bold)' }}>Dossiers Médicaux</h3>
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>Gérer les dossiers patients</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" style={{ marginTop: 'var(--space-4)', width: '100% ' }} onClick={() => window.location.href = '/medical-records'}>
                            Ouvrir les dossiers
                        </Button>
                    </Card>

                    {/* Placeholder for more doctor cards */}
                    <Card hover>
                        <div className="flex items-center gap-4">
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                backgroundColor: 'var(--success-100)',
                                color: 'var(--success-600)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Activity size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 'var(--font-bold)' }}>Analyses IA</h3>
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>12 analyses en attente</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" style={{ marginTop: 'var(--space-4)', width: '100% ' }} onClick={() => window.location.href = '/results'}>
                            Voir les résultats
                        </Button>
                    </Card>

                    <Card hover>
                        <div className="flex items-center gap-4">
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                backgroundColor: 'var(--secondary-100)',
                                color: 'var(--secondary-600)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Calendar size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 'var(--font-bold)' }}>Planning</h3>
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>8 rendez-vous aujourd'hui</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" style={{ marginTop: 'var(--space-4)', width: '100% ' }} onClick={() => window.location.href = '/appointments'}>
                            Voir le planning
                        </Button>
                    </Card>
                </div>
            </div>
        );
    }

    // Default for Patient
    return (
        <div>
            {/* Patient Header */}
            <div className="flex justify-between items-end" style={{ marginBottom: 'var(--space-8)' }}>
                <div>
                    <h1 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: 'var(--font-bold)',
                        color: 'var(--gray-900)',
                        marginBottom: 'var(--space-2)',
                    }}>
                        Mon Espace Santé
                    </h1>
                    <p style={{ fontSize: 'var(--text-lg)', color: 'var(--gray-600)' }}>
                        Bonjour {user?.fullName}. Retrouvez ici vos informations personnelles et suivis médicaux.
                    </p>
                </div>

                <div className="flex gap-4">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => window.open('http://localhost:8501', '_blank')}
                        style={{
                            background: 'linear-gradient(135deg, var(--secondary-600), var(--secondary-700))',
                            boxShadow: 'var(--shadow-md)'
                        }}
                    >
                        <Activity size={20} style={{ marginRight: 'var(--space-2)' }} />
                        Application Prédictive
                    </Button>

                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => window.location.href = '/chatbot'}
                        style={{
                            background: 'linear-gradient(135deg, var(--primary-500), var(--primary-600))',
                            boxShadow: 'var(--shadow-md)'
                        }}
                    >
                        <MessageSquare size={20} style={{ marginRight: 'var(--space-2)' }} />
                        Assistant Chatbot AI
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg-grid-cols-3 gap-8">
                {/* Left Column: Personal Data & Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <Card>
                        <h3 style={{
                            fontSize: 'var(--text-xl)',
                            fontWeight: 'var(--font-bold)',
                            marginBottom: 'var(--space-6)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-2)'
                        }}>
                            <User size={20} color="var(--primary-600)" />
                            Informations Personnelles
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div className="flex justify-between items-center" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--gray-100)' }}>
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Nom</span>
                                <span style={{ fontWeight: 'var(--font-bold)' }}>{lastName}</span>
                            </div>
                            <div className="flex justify-between items-center" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--gray-100)' }}>
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Prénom</span>
                                <span style={{ fontWeight: 'var(--font-bold)' }}>{firstName}</span>
                            </div>
                            <div className="flex justify-between items-center" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--gray-100)' }}>
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Âge</span>
                                <span style={{ fontWeight: 'var(--font-bold)' }}>{patientInfo.age} ans</span>
                            </div>
                            <div className="flex justify-between items-center" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--gray-100)' }}>
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Maladie / Suivi</span>
                                <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--primary-600)' }}>{patientInfo.illness}</span>
                            </div>
                            <div className="flex justify-between items-center" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--gray-100)' }}>
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Groupe Sanguin</span>
                                <span style={{ fontWeight: 'var(--font-bold)', color: 'var(--error-600)' }}>{patientInfo.bloodType}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>Poids / Taille</span>
                                <span style={{ fontWeight: 'var(--font-bold)' }}>{patientInfo.weight} / {patientInfo.height}</span>
                            </div>
                        </div>
                    </Card>

                    <Card style={{ backgroundColor: 'var(--primary-50)', border: '1px solid var(--primary-100)' }}>
                        <h3 style={{
                            fontSize: 'var(--text-lg)',
                            fontWeight: 'var(--font-bold)',
                            marginBottom: 'var(--space-3)',
                            color: 'var(--primary-900)'
                        }}>
                            Prochains RDV
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {upcomingAppointments.map(apt => (
                                <div key={apt.id} className="flex items-center gap-3">
                                    <Calendar size={20} color="var(--primary-600)" />
                                    <div>
                                        <p style={{ fontWeight: 'var(--font-bold)', color: 'var(--primary-900)' }}>{apt.date} à {apt.time}</p>
                                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-700)' }}>{apt.doctor} - {apt.reason}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Right Column: Appointments & Records */}
                <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    {/* Documents Segment */}
                    <Card>
                        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-4)' }}>
                            <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)' }}>Dossiers Médicaux</h3>
                            <Button variant="outline" size="sm" onClick={() => window.location.href = '/medical-records'}>
                                Voir tout
                            </Button>
                        </div>
                        <div className="grid gap-3">
                            {medicalDocuments.map(doc => (
                                <div key={doc.id} style={{
                                    padding: 'var(--space-3)',
                                    borderRadius: 'var(--radius-lg)',
                                    backgroundColor: 'var(--gray-50)',
                                    display: 'flex',
                                    justifyContent: 'between',
                                    alignItems: 'center'
                                }}>
                                    <div className="flex items-center gap-3" style={{ flex: 1 }}>
                                        <div style={{ color: 'var(--primary-600)' }}><FileText size={20} /></div>
                                        <div>
                                            <p style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-sm)' }}>{doc.title}</p>
                                            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>Publié le {doc.date}</p>
                                        </div>
                                    </div>
                                    <Badge variant="secondary">{doc.type}</Badge>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Quick Stats/Summary */}
                    <div className="grid grid-cols-2 gap-4">
                        <Card style={{ textAlign: 'center' }}>
                            <Shield size={32} color="var(--success-600)" style={{ margin: '0 auto var(--space-2)' }} />
                            <h4 style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>Compte</h4>
                            <p style={{ fontWeight: 'var(--font-bold)', color: 'var(--success-600)' }}>Vérifié</p>
                        </Card>
                        <Card style={{ textAlign: 'center' }}>
                            <CheckCircle size={32} color="var(--primary-600)" style={{ margin: '0 auto var(--space-2)' }} />
                            <h4 style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>Analyses</h4>
                            <p style={{ fontWeight: 'var(--font-bold)', color: 'var(--primary-600)' }}>8 effectuées</p>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
