import { useState } from 'react';
import { FileText, Send, User } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function NewPrescription() {
    const [patientName, setPatientName] = useState('');
    const [patientLastName, setPatientLastName] = useState('');
    const [content, setContent] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
                    Proposer une Ordonnance
                </h1>
                <p style={{ fontSize: 'var(--text-lg)', color: 'var(--gray-600)' }}>
                    Rédigez une ordonnance numérique pour votre patient.
                </p>
            </div>

            <Card>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md-grid-cols-2 gap-4" style={{ marginBottom: 'var(--space-6)' }}>
                        <div className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={16} /> Prénom du Patient
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                value={patientName}
                                onChange={(e) => setPatientName(e.target.value)}
                                placeholder="Prénom"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={16} /> Nom du Patient
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                value={patientLastName}
                                onChange={(e) => setPatientLastName(e.target.value)}
                                placeholder="Nom"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 'var(--space-8)' }}>
                        <label className="form-label">Détails de l'ordonnance (Médicaments, posologie...)</label>
                        <textarea
                            className="form-input"
                            style={{ minHeight: '300px', resize: 'vertical', paddingTop: 'var(--space-3)' }}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Ex: Paracétamol 500mg, 1 comprimé 3 fois par jour pendant 5 jours..."
                            required
                        ></textarea>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        style={{ width: '100%' }}
                        disabled={isSubmitted}
                    >
                        <div className="flex items-center justify-center gap-2">
                            {isSubmitted ? <FileText size={20} /> : <Send size={20} />}
                            <span>{isSubmitted ? 'Envoyé avec succès !' : 'Envoyer l\'Ordonnance'}</span>
                        </div>
                    </Button>
                </form>
            </Card>
        </div>
    );
}
