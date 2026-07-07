import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ContentUpload from './components/ContentUpload';
import QuestionChat from './components/QuestionChat';
import Analytics from './components/Analytics';
import apiService from './services/api';

const App = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(false);
    const [showRegisterSuccess, setShowRegisterSuccess] = useState(false);

    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        if (savedToken) {
            setToken(savedToken);
            fetchUser(savedToken);
        }
    }, []);

    const fetchUser = async (authToken) => {
        try {
            const response = await apiService.getCurrentUser(authToken);
            if (response.success) {
                setUser(response.data);
            } else {
                localStorage.removeItem('token');
                setToken(null);
                setIsLogin(true);
            }
        } catch (error) {
            localStorage.removeItem('token');
            setToken(null);
            setIsLogin(true);
        }
    };

    const handleLogin = async (email, password) => {
        setLoading(true);
        try {
            const response = await apiService.login({ email, password });
            if (response.success) {
                setToken(response.data.token);
                setUser(response.data);
                localStorage.setItem('token', response.data.token);
                setActiveTab('dashboard');
                setShowRegisterSuccess(false);
            } else {
                alert('Login failed: ' + response.error);
            }
        } catch (error) {
            alert('Login error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (userData) => {
        setLoading(true);
        try {
            const response = await apiService.register(userData);
            if (response.success) {
                // ✅ Register success - Show success message and switch to login
                setShowRegisterSuccess(true);
                setIsLogin(true);
                alert('✅ Registration successful! Please login with your credentials.');
            } else {
                alert('Registration failed: ' + response.error);
            }
        } catch (error) {
            alert('Registration error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setActiveTab('dashboard');
        setIsLogin(true);
    };

    if (!token || !user) {
        return (
            <div style={styles.authContainer}>
                {isLogin ? (
                    <Login
                        onLogin={handleLogin}
                        switchToRegister={() => {
                            setIsLogin(false);
                            setShowRegisterSuccess(false);
                        }}
                        loading={loading}
                    />
                ) : (
                    <Register
                        onRegister={handleRegister}
                        switchToLogin={() => {
                            setIsLogin(true);
                            setShowRegisterSuccess(false);
                        }}
                        loading={loading}
                    />
                )}
            </div>
        );
    }

    const isAdmin = user?.role === 'admin';

    return (
        <div style={styles.app}>
            <Navbar
                user={user}
                onLogout={handleLogout}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isAdmin={isAdmin}
            />
            <div style={styles.content}>
                {activeTab === 'dashboard' && (
                    <Dashboard token={token} user={user} />
                )}
                {activeTab === 'upload' && isAdmin && (
                    <ContentUpload token={token} onUploadSuccess={() => {}} />
                )}
                {activeTab === 'chat' && (
                    <QuestionChat token={token} />
                )}
                {activeTab === 'analytics' && (
                    <Analytics token={token} user={user} />
                )}
                {activeTab === 'mycontent' && !isAdmin && (
                    <StudentContent token={token} user={user} />
                )}
            </div>
        </div>
    );
};

const StudentContent = ({ token, user }) => {
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContent();
    }, []);

    const fetchContent = async () => {
        try {
            const response = await apiService.getAllContent(token);
            setContent(response.data || []);
        } catch (error) {
            console.error('Error fetching content:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;

    return (
        <div style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px' }}>📚 My Learning Materials</h2>
            {content.length === 0 ? (
                <p style={{ color: '#94A3B8' }}>No content available yet. Admin will upload soon!</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                    {content.map(item => (
                        <div key={item.id} style={{ background: 'white', padding: '16px', borderRadius: '10px', border: '1px solid #E8ECF1' }}>
                            <h4 style={{ margin: '0 0 8px 0' }}>{item.title}</h4>
                            <p style={{ color: '#64748B', fontSize: '14px' }}>{item.description}</p>
                            <span style={{ display: 'inline-block', marginTop: '8px', padding: '2px 10px', background: '#F0F3FF', color: '#4A6CF7', borderRadius: '12px', fontSize: '12px' }}>
                                {item.content_type}
                            </span>
                            {item.subject && (
                                <span style={{ display: 'inline-block', marginTop: '8px', marginLeft: '8px', padding: '2px 10px', background: '#FEF3C7', color: '#92400E', borderRadius: '12px', fontSize: '12px' }}>
                                    📚 {item.subject}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const styles = {
    authContainer: {
        minHeight: '100vh',
        background: '#F8FAFC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    app: {
        minHeight: '100vh',
        background: '#F8FAFC',
    },
    content: {
        padding: '20px',
        maxWidth: '1400px',
        margin: '0 auto',
    },
};

export default App;