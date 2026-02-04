import { useState } from 'react';
import { Users, Search, Plus, Phone, Mail, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';

interface Patient {
    id: number;
    name: string;
    age: number;
    phone: string;
    email: string;
    lastVisit: string;
    status: 'active' | 'inactive';
    riskLevel?: 'low' | 'medium' | 'high';
}

export default function Patients() {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock data - à remplacer par de vraies données from API
    const patients: Patient[] = [
        { id: 1, name: 'Marie Dupont', age: 45, phone: '06 12 34 56 78', email: 'marie.dupont@email.com', lastVisit: '2024-01-15', status: 'active', riskLevel: 'low' },
        { id: 2, name: 'Sophie Martin', age: 52, phone: '06 23 45 67 89', email: 'sophie.martin@email.com', lastVisit: '2024-01-18', status: 'active', riskLevel: 'medium' },
        { id: 3, name: 'Claire Bernard', age: 39, phone: '06 34 56 78 90', email: 'claire.bernard@email.com', lastVisit: '2024-01-10', status: 'active', riskLevel: 'high' },
        { id: 4, name: 'Anne Petit', age: 58, phone: '06 45 67 89 01', email: 'anne.petit@email.com', lastVisit: '2023-12-20', status: 'inactive', riskLevel: 'low' },
    ];

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getRiskBadgeVariant = (risk?: string) => {
        switch (risk) {
            case 'high': return 'error';
            case 'medium': return 'warning';
            case 'low': return 'success';
            default: return 'primary';
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-8)' }}>
                <div>
                    <h1 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: 'var(--font-bold)',
                        color: 'var(--gray-900)',
                        marginBottom: 'var(--space-2)',
                    }}>
                        Gestion des Patients
                    </h1>
                    <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                        Gérer les dossiers et informations des patientes
                    </p>
                </div>
                <Button variant="primary">
                    <Plus size={20} style={{ marginRight: 'var(--space-2)' }} />
                    Nouveau Patient
                </Button>
            </div>

            {/* Search Bar */}
            <Card style={{ marginBottom: 'var(--space-6)' }}>
                <div className="flex items-center gap-3" style={{ position: 'relative' }}>
                    <Search size={20} style={{ color: 'var(--gray-400)' }} />
                    <input
                        type="text"
                        placeholder="Rechercher un patient par nom ou email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="form-input"
                        style={{
                            flex: 1,
                            border: 'none',
                            padding: 'var(--space-3)',
                            fontSize: 'var(--text-base)',
                        }}
                    />
                </div>
            </Card>

            {/* Patients List */}
            <div className="grid gap-4">
                {filteredPatients.map((patient) => (
                    <Card key={patient.id} hover>
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                                {/* Avatar */}
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--secondary-400), var(--secondary-600))',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: 'var(--text-xl)',
                                    fontWeight: 'var(--font-bold)',
                                    flexShrink: 0,
                                }}>
                                    {patient.name.split(' ').map(n => n[0]).join('')}
                                </div>

                                {/* Info */}
                                <div>
                                    <h3 style={{
                                        fontSize: 'var(--text-xl)',
                                        fontWeight: 'var(--font-bold)',
                                        color: 'var(--gray-900)',
                                        marginBottom: 'var(--space-2)',
                                    }}>
                                        {patient.name}
                                    </h3>
                                    <div style={{
                                        display: 'flex',
                                        gap: 'var(--space-6)',
                                        fontSize: 'var(--text-sm)',
                                        color: 'var(--gray-600)',
                                    }}>
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} />
                                            <span>Âge: {patient.age} ans</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone size={16} />
                                            <span>{patient.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Mail size={16} />
                                            <span>{patient.email}</span>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: 'var(--space-3)', display: 'flex', gap: 'var(--space-2)' }}>
                                        <Badge variant={patient.status === 'active' ? 'success' : 'error'}>
                                            {patient.status === 'active' ? 'Actif' : 'Inactif'}
                                        </Badge>
                                        {patient.riskLevel && (
                                            <Badge variant={getRiskBadgeVariant(patient.riskLevel)}>
                                                Risque: {patient.riskLevel}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">
                                    Voir Dossier
                                </Button>
                                <Button variant="primary" size="sm">
                                    Rendez-vous
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {filteredPatients.length === 0 && (
                <Card>
                    <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                        <Users size={48} style={{ color: 'var(--gray-400)', margin: '0 auto var(--space-4)' }} />
                        <p style={{ color: 'var(--gray-600)' }}>
                            Aucun patient trouvé
                        </p>
                    </div>
                </Card>
            )}
        </div>
    );
}
