import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart, LogIn, UserPlus, Shield } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [role, setRole] = useState<'Patient' | 'Doctor'>('Patient');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/dashboard';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        if (isRegister) {
            try {
                await register({ 
                    email, 
                    password, 
                    fullName, 
                    role 
                });
                setSuccess('Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter.');
                setIsRegister(false);
                setIsLoading(false);
            } catch (err: any) {
                setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
                setIsLoading(false);
            }
            return;
        }

        try {
            await login({ email, password });
            navigate(from, { replace: true });
        } catch (err) {
            setError('Email ou mot de passe invalide');
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--primary-100), var(--secondary-100))',
            padding: 'var(--space-4)',
            position: 'relative',
        }}>
            {/* Background Decoration */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', zIndex: 0 }}>
                <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--primary-200), transparent)', opacity: 0.5 }} />
                <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--secondary-200), transparent)', opacity: 0.5 }} />
            </div>

            <div style={{ width: '100%', maxWidth: '480px', position: 'relative', zIndex: 1 }}>
                <Card style={{ padding: 'var(--space-8)' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
                        <div style={{
                            width: '80px', height: '80px', margin: '0 auto var(--space-4)', borderRadius: 'var(--radius-xl)',
                            background: 'linear-gradient(135deg, var(--primary-600), var(--secondary-600))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-lg)'
                        }}>
                            <Heart size={40} color="white" />
                        </div>
                        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)' }}>
                            {isRegister ? 'Créer un Compte' : 'E-Health Platform'}
                        </h1>
                        <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                            {isRegister ? 'Rejoignez notre plateforme médicale' : 'Plateforme Médicale - Cancer du Sein'}
                        </p>
                    </div>

                    {error && <div style={{ padding: 'var(--space-4)', marginBottom: 'var(--space-6)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--error-50)', border: '1px solid var(--error-200)', color: 'var(--error-700)', fontSize: 'var(--text-sm)', textAlign: 'center' }}>{error}</div>}
                    {success && <div style={{ padding: 'var(--space-4)', marginBottom: 'var(--space-6)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--success-50)', border: '1px solid var(--success-200)', color: 'var(--success-700)', fontSize: 'var(--text-sm)', textAlign: 'center' }}>{success}</div>}

                    <form onSubmit={handleSubmit}>
                        {isRegister && (
                            <>
                                <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                                    <label className="form-label">Je suis un :</label>
                                    <div className="flex gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setRole('Patient')}
                                            style={{
                                                flex: 1, padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid',
                                                borderColor: role === 'Patient' ? 'var(--primary-600)' : 'var(--gray-200)',
                                                backgroundColor: role === 'Patient' ? 'var(--primary-50)' : 'white',
                                                color: role === 'Patient' ? 'var(--primary-700)' : 'var(--gray-600)',
                                                fontWeight: 'var(--font-bold)', cursor: 'pointer', transition: 'all 0.2s'
                                            }}
                                        >
                                            Patient
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setRole('Doctor')}
                                            style={{
                                                flex: 1, padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', border: '1px solid',
                                                borderColor: role === 'Doctor' ? 'var(--primary-600)' : 'var(--gray-200)',
                                                backgroundColor: role === 'Doctor' ? 'var(--primary-50)' : 'white',
                                                color: role === 'Doctor' ? 'var(--primary-700)' : 'var(--gray-600)',
                                                fontWeight: 'var(--font-bold)', cursor: 'pointer', transition: 'all 0.2s'
                                            }}
                                        >
                                            Médecin
                                        </button>
                                    </div>
                                    {role === 'Doctor' && (
                                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--warning-600)', marginTop: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Shield size={12} /> Les comptes médecins sont vérifiés manuellement.
                                        </p>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Nom Complet</label>
                                    <input type="text" className="form-input" value={fullName} onChange={e => setFullName(e.target.value)} required placeholder="Ex: Jean Dupont" />
                                </div>
                            </>
                        )}

                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required placeholder="votre@email.com" disabled={isLoading} />
                        </div>

                        <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                            <label className="form-label">Mot de passe</label>
                            <input type="password" className="form-input" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" disabled={isLoading} />
                        </div>

                        <Button type="submit" variant="primary" size="lg" isLoading={isLoading} style={{ width: '100% ' }}>
                            {!isLoading && (
                                <div className="flex items-center justify-center gap-2">
                                    {isRegister ? <UserPlus size={20} /> : <LogIn size={20} />}
                                    <span>{isRegister ? 'Créer le compte' : 'Se connecter'}</span>
                                </div>
                            )}
                        </Button>
                    </form>

                    <button
                        onClick={() => { setIsRegister(!isRegister); setError(''); setSuccess(''); }}
                        style={{ width: '100%', marginTop: 'var(--space-4)', background: 'none', border: 'none', color: 'var(--primary-600)', fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)', cursor: 'pointer' }}
                    >
                        {isRegister ? 'Déjà un compte ? Connectez-vous' : 'Pas encore de compte ? Inscrivez-vous'}
                    </button>

                    {!isRegister && (
                        <div style={{ marginTop: 'var(--space-8)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--gray-50)', border: '1px solid var(--gray-200)' }}>
                            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-600)', textAlign: 'center', marginBottom: 'var(--space-2)' }}>Demo Credentials:</p>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-700)', fontFamily: 'monospace', textAlign: 'center' }}>
                                <div>Médecin: <strong>doctor@example.com</strong> / <strong>password123</strong></div>
                                <div>Patient: <strong>patient@example.com</strong> / <strong>password123</strong></div>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
