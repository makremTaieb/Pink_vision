import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Calendar,
    FileText,
    Bell,
    Heart,
    LogOut,
    Activity,
    MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { user, logout } = useAuth();
    const isDoctor = user?.role === 'Doctor';

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord', roles: ['Doctor', 'Patient'] },
        { path: '/patients', icon: Users, label: 'Patients', roles: ['Doctor'] },
        { path: '/appointments', icon: Calendar, label: 'Rendez-vous', roles: ['Doctor', 'Patient'] },
        { path: '/availability', icon: Calendar, label: 'Disponibilité Médecins/Clinique', roles: ['Patient'] },
        { path: '/medical-records', icon: FileText, label: 'Dossiers Médicaux', roles: ['Doctor', 'Patient'] },
        { path: '/prescriptions', icon: FileText, label: 'Proposer une ordonnance', roles: ['Doctor'] },
        { path: '/notifications', icon: Bell, label: 'Notifications', roles: ['Doctor', 'Patient'] },
        {
            path: 'http://localhost:8501',
            icon: Activity,
            label: 'Application Prédictive',
            roles: ['Doctor', 'Patient'],
            external: true
        },
        {
            path: 'http://localhost:3000',
            icon: MessageSquare,
            label: 'Assistant Chatbot AI',
            roles: ['Doctor', 'Patient'],
            external: true
        },
    ];

    const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role || ''));

    return (
        <aside style={{
            width: '280px',
            height: '100vh',
            background: 'var(--white)',
            borderRight: '1px solid var(--gray-200)',
            display: 'flex',
            flexDirection: 'column',
            position: 'sticky',
            top: 0,
        }}>
            {/* Logo & Brand */}
            <div style={{
                padding: 'var(--space-6)',
                borderBottom: '1px solid var(--gray-200)'
            }}>
                <div className="flex items-center gap-3">
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, var(--primary-600), var(--secondary-600))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <Heart size={24} color="white" />
                    </div>
                    <div>
                        <h2 style={{
                            fontSize: 'var(--text-lg)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--gray-900)',
                            margin: 0
                        }}>
                            E-Health
                        </h2>
                        <p style={{
                            fontSize: 'var(--text-xs)',
                            color: 'var(--gray-500)',
                            margin: 0
                        }}>
                            Cancer du Sein
                        </p>
                    </div>
                </div>
            </div>

            {/* User Info */}
            <div style={{
                padding: 'var(--space-4)',
                borderBottom: '1px solid var(--gray-200)'
            }}>
                <div className="flex items-center gap-3">
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: isDoctor
                            ? 'linear-gradient(135deg, var(--primary-400), var(--primary-600))'
                            : 'linear-gradient(135deg, var(--secondary-400), var(--secondary-600))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--font-semibold)',
                    }}>
                        {user?.fullName?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{
                            fontSize: 'var(--text-sm)',
                            fontWeight: 'var(--font-semibold)',
                            color: 'var(--gray-900)',
                            margin: 0
                        }}>
                            {user?.fullName}
                        </p>
                        <p style={{
                            fontSize: 'var(--text-xs)',
                            color: 'var(--gray-500)',
                            margin: 0
                        }}>
                            {user?.role}
                        </p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav style={{
                flex: 1,
                padding: 'var(--space-4)',
                overflowY: 'auto'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                    {filteredNavItems.map((item) => (
                        item.external ? (
                            <a
                                key={item.path}
                                href={item.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-3)',
                                    padding: 'var(--space-3)',
                                    borderRadius: 'var(--radius-lg)',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: 'var(--font-medium)',
                                    textDecoration: 'none',
                                    color: 'var(--gray-600)',
                                    transition: 'all var(--transition-base)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'var(--gray-50)';
                                    e.currentTarget.style.color = 'var(--primary-700)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = 'var(--gray-600)';
                                }}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </a>
                        ) : (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-3)',
                                    padding: 'var(--space-3)',
                                    borderRadius: 'var(--radius-lg)',
                                    fontSize: 'var(--text-sm)',
                                    fontWeight: 'var(--font-medium)',
                                    textDecoration: 'none',
                                    color: isActive ? 'var(--primary-700)' : 'var(--gray-600)',
                                    backgroundColor: isActive ? 'var(--primary-50)' : 'transparent',
                                    transition: 'all var(--transition-base)',
                                })}
                                className="nav-link"
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </NavLink>
                        )
                    ))}
                </div>
            </nav>

            {/* Logout Button */}
            <div style={{
                padding: 'var(--space-4)',
                borderTop: '1px solid var(--gray-200)'
            }}>
                <button
                    onClick={logout}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-3)',
                        borderRadius: 'var(--radius-lg)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--font-medium)',
                        color: 'var(--error-600)',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all var(--transition-base)',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--error-50)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                    <LogOut size={20} />
                    <span>Déconnexion</span>
                </button>
            </div>
        </aside>
    );
}
