import React, { useState, useEffect, useRef } from 'react';
import apiService from '../services/api';

const QuestionChat = ({ token }) => {
    const [question, setQuestion] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [topic, setTopic] = useState('');
    const [practiceQuestions, setPracticeQuestions] = useState([]);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleAsk = async () => {
        if (!question.trim()) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: question,
        };
        setMessages(prev => [...prev, userMessage]);
        setQuestion('');
        setLoading(true);

        try {
            const response = await apiService.askQuestion(question, token);
            if (response.success) {
                const aiMessage = {
                    id: Date.now() + 1,
                    type: 'ai',
                    content: response.data.answer,
                    sources: response.data.sources || [],
                };
                setMessages(prev => [...prev, aiMessage]);
            }
        } catch (error) {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'error',
                content: '❌ Error: ' + error.message,
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleGeneratePractice = async () => {
        if (!topic.trim()) return;

        try {
            setLoading(true);
            const response = await apiService.generatePractice(topic, token);
            if (response.success) {
                setPracticeQuestions(response.data);
            }
        } catch (error) {
            alert('Error generating questions: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.chatSection}>
                <h3 style={styles.title}>💬 Ask Questions</h3>
                
                <div style={styles.messagesContainer}>
                    {messages.length === 0 ? (
                        <div style={styles.emptyState}>
                            <span style={styles.emptyIcon}>🤖</span>
                            <p>Ask any question about your study material!</p>
                            <p style={styles.emptySub}>Try: "Explain OS scheduling" or "What is MERN stack?"</p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} style={{
                                ...styles.message,
                                ...(msg.type === 'user' ? styles.messageUser : styles.messageAi),
                            }}>
                                <div style={styles.messageBubble}>
                                    {msg.type === 'ai' && <span style={styles.aiIcon}>🤖</span>}
                                    <p style={styles.messageText}>{msg.content}</p>
                                    {msg.sources && msg.sources.length > 0 && (
                                        <div style={styles.sources}>
                                            📚 Sources: {msg.sources.map(s => s.title).join(', ')}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                    {loading && (
                        <div style={styles.typingIndicator}>
                            <span>🤖</span>
                            <span>Thinking</span>
                            <span className="dots">...</span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div style={styles.inputContainer}>
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                        placeholder="Type your question here..."
                        style={styles.input}
                    />
                    <button onClick={handleAsk} disabled={loading || !question.trim()} style={styles.sendBtn}>
                        ➤
                    </button>
                </div>
            </div>

            <div style={styles.practiceSection}>
                <h3 style={styles.title}>📝 Practice Questions</h3>
                <div style={styles.practiceInput}>
                    <input
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Enter topic (e.g., OS)"
                        style={styles.practiceInputField}
                    />
                    <button onClick={handleGeneratePractice} disabled={loading || !topic.trim()} style={styles.practiceBtn}>
                        Generate
                    </button>
                </div>

                {practiceQuestions.length > 0 && (
                    <div style={styles.practiceList}>
                        {practiceQuestions.map((q) => (
                            <div key={q.id} style={styles.practiceItem}>
                                <span style={styles.practiceNum}>{q.id}.</span>
                                <span>{q.question}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '20px',
        padding: '24px',
        maxWidth: '1400px',
        margin: '0 auto',
    },
    chatSection: {
        background: '#FFFFFF',
        border: '1px solid #E8ECF1',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        height: '600px',
    },
    practiceSection: {
        background: '#FFFFFF',
        border: '1px solid #E8ECF1',
        borderRadius: '12px',
        padding: '20px',
        height: '600px',
        overflowY: 'auto',
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1A2332',
        margin: '0 0 16px 0',
    },
    messagesContainer: {
        flex: 1,
        overflowY: 'auto',
        padding: '12px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px 20px',
        color: '#94A3B8',
    },
    emptyIcon: {
        fontSize: '48px',
        display: 'block',
        marginBottom: '12px',
    },
    emptySub: {
        fontSize: '14px',
        marginTop: '4px',
    },
    message: {
        display: 'flex',
    },
    messageUser: {
        justifyContent: 'flex-end',
    },
    messageAi: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        padding: '12px 16px',
        borderRadius: '12px',
    },
    messageUserBubble: {
        background: '#4A6CF7',
        color: 'white',
    },
    messageAiBubble: {
        background: '#F8FAFC',
        border: '1px solid #E8ECF1',
    },
    aiIcon: {
        marginRight: '8px',
    },
    messageText: {
        fontSize: '15px',
        lineHeight: '1.6',
        margin: 0,
        whiteSpace: 'pre-wrap',
    },
    sources: {
        fontSize: '12px',
        color: '#94A3B8',
        marginTop: '8px',
        paddingTop: '8px',
        borderTop: '1px solid #E8ECF1',
    },
    typingIndicator: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        color: '#94A3B8',
    },
    inputContainer: {
        display: 'flex',
        gap: '12px',
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #E8ECF1',
    },
    input: {
        flex: 1,
        padding: '10px 14px',
        border: '1px solid #E8ECF1',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
    },
    sendBtn: {
        padding: '10px 20px',
        background: '#4A6CF7',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '18px',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    practiceInput: {
        display: 'flex',
        gap: '8px',
        marginBottom: '16px',
    },
    practiceInputField: {
        flex: 1,
        padding: '8px 12px',
        border: '1px solid #E8ECF1',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
    },
    practiceBtn: {
        padding: '8px 16px',
        background: '#4A6CF7',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    practiceList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    practiceItem: {
        padding: '10px 14px',
        background: '#F8FAFC',
        borderRadius: '8px',
        border: '1px solid #E8ECF1',
        display: 'flex',
        gap: '8px',
        fontSize: '14px',
        color: '#1A2332',
    },
    practiceNum: {
        fontWeight: '600',
        color: '#4A6CF7',
    },
};

export default QuestionChat;