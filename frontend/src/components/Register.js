import React, { useState } from 'react';

const Register = ({ onRegister, switchToLogin, loading }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password) {
            setError('Please fill all fields');
            return;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        await onRegister(formData);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.logo}>📚</div>
                <h2 style={styles.title}>Create Account</h2>
                <p style={styles.subtitle}>Join the learning community</p>
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password (min 6 characters)"
                            style={styles.input}
                            required
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Role</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            style={styles.select}
                        >
                            <option value="student">🎓 Student</option>
                            <option value="admin">🔑 Admin</option>
                        </select>
                    </div>

                    {error && <div style={styles.error}>{error}</div>}

                    <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? '⏳ Creating...' : 'Create Account'}
                    </button>
                </form>

                <p style={styles.switchText}>
                    Already have an account?{' '}
                    <button onClick={switchToLogin} style={styles.switchBtn}>
                        Login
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
    select: {
        padding: '12px 16px',
        border: '1px solid #E8ECF1',
        borderRadius: '10px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
        background: 'white',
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

export default Register;