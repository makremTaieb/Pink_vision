import { useState } from 'react';
import { Bell, Check, X, AlertCircle, Calendar, Info } from 'lucide-react';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';

interface Notification {
    id: number;
    type: 'appointment' | 'result' | 'alert' | 'info';
    title: string;
    message: string;
    date: string;
    read: boolean;
    priority: 'high' | 'medium' | 'low';
}

export default function Notifications() {
    const [filter, setFilter] = useState<'all' | 'unread'>('all');
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: 1,
            type: 'appointment',
            title: 'Rendez-vous confirmé',
            message: 'Votre rendez-vous avec Marie Dupont est confirmé pour le 5 février à 10h00',
            date: '2024-02-03T10:30:00',
            read: false,
            priority: 'high'
        },
        {
            id: 2,
            type: 'result',
            title: 'Nouveau résultat d\'analyse',
            message: 'Les résultats de mammographie pour Sophie Martin sont disponibles',
            date: '2024-02-03T09:15:00',
            read: false,
            priority: 'high'
        },
        {
            id: 3,
            type: 'alert',
            title: 'Alerte: Analyse à réviser',
            message: 'Une analyse IA pour Claire Bernard nécessite une révision médicale urgente',
            date: '2024-02-03T08:00:00',
            read: true,
            priority: 'high'
        },
        {
            id: 4,
            type: 'info',
            title: 'Mise à jour système',
            message: 'Le système a été mis à jour avec de nouvelles fonctionnalités',
            date: '2024-02-02T16:00:00',
            read: true,
            priority: 'low'
        },
    ]);

    const filteredNotifications = notifications.filter(n =>
        filter === 'all' || (filter === 'unread' && !n.read)
    );

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const deleteNotification = (id: number) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'appointment':
                return <Calendar size={20} />;
            case 'result':
                return <Bell size={20} />;
            case 'alert':
                return <AlertCircle size={20} />;
            case 'info':
                return <Info size={20} />;
            default:
                return <Bell size={20} />;
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'appointment':
                return 'var(--primary-600)';
            case 'result':
                return 'var(--success-600)';
            case 'alert':
                return 'var(--error-600)';
            case 'info':
                return 'var(--gray-600)';
            default:
                return 'var(--primary-600)';
        }
    };

    const getNotificationBg = (type: string) => {
        switch (type) {
            case 'appointment':
                return 'var(--primary-50)';
            case 'result':
                return 'var(--success-50)';
            case 'alert':
                return 'var(--error-50)';
            case 'info':
                return 'var(--gray-50)';
            default:
                return 'var(--primary-50)';
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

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
                        Notifications
                    </h1>
                    <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                        Restez informé des événements importants
                    </p>
                </div>
                {unreadCount > 0 && (
                    <Button variant="outline" onClick={markAllAsRead}>
                        <Check size={16} style={{ marginRight: 'var(--space-2)' }} />
                        Tout marquer comme lu
                    </Button>
                )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4" style={{ marginBottom: 'var(--space-6)' }}>
                <Card hover={false}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 'var(--text-3xl)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--primary-600)',
                            marginBottom: 'var(--space-1)',
                        }}>
                            {unreadCount}
                        </p>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>
                            Non lues
                        </p>
                    </div>
                </Card>
                <Card hover={false}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 'var(--text-3xl)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--gray-600)',
                            marginBottom: 'var(--space-1)',
                        }}>
                            {notifications.length}
                        </p>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>
                            Total
                        </p>
                    </div>
                </Card>
                <Card hover={false}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 'var(--text-3xl)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--error-600)',
                            marginBottom: 'var(--space-1)',
                        }}>
                            {notifications.filter(n => n.priority === 'high').length}
                        </p>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>
                            Priorité haute
                        </p>
                    </div>
                </Card>
                <Card hover={false}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{
                            fontSize: 'var(--text-3xl)',
                            fontWeight: 'var(--font-bold)',
                            color: 'var(--success-600)',
                            marginBottom: 'var(--space-1)',
                        }}>
                            {notifications.filter(n => n.read).length}
                        </p>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)' }}>
                            Traitées
                        </p>
                    </div>
                </Card>
            </div>

            {/* Filters */}
            <div className="flex gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                {['all', 'unread'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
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
                        {f === 'all' ? 'Toutes' : 'Non lues'}
                    </button>
                ))}
            </div>

            {/* Notifications List */}
            <div className="grid gap-3">
                {filteredNotifications.map((notification) => (
                    <Card
                        key={notification.id}
                        hover
                        className={notification.read ? '' : 'border-l-4'}
                        style={{
                            borderLeftColor: notification.read ? 'transparent' : getNotificationColor(notification.type),
                            opacity: notification.read ? 0.7 : 1,
                        }}
                    >
                        <div className="flex gap-4">
                            {/* Icon */}
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: 'var(--radius-lg)',
                                backgroundColor: getNotificationBg(notification.type),
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: getNotificationColor(notification.type),
                                flexShrink: 0,
                            }}>
                                {getNotificationIcon(notification.type)}
                            </div>

                            {/* Content */}
                            <div style={{ flex: 1 }}>
                                <div className="flex justify-between items-start" style={{ marginBottom: 'var(--space-2)' }}>
                                    <h4 style={{
                                        fontSize: 'var(--text-base)',
                                        fontWeight: 'var(--font-bold)',
                                        color: 'var(--gray-900)',
                                    }}>
                                        {notification.title}
                                    </h4>
                                    <div className="flex items-center gap-2">
                                        {notification.priority === 'high' && (
                                            <Badge variant="error">Urgent</Badge>
                                        )}
                                        <span style={{
                                            fontSize: 'var(--text-xs)',
                                            color: 'var(--gray-500)',
                                        }}>
                                            {new Date(notification.date).toLocaleString('fr-FR')}
                                        </span>
                                    </div>
                                </div>
                                <p style={{
                                    fontSize: 'var(--text-sm)',
                                    color: 'var(--gray-700)',
                                    marginBottom: 'var(--space-3)',
                                }}>
                                    {notification.message}
                                </p>
                                <div className="flex items-center gap-2">
                                    {!notification.read && (
                                        <button
                                            onClick={() => markAsRead(notification.id)}
                                            style={{
                                                padding: 'var(--space-2) var(--space-3)',
                                                fontSize: 'var(--text-xs)',
                                                fontWeight: 'var(--font-semibold)',
                                                color: 'var(--success-700)',
                                                backgroundColor: 'var(--success-50)',
                                                border: 'none',
                                                borderRadius: 'var(--radius-md)',
                                                cursor: 'pointer',
                                                transition: 'all var(--transition-base)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--space-1)',
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = 'var(--success-100)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = 'var(--success-50)';
                                            }}
                                        >
                                            <Check size={14} />
                                            Marquer comme lu
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteNotification(notification.id)}
                                        style={{
                                            padding: 'var(--space-2) var(--space-3)',
                                            fontSize: 'var(--text-xs)',
                                            fontWeight: 'var(--font-semibold)',
                                            color: 'var(--error-700)',
                                            backgroundColor: 'var(--error-50)',
                                            border: 'none',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            transition: 'all var(--transition-base)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-1)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--error-100)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--error-50)';
                                        }}
                                    >
                                        <X size={14} />
                                        Supprimer
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {filteredNotifications.length === 0 && (
                <Card>
                    <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                        <Bell size={48} style={{ color: 'var(--gray-400)', margin: '0 auto var(--space-4)' }} />
                        <p style={{ color: 'var(--gray-600)' }}>
                            Aucune notification
                        </p>
                    </div>
                </Card>
            )}
        </div>
    );
}
