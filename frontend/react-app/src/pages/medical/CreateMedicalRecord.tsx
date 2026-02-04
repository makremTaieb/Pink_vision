import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FilePlus, Upload, FileText, X, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function CreateMedicalRecord() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        setFiles(prev => [...prev, ...acceptedFiles]);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png'],
            'application/pdf': ['.pdf']
        }
    });

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Mock save
        setTimeout(() => {
            setIsSaving(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 3000);
        }, 1500);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)', marginBottom: 'var(--space-2)' }}>
                    Nouveau Dossier Médical
                </h1>
                <p style={{ fontSize: 'var(--text-lg)', color: 'var(--gray-600)' }}>
                    Créez un nouveau dossier et ajoutez des documents ou résultats d'examens.
                </p>
            </div>

            <Card>
                <form onSubmit={handleSave}>
                    <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                        <label className="form-label">Titre du Dossier / Type d'Examen</label>
                        <input
                            type="text"
                            className="form-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Ex: Résultats Biopsie - Janvier 2024"
                            required
                        />
                    </div>

                    <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                        <label className="form-label">Observations / Notes Médicales</label>
                        <textarea
                            className="form-input"
                            style={{ minHeight: '150px' }}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Rédigez vos notes ici..."
                        ></textarea>
                    </div>

                    <div className="form-group" style={{ marginBottom: 'var(--space-8)' }}>
                        <label className="form-label">Documents & Images (Drag & Drop)</label>
                        <div
                            {...getRootProps()}
                            style={{
                                border: '2px dashed var(--gray-300)',
                                borderRadius: 'var(--radius-xl)',
                                padding: 'var(--space-10)',
                                textAlign: 'center',
                                backgroundColor: isDragActive ? 'var(--primary-50)' : 'var(--gray-50)',
                                borderColor: isDragActive ? 'var(--primary-400)' : 'var(--gray-300)',
                                transition: 'all 0.2s',
                                cursor: 'pointer'
                            }}
                        >
                            <input {...getInputProps()} />
                            <div style={{
                                width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'white',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)',
                                boxShadow: 'var(--shadow-sm)', color: 'var(--primary-600)'
                            }}>
                                <Upload size={32} />
                            </div>
                            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', marginBottom: 'var(--space-1)' }}>
                                {isDragActive ? 'Déposez les fichiers ici' : 'Cliquez ou glissez des fichiers'}
                            </h3>
                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>
                                Supporte les images (JPG, PNG) et les documents PDF
                            </p>
                        </div>

                        {files.length > 0 && (
                            <div style={{ marginTop: 'var(--space-6)', display: 'grid', gap: 'var(--space-3)' }}>
                                {files.map((file, index) => (
                                    <div key={index} style={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'between',
                                        padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)',
                                        backgroundColor: 'white', border: '1px solid var(--gray-200)'
                                    }}>
                                        <div className="flex items-center gap-3" style={{ flex: 1 }}>
                                            <FileText size={20} color="var(--primary-600)" />
                                            <div>
                                                <p style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-bold)' }}>{file.name}</p>
                                                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{(file.size / 1024).toFixed(1)} KB</p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeFile(index)}
                                            style={{ color: 'var(--error-500)', background: 'none', border: 'none', cursor: 'pointer' }}
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex gap-4">
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            style={{ flex: 1 }}
                            isLoading={isSaving}
                            disabled={isSuccess}
                        >
                            <div className="flex items-center justify-center gap-2">
                                {isSuccess ? <CheckCircle size={20} /> : <FilePlus size={20} />}
                                <span>{isSuccess ? 'Enregistré !' : 'Créer le Dossier'}</span>
                            </div>
                        </Button>
                        <Button type="button" variant="outline" size="lg" onClick={() => window.history.back()}>
                            Annuler
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
