import React from 'react';
import {
    AlertTriangle,
    CheckCircle,
    Clock,
    Download,
    Eye,
    Filter,
    TrendingUp,
    Activity
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import StatCard from '../../components/StatCard';

// Mock data pour les graphiques
const trendData = [
    { name: 'Jan', benign: 45, malignant: 12 },
    { name: 'Fév', benign: 52, malignant: 15 },
    { name: 'Mar', benign: 48, malignant: 10 },
    { name: 'Avr', benign: 61, malignant: 18 },
    { name: 'Mai', benign: 55, malignant: 14 },
    { name: 'Juin', benign: 67, malignant: 21 },
];

const distributionData = [
    { name: 'Bénin', value: 328, color: 'var(--success-500)' },
    { name: 'Suspect', value: 85, color: 'var(--error-500)' },
    { name: 'En attente', value: 42, color: 'var(--warning-500)' },
];

// Mock data pour les résultats détaillés
const mockResults = [
    {
        id: 'RES-001',
        date: '2024-05-20',
        patientName: 'Sophie Martine',
        prediction: 'benign',
        confidence: 98.2,
        status: 'reviewed',
        doctor: 'Dr. Laurent'
    },
    {
        id: 'RES-002',
        date: '2024-05-18',
        patientName: 'Marie Dupont',
        prediction: 'malignant',
        confidence: 87.5,
        status: 'reviewed',
        doctor: 'Dr. Bernard'
    },
    {
        id: 'RES-003',
        date: '2024-05-15',
        patientName: 'Claire Petit',
        prediction: 'benign',
        confidence: 92.1,
        status: 'pending',
        doctor: 'Dr. Laurent'
    },
    {
        id: 'RES-004',
        date: '2024-05-12',
        patientName: 'Julie Simon',
        prediction: 'benign',
        confidence: 95.8,
        status: 'reviewed',
        doctor: 'Dr. Bernard'
    },
    {
        id: 'RES-005',
        date: '2024-05-10',
        patientName: 'Anne Morel',
        prediction: 'malignant',
        confidence: 76.4,
        status: 'reviewed',
        doctor: 'Dr. Laurent'
    },
];

const Results: React.FC = () => {
    return (
        <div>
            {/* Header */}
            <div className="flex justify-between items-end" style={{ marginBottom: 'var(--space-8)' }}>
                <div>
                    <h1 style={{
                        fontSize: 'var(--text-4xl)',
                        fontWeight: 'var(--font-bold)',
                        color: 'var(--gray-900)',
                        marginBottom: 'var(--space-2)',
                    }}>
                        Résultats d'Analyses
                    </h1>
                    <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                        Suivi des prédictions IA et diagnostics radiologiques
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm">
                        <Filter size={16} style={{ marginRight: 'var(--space-2)' }} />
                        Filtrer
                    </Button>
                    <Button variant="primary" size="sm">
                        <Download size={16} style={{ marginRight: 'var(--space-2)' }} />
                        Exporter Rapport
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-6" style={{ marginBottom: 'var(--space-8)' }}>
                <StatCard
                    title="Total Analyses"
                    value="455"
                    icon={Activity}
                    trend={{ value: 12, isPositive: true }}
                    color="primary"
                />
                <StatCard
                    title="Cas Bénins"
                    value="328"
                    icon={CheckCircle}
                    color="success"
                />
                <StatCard
                    title="Cas Suspects"
                    value="85"
                    icon={AlertTriangle}
                    color="error"
                    trend={{ value: 5, isPositive: false }}
                />
                <StatCard
                    title="Précision Moyenne"
                    value="94.2%"
                    icon={TrendingUp}
                    color="primary"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg-grid-cols-3 gap-6" style={{ marginBottom: 'var(--space-8)' }}>
                {/* Trend Chart */}
                <Card style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-6)' }}>
                        Évolution des Diagnostics
                    </h3>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--gray-200)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--gray-500)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--gray-500)', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: 'var(--radius-lg)', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="benign"
                                    stroke="var(--success-500)"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: 'var(--success-500)' }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="malignant"
                                    stroke="var(--error-500)"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: 'var(--error-500)' }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Distribution Chart */}
                <Card>
                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-6)' }}>
                        Distribution des Cas
                    </h3>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={distributionData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {distributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-col gap-2" style={{ marginTop: 'var(--space-2)' }}>
                        {distributionData.map((item) => (
                            <div key={item.name} className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: item.color }}></div>
                                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>{item.name}</span>
                                </div>
                                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)' }}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Detailed Table */}
            <Card style={{ padding: 0 }}>
                <div style={{ padding: 'var(--space-6)', borderBottom: '1px solid var(--gray-200)' }}>
                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)' }}>Dernières Analyses</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: 'var(--gray-50)', textAlign: 'left' }}>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>ID</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Patient</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Date</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Prédiction IA</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Confiance</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Statut</th>
                                <th style={{ padding: 'var(--space-4)', fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)', color: 'var(--gray-500)', textTransform: 'uppercase' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockResults.map((result) => (
                                <tr key={result.id} style={{ borderBottom: '1px solid var(--gray-100)', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--gray-50)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                                    <td style={{ padding: 'var(--space-4)', fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)' }}>{result.id}</td>
                                    <td style={{ padding: 'var(--space-4)' }}>
                                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)' }}>{result.patientName}</div>
                                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{result.doctor}</div>
                                    </td>
                                    <td style={{ padding: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>
                                        {new Date(result.date).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td style={{ padding: 'var(--space-4)' }}>
                                        <Badge variant={result.prediction === 'benign' ? 'success' : 'error'}>
                                            {result.prediction === 'benign' ? 'Bénin' : 'Suspect'}
                                        </Badge>
                                    </td>
                                    <td style={{ padding: 'var(--space-4)' }}>
                                        <div className="flex items-center gap-2">
                                            <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--gray-100)', borderRadius: '3px', width: '60px' }}>
                                                <div style={{
                                                    height: '100%',
                                                    width: `${result.confidence}%`,
                                                    backgroundColor: result.prediction === 'benign' ? 'var(--success-500)' : 'var(--error-500)',
                                                    borderRadius: '3px'
                                                }}></div>
                                            </div>
                                            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-bold)' }}>{result.confidence}%</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: 'var(--space-4)' }}>
                                        <div className="flex items-center gap-2" style={{ fontSize: 'var(--text-sm)', color: result.status === 'reviewed' ? 'var(--success-600)' : 'var(--warning-600)' }}>
                                            {result.status === 'reviewed' ? <CheckCircle size={14} /> : <Clock size={14} />}
                                            {result.status === 'reviewed' ? 'Vérifié' : 'En attente'}
                                        </div>
                                    </td>
                                    <td style={{ padding: 'var(--space-4)' }}>
                                        <div className="flex gap-2">
                                            <button style={{ border: 'none', background: 'none', color: 'var(--primary-600)', cursor: 'pointer' }}><Eye size={18} /></button>
                                            <button style={{ border: 'none', background: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}><Download size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Results;
