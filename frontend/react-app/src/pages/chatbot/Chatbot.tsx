import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Heart, Send, User, Bot, Loader2 } from 'lucide-react';
import Card from '../../components/Card';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export default function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Bonjour ! Je suis l'assistant PinkVision. Comment puis-je vous aider aujourd'hui concernant le cancer du sein ?",
            isUser: false,
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatBoxRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: input,
            isUser: true,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Chatbot backend is running on port 8000
            const response = await axios.post('http://localhost:8000/chat', { message: input });

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: response.data.answer || "Désolé, je n'ai pas pu trouver de réponse.",
                isUser: false,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error('Error:', error);
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: "Une erreur est survenue lors de la communication avec le serveur Assistant. Assurez-vous que le service IA est démarré.",
                isUser: false,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, var(--primary-600), var(--secondary-600))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                    <Heart size={28} fill="white" />
                </div>
                <div>
                    <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 'var(--font-bold)', color: 'var(--gray-900)', margin: 0 }}>
                        PinkVision Chatbot
                    </h1>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', margin: 0 }}>
                        Assistant intelligent spécialisé en santé mammaire (RAG System)
                    </p>
                </div>
            </div>

            {/* Chat Container */}
            <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0, border: '1px solid var(--gray-200)' }}>
                {/* Messages Area */}
                <div
                    ref={chatBoxRef}
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: 'var(--space-6)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-4)',
                        background: 'linear-gradient(to bottom, var(--gray-50), white)'
                    }}
                >
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            style={{
                                alignSelf: msg.isUser ? 'flex-end' : 'flex-start',
                                maxWidth: '80%',
                                display: 'flex',
                                flexDirection: msg.isUser ? 'row-reverse' : 'row',
                                gap: 'var(--space-3)',
                                animation: 'fadeIn 0.3s ease-out'
                            }}
                        >
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: msg.isUser ? 'var(--gray-200)' : 'var(--primary-100)',
                                color: msg.isUser ? 'var(--gray-600)' : 'var(--primary-600)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                {msg.isUser ? <User size={18} /> : <Bot size={18} />}
                            </div>
                            <div style={{
                                padding: 'var(--space-3) var(--space-4)',
                                borderRadius: 'var(--radius-xl)',
                                borderTopLeftRadius: !msg.isUser ? '0' : 'var(--radius-xl)',
                                borderTopRightRadius: msg.isUser ? '0' : 'var(--radius-xl)',
                                background: msg.isUser ? 'var(--primary-600)' : 'white',
                                color: msg.isUser ? 'white' : 'var(--gray-800)',
                                boxShadow: 'var(--shadow-sm)',
                                border: msg.isUser ? 'none' : '1px solid var(--gray-200)',
                                fontSize: 'var(--text-md)',
                                lineHeight: '1.6'
                            }}>
                                {msg.text}
                                <div style={{
                                    fontSize: '10px',
                                    marginTop: '4px',
                                    textAlign: msg.isUser ? 'right' : 'left',
                                    opacity: 0.6
                                }}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div style={{ alignSelf: 'flex-start', display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '50%',
                                background: 'var(--primary-100)', color: 'var(--primary-600)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Bot size={18} />
                            </div>
                            <div style={{ padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-xl)', background: 'white', border: '1px solid var(--gray-200)', display: 'flex', gap: '4px' }}>
                                <Loader2 size={18} className="animate-spin" style={{ color: 'var(--primary-600)' }} />
                                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>PinkVision réfléchit...</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div style={{ padding: 'var(--space-4)', borderTop: '1px solid var(--gray-200)', backgroundColor: 'white' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Posez votre question sur le cancer du sein..."
                            style={{
                                flex: 1,
                                padding: 'var(--space-3) var(--space-4)',
                                borderRadius: 'var(--radius-pill)',
                                border: '1px solid var(--gray-300)',
                                outline: 'none',
                                fontSize: 'var(--text-md)',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary-500)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--gray-300)'}
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            style={{
                                width: '48px', height: '48px', borderRadius: '50%',
                                background: 'var(--primary-600)', color: 'white',
                                border: 'none', cursor: 'pointer', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                transition: 'all 0.2s',
                                opacity: (isLoading || !input.trim()) ? 0.6 : 1
                            }}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                    <p style={{ fontSize: '11px', color: 'var(--gray-400)', textAlign: 'center', marginTop: 'var(--space-2)', marginBottom: 0 }}>
                        Cet assistant fournit des informations générales basées sur notre base de connaissances et ne remplace pas une consultation médicale.
                    </p>
                </div>
            </Card>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-spin {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
