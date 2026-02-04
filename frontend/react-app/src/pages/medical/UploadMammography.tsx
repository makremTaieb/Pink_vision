import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
    Upload,
    X,
    CheckCircle,
    AlertCircle,
    FileText,
    Image as ImageIcon
} from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';

const UploadMammography: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState<string>('');

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles && acceptedFiles[0]) {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setStatus('idle');
            setMessage('');
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.dcm', '.dicom']
        },
        maxFiles: 1,
        disabled: uploading
    });

    const removeFile = () => {
        setFile(null);
        setPreview(null);
        setStatus('idle');
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setStatus('idle');

        try {
            // Simulation de l'upload et de l'analyse IA
            await new Promise(resolve => setTimeout(resolve, 3000));

            setStatus('success');
            setMessage('La mammographie a été téléchargée et l\'analyse IA a commencé. Vous recevrez une notification dès que les résultats seront prêts.');
        } catch (error) {
            setStatus('error');
            setMessage('Une erreur est survenue lors du téléchargement. Veuillez réessayer.');
        } finally {
            setUploading(false);
        }
    };

    const resetForm = () => {
        setFile(null);
        setPreview(null);
        setStatus('idle');
        setMessage('');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{
                    fontSize: 'var(--text-4xl)',
                    fontWeight: 'var(--font-bold)',
                    color: 'var(--gray-900)',
                    marginBottom: 'var(--space-2)',
                }}>
                    Nouvelle Analyse
                </h1>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--gray-600)' }}>
                    Téléchargez une mammographie pour une analyse instantanée par notre IA
                </p>
            </div>

            <Card>
                {status === 'success' ? (
                    <div className="animate-fadeIn" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            backgroundColor: 'var(--success-100)',
                            color: 'var(--success-600)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto var(--space-6)',
                        }}>
                            <CheckCircle size={48} />
                        </div>
                        <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-4)' }}>
                            Téléchargement Réussi
                        </h2>
                        <p style={{ color: 'var(--gray-600)', marginBottom: 'var(--space-8)', lineHeight: 1.6 }}>
                            {message}
                        </p>
                        <div className="flex justify-center gap-4">
                            <Button onClick={resetForm} variant="outline">
                                Télécharger une autre image
                            </Button>
                            <Button onClick={() => window.location.href = '/results'} variant="primary">
                                Voir mes résultats
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="animate-fadeIn">
                        {/* Dropzone */}
                        {!file ? (
                            <div
                                {...getRootProps()}
                                style={{
                                    border: `2px dashed ${isDragActive ? 'var(--primary-500)' : 'var(--gray-300)'}`,
                                    borderRadius: 'var(--radius-xl)',
                                    padding: 'var(--space-12) var(--space-6)',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    backgroundColor: isDragActive ? 'var(--primary-50)' : 'var(--gray-50)',
                                    transition: 'all var(--transition-base)',
                                    marginBottom: 'var(--space-6)',
                                }}
                            >
                                <input {...getInputProps()} />
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: 'white',
                                    borderRadius: 'var(--radius-lg)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto var(--space-4)',
                                    boxShadow: 'var(--shadow-sm)',
                                    color: 'var(--primary-600)',
                                }}>
                                    <Upload size={32} />
                                </div>
                                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-2)' }}>
                                    {isDragActive ? 'Déposez l\'image ici' : 'Cliquez ou glissez une image ici'}
                                </h3>
                                <p style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)' }}>
                                    Formats supportés: DICOM, PNG, JPG (Max 20MB)
                                </p>
                            </div>
                        ) : (
                            <div style={{ marginBottom: 'var(--space-6)' }}>
                                <div style={{
                                    position: 'relative',
                                    borderRadius: 'var(--radius-xl)',
                                    overflow: 'hidden',
                                    backgroundColor: 'var(--gray-900)',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    minHeight: '300px',
                                    boxShadow: 'var(--shadow-md)',
                                }}>
                                    <img
                                        src={preview!}
                                        alt="Preview"
                                        style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain' }}
                                    />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeFile(); }}
                                        style={{
                                            position: 'absolute',
                                            top: 'var(--space-4)',
                                            right: 'var(--space-4)',
                                            backgroundColor: 'rgba(0,0,0,0.5)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '32px',
                                            height: '32px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            transition: 'background-color 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.8)'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'}
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-4)', padding: '0 var(--space-2)' }}>
                                    <div className="flex items-center gap-3">
                                        <div style={{ color: 'var(--primary-600)' }}><ImageIcon size={24} /></div>
                                        <div>
                                            <p style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-sm)' }}>{file.name}</p>
                                            <p style={{ color: 'var(--gray-500)', fontSize: 'var(--text-xs)' }}>
                                                {(file.size / (1024 * 1024)).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                    <Badge variant="primary">Prêt pour l'analyse</Badge>
                                </div>
                            </div>
                        )}

                        {/* Status Message */}
                        {status === 'error' && (
                            <div style={{
                                backgroundColor: 'var(--error-50)',
                                border: '1px solid var(--error-200)',
                                borderRadius: 'var(--radius-lg)',
                                padding: 'var(--space-4)',
                                marginBottom: 'var(--space-6)',
                                display: 'flex',
                                gap: 'var(--space-3)',
                                color: 'var(--error-700)',
                            }}>
                                <AlertCircle size={20} />
                                <p style={{ fontSize: 'var(--text-sm)' }}>{message}</p>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex justify-end gap-4">
                            <Button
                                onClick={resetForm}
                                variant="outline"
                                disabled={uploading || !file}
                            >
                                Annuler
                            </Button>
                            <Button
                                onClick={handleUpload}
                                variant="primary"
                                disabled={!file || uploading}
                                isLoading={uploading}
                            >
                                Commencer l'analyse
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Info Section */}
            <div className="grid grid-cols-1 md-grid-cols-2 gap-6" style={{ marginTop: 'var(--space-8)' }}>
                <Card>
                    <div className="flex gap-4">
                        <div style={{ color: 'var(--secondary-600)' }}><FileText size={24} /></div>
                        <div>
                            <h4 style={{ fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-1)' }}>Confidentialité</h4>
                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', lineHeight: '1.5' }}>
                                Vos données sont cryptées et traitées selon les normes RGPD et HIPAA les plus strictes.
                            </p>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex gap-4">
                        <div style={{ color: 'var(--primary-600)' }}><ImageIcon size={24} /></div>
                        <div>
                            <h4 style={{ fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-1)' }}>Précision IA</h4>
                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', lineHeight: '1.5' }}>
                                Notre modèle d'IA a été entraîné sur plus de 100,000 cas cliniques validés par des experts.
                            </p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default UploadMammography;
