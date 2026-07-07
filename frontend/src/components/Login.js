import React, { useState } from 'react';

const Login = ({ onLogin, switchToRegister, loading }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill all fields');
            return;
        }

        setError('');
        await onLogin(email, password);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.logo}>📚</div>
                <h2 style={styles.title}>Student Learning Assistant</h2>
                <p style={styles.subtitle}>Login to continue learning</p>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            style={styles.input}
                            required
                        />
                    </div>

                    {error && <div style={styles.error}>{error}</div>}

                    <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? '⏳ Logging in...' : 'Login'}
                    </button>
                </form>

                <p style={styles.switchText}>
                    Don't have an account?{' '}
                    <button onClick={switchToRegister} style={styles.switchBtn}>
                        Register
                    </button>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        width: '100%',
        minHeight: '100vh',
    },
    card: {
        background: '#FFFFFF',
        borderRadius: '16px',
        padding: '48px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        border: '1px solid #E8ECF1',
    },
    logo: {
        fontSize: '48px',
        textAlign: 'center',
        marginBottom: '12px',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#1A2332',
        textAlign: 'center',
        margin: '0 0 4px 0',
    },
    subtitle: {
        fontSize: '14px',
        color: '#94A3B8',
        textAlign: 'center',
        margin: '0 0 28px 0',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    label: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#1A2332',
    },
    input: {
        padding: '12px 16px',
        border: '1px solid #E8ECF1',
        borderRadius: '10px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
        transition: 'border-color 0.2s',
    },
    button: {
        padding: '14px',
        background: '#4A6CF7',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'background 0.2s',
        marginTop: '8px',
    },
    error: {
        padding: '10px 14px',
        background: '#FEF2F2',
        color: '#EF4444',
        borderRadius: '8px',
        fontSize: '14px',
        border: '1px solid #FECACA',
    },
    switchText: {
        fontSize: '14px',
        color: '#94A3B8',
        textAlign: 'center',
        marginTop: '20px',
    },
    switchBtn: {
        background: 'none',
        border: 'none',
        color: '#4A6CF7',
        fontWeight: '600',
        cursor: 'pointer',
        fontSize: '14px',
        padding: '0 4px',
    },
};

export default Login;