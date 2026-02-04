import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const Unauthorized: React.FC = () => {
    return (
        <div className="flex-center-screen">
            <div className="card text-center" style={{ maxWidth: '400px' }}>
                <ShieldAlert className="icon-large text-red" style={{ margin: '0 auto 1rem' }} />
                <h1 className="text-xl mb-4">Access Denied</h1>
                <p className="text-gray mb-6">You do not have permission to view this page.</p>
                <Link to="/dashboard" className="btn btn-primary">
                    Return to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default Unauthorized;
