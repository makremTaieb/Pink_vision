import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Heart, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
    const [messages, setMessages] = useState([
        { id: 1, text: "Bonjour ! Je suis l'assistant PinkVision. Comment puis-je vous aider aujourd'hui concernant le cancer du sein ?", isUser: false }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatBoxRef = useRef(null);

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, isUser: true };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Using the proxy defined in vite.config.js
            const response = await axios.post('/api/chat', { message: input });
            const botMsg = {
                id: Date.now() + 1,
                text: response.data.answer || "Désolé, je n'ai pas pu trouver de réponse.",
                isUser: false
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error('Error:', error);
            const errorMsg = {
                id: Date.now() + 1,
                text: "Une erreur est survenue lors de la communication avec le serveur.",
                isUser: false
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="glass-bg-circle"></div>
            <header>
                <div className="logo">
                    <Heart className="heart-icon" size={32} fill="var(--primary)" />
                    <h1>Pink<span>Vision</span></h1>
                </div>
                <p className="subtitle">Votre assistant intelligent sur le cancer du sein</p>
            </header>

            <main className="chat-container">
                <div className="chat-box" ref={chatBoxRef}>
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`message ${msg.isUser ? 'user' : 'bot'}`}
                            >
                                <div className="avatar">{msg.isUser ? 'ME' : 'PV'}</div>
                                <div className="content">{msg.text}</div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="message bot"
                        >
                            <div className="avatar">PV</div>
                            <div className="content">
                                <div className="typing">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                <div className="input-area">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Posez votre question ici..."
                    />
                    <button className="send-btn" onClick={handleSend} disabled={isLoading}>
                        <Send size={20} />
                    </button>
                </div>
            </main>

            <footer>
                <p>Ce chatbot fournit des informations générales et ne remplace pas un avis médical professionnel.</p>
            </footer>
        </div>
    );
}

export default App;
