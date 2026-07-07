import React, { useState, useEffect } from 'react';
import apiService from '../services/api';

const Dashboard = ({ token, user }) => {
    const [content, setContent] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedContent, setSelectedContent] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [contentRes, questionsRes] = await Promise.all([
                apiService.getAllContent(token),
                apiService.getMyQuestions(token),
            ]);
            setContent(contentRes.data || []);
            setQuestions(questionsRes.data || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleContentClick = (item) => {
        setSelectedContent(item);
        alert(`📄 ${item.title}\n\n📝 ${item.description}\n\n📚 Subject: ${item.subject || 'N/A'}\n📌 Topic: ${item.topic || 'N/A'}\n📂 Type: ${item.content_type}`);
    };

    if (loading) {
        return <div style={styles.loading}>Loading...</div>;
    }

    const contentStats = {
        total: content.length,
        notes: content.filter(c => c.content_type === 'note').length,
        pdfs: content.filter(c => c.content_type === 'pdf').length,
        assignments: content.filter(c => c.content_type === 'assignment').length,
    };

    const questionStats = {
        total: questions.length,
        answered: questions.filter(q => q.status === 'answered').length,
        pending: questions.filter(q => q.status === 'pending').length,
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>📊 Dashboard</h2>
            <p style={styles.subtitle}>Welcome back, {user?.name}! Here's your learning summary.</p>

            <div style={styles.statsGrid}>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📚</span>
                    <div>
                        <div style={styles.statsNumber}>{contentStats.total}</div>
                        <div style={styles.statsLabel}>Total Content</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📝</span>
                    <div>
                        <div style={styles.statsNumber}>{contentStats.notes}</div>
                        <div style={styles.statsLabel}>Notes</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📄</span>
                    <div>
                        <div style={styles.statsNumber}>{contentStats.pdfs}</div>
                        <div style={styles.statsLabel}>PDFs</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📋</span>
                    <div>
                        <div style={styles.statsNumber}>{contentStats.assignments}</div>
                        <div style={styles.statsLabel}>Assignments</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>❓</span>
                    <div>
                        <div style={styles.statsNumber}>{questionStats.total}</div>
                        <div style={styles.statsLabel}>Questions Asked</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>✅</span>
                    <div>
                        <div style={styles.statsNumber}>{questionStats.answered}</div>
                        <div style={styles.statsLabel}>Answered</div>
                    </div>
                </div>
            </div>

            {content.length > 0 && (
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>📚 Recent Content</h3>
                    <div style={styles.contentGrid}>
                        {content.slice(0, 6).map((item) => (
                            <div 
                                key={item.id} 
                                style={styles.contentCard}
                                onClick={() => handleContentClick(item)}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <div style={styles.contentHeader}>
                                    <span style={styles.contentIcon}>
                                        {item.content_type === 'note' && '📝'}
                                        {item.content_type === 'pdf' && '📄'}
                                        {item.content_type === 'assignment' && '📋'}
                                    </span>
                                    <span style={styles.contentType}>{item.content_type}</span>
                                </div>
                                <h4 style={styles.contentTitle}>{item.title}</h4>
                                <p style={styles.contentDesc}>
                                    {item.description?.substring(0, 80) || 'No description'}...
                                </p>
                                {item.subject && (
                                    <span style={styles.contentSubject}>📚 {item.subject}</span>
                                )}
                                <div style={styles.contentFooter}>
                                    <span style={styles.contentDate}>
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </span>
                                    <span style={styles.contentClick}>Click to view →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {questions.length > 0 && (
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>❓ Recent Questions</h3>
                    <div style={styles.questionList}>
                        {questions.slice(0, 5).map((q) => (
                            <div key={q.id} style={styles.questionItem}>
                                <div style={styles.questionHeader}>
                                    <span style={styles.questionText}>{q.question}</span>
                                    <span style={{
                                        ...styles.questionStatus,
                                        ...(q.status === 'answered' ? styles.statusAnswered : styles.statusPending)
                                    }}>
                                        {q.status === 'answered' ? '✅ Answered' : '⏳ Pending'}
                                    </span>
                                </div>
                                {q.answer && (
                                    <p style={styles.questionAnswer}>💡 {q.answer}</p>
                                )}
                                <span style={styles.questionDate}>
                                    {new Date(q.asked_at).toLocaleDateString()}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: '24px',
        maxWidth: '1400px',
        margin: '0 auto',
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#1A2332',
        margin: '0 0 4px 0',
    },
    subtitle: {
        fontSize: '16px',
        color: '#94A3B8',
        margin: '0 0 24px 0',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '16px',
        marginBottom: '24px',
    },
    statsCard: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '16px',
        background: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E8ECF1',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    },
    statsIcon: {
        fontSize: '32px',
    },
    statsNumber: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A2332',
    },
    statsLabel: {
        fontSize: '12px',
        color: '#94A3B8',
    },
    section: {
        marginBottom: '24px',
    },
    sectionTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#1A2332',
        margin: '0 0 16px 0',
    },
    contentGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px',
    },
    contentCard: {
        padding: '16px',
        background: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E8ECF1',
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    },
    contentHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '8px',
    },
    contentIcon: {
        fontSize: '20px',
    },
    contentType: {
        fontSize: '12px',
        padding: '2px 10px',
        background: '#F0F3FF',
        color: '#4A6CF7',
        borderRadius: '12px',
    },
    contentTitle: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1A2332',
        margin: '0 0 4px 0',
    },
    contentDesc: {
        fontSize: '14px',
        color: '#64748B',
        margin: '0 0 8px 0',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    },
    contentSubject: {
        fontSize: '12px',
        color: '#94A3B8',
        display: 'inline-block',
        padding: '2px 10px',
        background: '#FEF3C7',
        color: '#92400E',
        borderRadius: '12px',
    },
    contentFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '10px',
        paddingTop: '10px',
        borderTop: '1px solid #F1F4F9',
    },
    contentDate: {
        fontSize: '12px',
        color: '#94A3B8',
    },
    contentClick: {
        fontSize: '12px',
        color: '#4A6CF7',
        fontWeight: '500',
    },
    questionList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    questionItem: {
        padding: '16px',
        background: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E8ECF1',
    },
    questionHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
    },
    questionText: {
        fontSize: '15px',
        fontWeight: '500',
        color: '#1A2332',
    },
    questionStatus: {
        fontSize: '12px',
        fontWeight: '500',
        padding: '2px 10px',
        borderRadius: '12px',
    },
    statusAnswered: {
        background: '#DCFCE7',
        color: '#166534',
    },
    statusPending: {
        background: '#FEF3C7',
        color: '#92400E',
    },
    questionAnswer: {
        fontSize: '14px',
        color: '#64748B',
        margin: '8px 0 4px 0',
        padding: '8px 12px',
        background: '#F8FAFC',
        borderRadius: '6px',
    },
    questionDate: {
        fontSize: '12px',
        color: '#94A3B8',
    },
    loading: {
        textAlign: 'center',
        padding: '60px',
        color: '#94A3B8',
        fontSize: '16px',
    },
};

export default Dashboard;