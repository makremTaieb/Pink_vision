import { useState } from 'react';
import {
    Calendar as CalendarIcon,
    Clock,
    Plus,
    MapPin,
    X,
    ClipboardList,
    Stethoscope
} from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { useAuth } from '../../context/AuthContext';

interface Appointment {
    id: number;
    patientName: string;
    doctorName: string;
    date: string;
    time: string;
    type: string;
    reason: string;
    status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
    location: string;
}

export default function Appointments() {
    const { user } = useAuth();
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

    // Form state
    const [showForm, setShowForm] = useState(false);
    const [newAppointment, setNewAppointment] = useState({
        date: '',
        time: '',
        reason: '',
        doctor: 'Dr. Laurent',
        type: 'Consultation'
    });

    // Mock data
    const [appointments, setAppointments] = useState<Appointment[]>([
        {
            id: 1,
            patientName: 'Marie Dupont',
            doctorName: 'Dr. Laurent',
            date: '2024-02-05',
            time: '10:00',
            type: 'Consultation',
            reason: 'Suivi post-opératoire',
            status: 'confirmed',
            location: 'Cabinet A - Étage 2'
        },
        {
            id: 2,
            patientName: 'Sophie Martin',
            doctorName: 'Dr. Bernard',
            date: '2024-02-05',
            time: '14:30',
            type: 'Mammographie',
            reason: 'Contrôle annuel',
            status: 'pending',
            location: 'Radiologie'
        }
    ]);

    const handlePatientSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const appointment: Appointment = {
            id: appointments.length + 1,
            patientName: user?.fullName || 'Patient',
            doctorName: newAppointment.doctor,
            date: newAppointment.date,
            time: newAppointment.time,
            type: newAppointment.type,
            reason: newAppointment.reason,
            status: 'pending',
            location: 'À confirmer'
        };
        setAppointments([...appointments, appointment]);
        setShowForm(false);
        setNewAppointment({ date: '', time: '', reason: '', doctor: 'Dr. Laurent', type: 'Consultation' });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed': return <Badge variant="success">Confirmé</Badge>;
            case 'pending': return <Badge variant="warning">En attente</Badge>;
            case 'cancelled': return <Badge variant="error">Annulé</Badge>;
            case 'completed': return <Badge variant="primary">Terminé</Badge>;
            default: return null;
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
                        Rendez-vous
                    </h1>
                    <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                        {user?.role === 'Patient' ? 'Prenez rendez-vous avec nos spécialistes' : 'Gérer et planifier les interventions médicales'}
                    </p>
                </div>
                {user?.role === 'Patient' && !showForm && (
                    <Button variant="primary" onClick={() => setShowForm(true)}>
                        <Plus size={20} style={{ marginRight: 'var(--space-2)' }} />
                        Prendre un Rendez-vous
                    </Button>
                )}
            </div>

            {/* Patient Booking Form */}
            {user?.role === 'Patient' && showForm && (
                <Card style={{ marginBottom: 'var(--space-8)', position: 'relative' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-6)' }}>
                        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--font-bold)' }}>Formulaire de Réservation</h3>
                        <button onClick={() => setShowForm(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handlePatientSubmit} className="grid grid-cols-1 md-grid-cols-2 gap-6">
                        <div className="form-group">
                            <label className="form-label">Médecin Spécialiste</label>
                            <select
                                className="form-input"
                                value={newAppointment.doctor}
                                onChange={e => setNewAppointment({ ...newAppointment, doctor: e.target.value })}
                            >
                                <option>Dr. Laurent (Radiologie)</option>
                                <option>Dr. Bernard (Oncologie)</option>
                                <option>Dr. Martin (Généraliste)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Type de Consultation</label>
                            <select
                                className="form-input"
                                value={newAppointment.type}
                                onChange={e => setNewAppointment({ ...newAppointment, type: e.target.value })}
                            >
                                <option>Consultation Initiale</option>
                                <option>Suivi Routine</option>
                                <option>Dépistage / Analyse</option>
                                <option>Résultats & Diagnostic</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Date souhaitée</label>
                            <input
                                type="date"
                                className="form-input"
                                required
                                value={newAppointment.date}
                                onChange={e => setNewAppointment({ ...newAppointment, date: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Heure souhaitée</label>
                            <input
                                type="time"
                                className="form-input"
                                required
                                value={newAppointment.time}
                                onChange={e => setNewAppointment({ ...newAppointment, time: e.target.value })}
                            />
                        </div>

                        <div className="form-group md-col-span-2" style={{ gridColumn: '1 / -1' }}>
                            <label className="form-label">Raison du rendez-vous / Symptômes</label>
                            <textarea
                                className="form-input"
                                rows={3}
                                placeholder="Décrivez brièvement l'objet de votre visite..."
                                value={newAppointment.reason}
                                onChange={e => setNewAppointment({ ...newAppointment, reason: e.target.value })}
                            ></textarea>
                        </div>

                        <div className="flex justify-end gap-3 md-col-span-2" style={{ gridColumn: '1 / -1' }}>
                            <Button variant="outline" type="button" onClick={() => setShowForm(false)}>Annuler</Button>
                            <Button variant="primary" type="submit">Confirmer la demande</Button>
                        </div>
                    </form>
                </Card>
            )}

            {/* Content Segment */}
            <div className="grid grid-cols-1 lg-grid-cols-3 gap-8">
                {/* List Column */}
                <div style={{ gridColumn: 'span 2' }}>
                    <div className="flex gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                        {['all', 'upcoming', 'past'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as 'all' | 'upcoming' | 'past')}
                                style={{
                                    padding: 'var(--space-3) var(--space-5)',
                                    borderRadius: 'var(--radius-lg)',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: 'var(--font-semibold)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    backgroundColor: filter === f ? 'var(--primary-600)' : 'var(--gray-200)',
                                    color: filter === f ? 'white' : 'var(--gray-700)',
                                    transition: 'all var(--transition-base)',
                                }}
                            >
                                {f === 'all' ? 'Toutes' : f === 'upcoming' ? 'À venir' : 'Passés'}
                            </button>
                        ))}
                    </div>

                    <div className="grid gap-4">
                        {appointments.map((apt) => (
                            <Card key={apt.id} hover>
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4" style={{ flex: 1 }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            fontWeight: 'var(--font-bold)',
                                            flexShrink: 0,
                                        }}>
                                            {apt.doctorName.split('. ')[1][0]}
                                        </div>

                                        <div style={{ flex: 1 }}>
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 style={{ fontWeight: 'var(--font-bold)', color: 'var(--gray-900)' }}>{apt.doctorName}</h4>
                                                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary-600)', fontWeight: 'var(--font-medium)' }}>{apt.type}</p>
                                                </div>
                                                {getStatusBadge(apt.status)}
                                            </div>

                                            <div style={{
                                                display: 'flex',
                                                gap: 'var(--space-4)',
                                                fontSize: 'var(--text-xs)',
                                                color: 'var(--gray-500)',
                                                marginTop: 'var(--space-3)',
                                            }}>
                                                <div className="flex items-center gap-1"><CalendarIcon size={12} /> {apt.date}</div>
                                                <div className="flex items-center gap-1"><Clock size={12} /> {apt.time}</div>
                                                <div className="flex items-center gap-1"><MapPin size={12} /> {apt.location}</div>
                                            </div>

                                            {apt.reason && (
                                                <div style={{
                                                    marginTop: 'var(--space-3)',
                                                    padding: 'var(--space-2)',
                                                    backgroundColor: 'var(--gray-50)',
                                                    borderRadius: 'var(--radius-md)',
                                                    fontSize: 'var(--text-xs)',
                                                    color: 'var(--gray-600)',
                                                    borderLeft: '3px solid var(--gray-200)'
                                                }}>
                                                    <strong>Motif:</strong> {apt.reason}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Info/Help Column */}
                <div>
                    <Card style={{ backgroundColor: 'var(--secondary-50)', border: '1px solid var(--secondary-100)' }}>
                        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', color: 'var(--secondary-900)', marginBottom: 'var(--space-4)' }}>
                            Informations Importantes
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            <div className="flex gap-3">
                                <Clock size={20} color="var(--secondary-600)" />
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--secondary-800)' }}>
                                    Veuillez arriver <strong>15 minutes</strong> avant l'heure prévue.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <ClipboardList size={20} color="var(--secondary-600)" />
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--secondary-800)' }}>
                                    Munissez-vous de votre <strong>carte d'identité</strong> et vos anciens examens.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <Stethoscope size={20} color="var(--secondary-600)" />
                                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--secondary-800)' }}>
                                    Pour une mammographie, évitez les déodorants ou poudres le jour J.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
                        <h4 style={{ fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-2)' }}>Besoin d'aide ?</h4>
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>
                            Notre service client est disponible 24/7 pour toute urgence ou annulation.
                        </p>
                        <Button variant="outline" size="sm" style={{ width: '100% ' }}>Contacter le Support</Button>
                    </Card>
                </div>
            </div>
        </div>
    );
}
