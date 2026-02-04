import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function MainLayout() {
    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            backgroundColor: 'var(--gray-50)',
        }}>
            <Sidebar />

            <main style={{
                flex: 1,
                overflow: 'auto',
                padding: 'var(--space-8)',
            }}>
                <div className="animate-fadeIn">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

