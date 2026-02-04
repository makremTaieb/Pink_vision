import { useState } from 'react';
import { FileText, Download, Eye, Calendar, User, Plus, Search } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

interface MedicalRecord {
    id: number;
    patientName: string;
    doctorName: string;
    date: string;
    type: string;
    diagnosis: string;
    aiResult?: {
        prediction: 'benign' | 'malignant';
        confidence: number;
    };
    status: 'reviewed' | 'pending' | 'archived';
}

export default function MedicalRecords() {
    const { user } = useAuth();
    const isDoctor = user?.role === 'Doctor';
    const [filter, setFilter] = useState<'all' | 'reviewed' | 'pending'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    // Mock data
    const records: MedicalRecord[] = [
        {
            id: 1,
            patientName: 'Marie Dupont',
            doctorName: 'Dr. Laurent',
            date: '2024-01-15',
            type: 'Mammographie',
            diagnosis: 'Résultats normaux - Suivi annuel recommandé',
            aiResult: { prediction: 'benign', confidence: 95.8 },
            status: 'reviewed'
        },
        {
            id: 2,
            patientName: 'Sophie Martin',
            doctorName: 'Dr. Bernard',
            date: '2024-01-18',
            type: 'Biopsie',
            diagnosis: 'En attente d\'analyse complète',
            aiResult: { prediction: 'malignant', confidence: 78.5 },
            status: 'pending'
        },
        {
            id: 3,
            patientName: 'Marie Curie', // Current User Marie
            doctorName: 'Dr. Laurent',
            date: '2024-01-10',
            type: 'Échographie',
            diagnosis: 'Microcalcifications détectées - Surveillance recommandée',
            aiResult: { prediction: 'benign', confidence: 88.2 },
            status: 'reviewed'
        },
    ];

    // Filter by role and search
    const filteredRecords = records.filter(r => {
        const matchesRole = isDoctor || r.patientName === user?.fullName;
        const matchesFilter = filter === 'all' || r.status === filter;
        const matchesSearch = r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.type.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesRole && matchesFilter && matchesSearch;
    });

    const getPredictionBadge = (prediction?: 'benign' | 'malignant') => {
        if (!prediction) return null;
        return prediction === 'benign'
            ? <Badge variant="success">Bénin</Badge>
            : <Badge variant="error">Suspect</Badge>;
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
                        Dossiers Médicaux
                    </h1>
                    <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                        {isDoctor ? 'Gérer l\'historique médical des patients' : 'Consulter vos résultats d\'analyses et diagnostics'}
                    </p>
                </div>
                {isDoctor && (
                    <Button variant="primary" onClick={() => window.location.href = '/medical-records/new'}>
                        <Plus size={20} style={{ marginRight: 'var(--space-2)' }} />
                        Créer un Nouveau Dossier
                    </Button>
                )}
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md-flex-row gap-4" style={{ marginBottom: 'var(--space-6)' }}>
                {isDoctor && (
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                        <input
                            type="text"
                            placeholder="Rechercher un dossier (Patient, type...)"
                            className="form-input"
                            style={{ paddingLeft: '40px' }}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                )}

                <div className="flex gap-2">
                    {['all', 'reviewed', 'pending'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            style={{
                                padding: 'var(--space-2) var(--space-5)',
                                borderRadius: 'var(--radius-lg)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: 'var(--font-semibold)',
                                cursor: 'pointer',
                                backgroundColor: filter === f ? 'var(--primary-600)' : 'var(--white)',
                                color: filter === f ? 'white' : 'var(--gray-600)',
                                border: filter === f ? '1px solid var(--primary-600)' : '1px solid var(--gray-200)',
                                transition: 'all var(--transition-base)',
                            }}
                        >
                            {f === 'all' ? 'Tous' : f === 'reviewed' ? 'Vérifiés' : 'En attente'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Records List */}
            <div className="grid gap-4">
                {filteredRecords.map((record) => (
                    <Card key={record.id} hover>
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4" style={{ flex: 1 }}>
                                <div style={{
                                    width: '50px', height: '50px', borderRadius: 'var(--radius-lg)',
                                    background: 'linear-gradient(135deg, var(--primary-100), var(--primary-200))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-600)', flexShrink: 0,
                                }}>
                                    <FileText size={24} />
                                </div>

                                <div style={{ flex: 1 }}>
                                    <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-2)' }}>
                                        <h4 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)' }}>
                                            {record.type}
                                        </h4>
                                        <Badge variant={record.status === 'reviewed' ? 'success' : 'warning'}>
                                            {record.status === 'reviewed' ? 'Vérifié' : 'En attente'}
                                        </Badge>
                                    </div>

                                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--gray-600)', marginBottom: 'var(--space-3)' }}>
                                        <div className="flex items-center gap-1"><User size={14} /> <span>{record.patientName}</span></div>
                                        <div className="flex items-center gap-1"><Calendar size={14} /> <span>{new Date(record.date).toLocaleDateString('fr-FR')}</span></div>
                                    </div>

                                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-700)', marginBottom: 'var(--space-3)' }}>{record.diagnosis}</p>

                                    {record.aiResult && (
                                        <div style={{ padding: 'var(--space-3)', backgroundColor: record.aiResult.prediction === 'benign' ? 'var(--success-50)' : 'var(--error-50)', borderRadius: 'var(--radius-md)' }}>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    {getPredictionBadge(record.aiResult.prediction)}
                                                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)' }}>IA: {record.aiResult.confidence}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline" size="sm"><Eye size={16} /></Button>
                                <Button variant="primary" size="sm"><Download size={16} /></Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {filteredRecords.length === 0 && (
                <Card>
                    <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                        <FileText size={48} style={{ color: 'var(--gray-400)', margin: '0 auto var(--space-4)' }} />
                        <p style={{ color: 'var(--gray-600)' }}>Aucun dossier médical trouvé</p>
                    </div>
                </Card>
            )}
        </div>
    );
}
