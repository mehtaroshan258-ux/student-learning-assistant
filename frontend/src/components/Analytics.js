import React, { useState, useEffect } from 'react';
import apiService from '../services/api';

const Analytics = ({ token, user }) => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const response = await apiService.getUserAnalytics(token);
            setAnalytics(response.data);
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div style={styles.loading}>Loading analytics...</div>;
    }

    if (!analytics) {
        return <div style={styles.loading}>No analytics data available</div>;
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>📊 Your Analytics</h2>
            
            <div style={styles.statsGrid}>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>❓</span>
                    <div>
                        <div style={styles.statsNumber}>{analytics.stats?.total_questions || 0}</div>
                        <div style={styles.statsLabel}>Total Questions</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📚</span>
                    <div>
                        <div style={styles.statsNumber}>{analytics.stats?.total_uploads || 0}</div>
                        <div style={styles.statsLabel}>Total Uploads</div>
                    </div>
                </div>
                <div style={styles.statsCard}>
                    <span style={styles.statsIcon}>📅</span>
                    <div>
                        <div style={styles.statsNumber}>{analytics.daily?.length || 0}</div>
                        <div style={styles.statsLabel}>Days Active</div>
                    </div>
                </div>
            </div>

            {analytics.actions && analytics.actions.length > 0 && (
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>Activity Breakdown</h3>
                    <div style={styles.activityList}>
                        {analytics.actions.map((action, index) => (
                            <div key={index} style={styles.activityItem}>
                                <span style={styles.activityType}>
                                    {action.action_type === 'question' && '❓ Questions'}
                                    {action.action_type === 'upload' && '📤 Uploads'}
                                    {action.action_type === 'search' && '🔍 Searches'}
                                    {action.action_type === 'view' && '👀 Views'}
                                </span>
                                <span style={styles.activityCount}>{action.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {analytics.daily && analytics.daily.length > 0 && (
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>Last 7 Days Activity</h3>
                    <div style={styles.dailyList}>
                        {analytics.daily.map((day, index) => (
                            <div key={index} style={styles.dailyItem}>
                                <span style={styles.dailyDate}>
                                    {new Date(day.date).toLocaleDateString()}
                                </span>
                                <div style={styles.dailyBar}>
                                    <div style={{
                                        ...styles.dailyFill,
                                        width: `${Math.min((day.count / 10) * 100, 100)}%`
                                    }}></div>
                                </div>
                                <span style={styles.dailyCount}>{day.count}</span>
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
        maxWidth: '1200px',
        margin: '0 auto',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A2332',
        margin: '0 0 24px 0',
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
    },
    statsIcon: {
        fontSize: '32px',
    },
    statsNumber: {
        fontSize: '28px',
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
        fontSize: '18px',
        fontWeight: '600',
        color: '#1A2332',
        margin: '0 0 16px 0',
    },
    activityList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        background: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E8ECF1',
        padding: '16px',
    },
    activityItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 12px',
        borderBottom: '1px solid #F1F4F9',
    },
    activityType: {
        fontSize: '14px',
        color: '#1A2332',
    },
    activityCount: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#4A6CF7',
    },
    dailyList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        background: '#FFFFFF',
        borderRadius: '10px',
        border: '1px solid #E8ECF1',
        padding: '16px',
    },
    dailyItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    dailyDate: {
        fontSize: '13px',
        color: '#64748B',
        minWidth: '100px',
    },
    dailyBar: {
        flex: 1,
        height: '8px',
        background: '#E8ECF1',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    dailyFill: {
        height: '100%',
        background: 'linear-gradient(90deg, #4A6CF7, #667eea)',
        borderRadius: '4px',
        transition: 'width 0.5s',
    },
    dailyCount: {
        fontSize: '13px',
        color: '#1A2332',
        fontWeight: '500',
        minWidth: '30px',
        textAlign: 'right',
    },
    loading: {
        textAlign: 'center',
        padding: '60px',
        color: '#94A3B8',
        fontSize: '16px',
    },
};

export default Analytics;