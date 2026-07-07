import React from 'react';

const Navbar = ({ user, onLogout, activeTab, setActiveTab, isAdmin }) => {
    return (
        <nav style={styles.nav}>
            <div style={styles.navLeft}>
                <span style={styles.logo}>📚 Learning Assistant</span>
                <span style={{
                    ...styles.roleBadge,
                    ...(isAdmin ? styles.roleBadgeAdmin : styles.roleBadgeStudent)
                }}>
                    {isAdmin ? '🔑 Admin' : '🎓 Student'}
                </span>
            </div>

            <div style={styles.navCenter}>
                <button
                    onClick={() => setActiveTab('dashboard')}
                    style={{ ...styles.navBtn, ...(activeTab === 'dashboard' ? styles.navBtnActive : {}) }}
                >
                    📊 Dashboard
                </button>
                
                {isAdmin ? (
                    // 👑 Admin Menu
                    <>
                        <button
                            onClick={() => setActiveTab('upload')}
                            style={{ ...styles.navBtn, ...(activeTab === 'upload' ? styles.navBtnActive : {}) }}
                        >
                            📤 Upload Content
                        </button>
                        <button
                            onClick={() => setActiveTab('chat')}
                            style={{ ...styles.navBtn, ...(activeTab === 'chat' ? styles.navBtnActive : {}) }}
                        >
                            💬 Questions
                        </button>
                        <button
                            onClick={() => setActiveTab('analytics')}
                            style={{ ...styles.navBtn, ...(activeTab === 'analytics' ? styles.navBtnActive : {}) }}
                        >
                            📊 Analytics
                        </button>
                    </>
                ) : (
                    // 🎓 Student Menu
                    <>
                        <button
                            onClick={() => setActiveTab('mycontent')}
                            style={{ ...styles.navBtn, ...(activeTab === 'mycontent' ? styles.navBtnActive : {}) }}
                        >
                            📚 My Content
                        </button>
                        <button
                            onClick={() => setActiveTab('chat')}
                            style={{ ...styles.navBtn, ...(activeTab === 'chat' ? styles.navBtnActive : {}) }}
                        >
                            💬 Ask AI
                        </button>
                        <button
                            onClick={() => setActiveTab('analytics')}
                            style={{ ...styles.navBtn, ...(activeTab === 'analytics' ? styles.navBtnActive : {}) }}
                        >
                            📊 Progress
                        </button>
                    </>
                )}
            </div>

            <div style={styles.navRight}>
                <span style={styles.userName}>👤 {user?.name}</span>
                <button onClick={onLogout} style={styles.logoutBtn}>
                    Logout
                </button>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 24px',
        background: '#FFFFFF',
        borderBottom: '1px solid #E8ECF1',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        flexWrap: 'wrap',
        gap: '12px',
    },
    navLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    logo: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#1A2332',
    },
    roleBadge: {
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '500',
    },
    roleBadgeAdmin: {
        background: '#FEF3C7',
        color: '#92400E',
    },
    roleBadgeStudent: {
        background: '#DCFCE7',
        color: '#166534',
    },
    navCenter: {
        display: 'flex',
        gap: '4px',
        flexWrap: 'wrap',
    },
    navBtn: {
        padding: '8px 16px',
        background: 'none',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#94A3B8',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    navBtnActive: {
        background: '#F0F3FF',
        color: '#4A6CF7',
    },
    navRight: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    userName: {
        fontSize: '14px',
        color: '#1A2332',
    },
    logoutBtn: {
        padding: '6px 16px',
        background: '#FEF2F2',
        color: '#EF4444',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
};

export default Navbar;