import React, { useState } from 'react';
import apiService from '../services/api';

const ContentUpload = ({ token, onUploadSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        content_type: 'note',
        subject: '',
        topic: '',
    });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.title || !formData.content_type) {
            setMessage('❌ Title and content type are required');
            return;
        }

        const uploadData = new FormData();
        uploadData.append('title', formData.title);
        uploadData.append('description', formData.description);
        uploadData.append('content_type', formData.content_type);
        uploadData.append('subject', formData.subject);
        uploadData.append('topic', formData.topic);
        if (file) {
            uploadData.append('file', file);
        }

        try {
            setLoading(true);
            const response = await apiService.uploadContent(uploadData, token);
            if (response.success) {
                setMessage('✅ Content uploaded successfully!');
                setFormData({
                    title: '',
                    description: '',
                    content_type: 'note',
                    subject: '',
                    topic: '',
                });
                setFile(null);
                if (onUploadSuccess) onUploadSuccess();
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('❌ ' + response.error);
            }
        } catch (error) {
            setMessage('❌ Upload failed: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h3 style={styles.title}>📤 Upload Content</h3>
            
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formRow}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter content title"
                            style={styles.input}
                            required
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Content Type *</label>
                        <select
                            name="content_type"
                            value={formData.content_type}
                            onChange={handleChange}
                            style={styles.select}
                        >
                            <option value="note">Note</option>
                            <option value="pdf">PDF</option>
                            <option value="assignment">Assignment</option>
                        </select>
                    </div>
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                        rows={2}
                        style={styles.textarea}
                    />
                </div>

                <div style={styles.formRow}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="e.g., Operating System"
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Topic</label>
                        <input
                            type="text"
                            name="topic"
                            value={formData.topic}
                            onChange={handleChange}
                            placeholder="e.g., Scheduling"
                            style={styles.input}
                        />
                    </div>
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>File (Optional)</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        accept=".pdf,.txt"
                        style={styles.fileInput}
                    />
                    <span style={styles.hint}>📌 Supported: PDF, Text files</span>
                </div>

                {message && (
                    <div style={{
                        ...styles.message,
                        ...(message.includes('✅') ? styles.messageSuccess : styles.messageError)
                    }}>
                        {message}
                    </div>
                )}

                <button type="submit" disabled={loading} style={styles.submitBtn}>
                    {loading ? '⏳ Uploading...' : '📤 Upload Content'}
                </button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        background: '#FFFFFF',
        border: '1px solid #E8ECF1',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '20px',
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1A2332',
        margin: '0 0 16px 0',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    formRow: {
        display: 'flex',
        gap: '12px',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        flex: 1,
    },
    label: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#1A2332',
    },
    input: {
        padding: '8px 12px',
        border: '1px solid #E8ECF1',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
    },
    select: {
        padding: '8px 12px',
        border: '1px solid #E8ECF1',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
        background: 'white',
    },
    textarea: {
        padding: '8px 12px',
        border: '1px solid #E8ECF1',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        fontFamily: 'inherit',
        resize: 'vertical',
    },
    fileInput: {
        padding: '6px',
    },
    hint: {
        fontSize: '12px',
        color: '#94A3B8',
    },
    submitBtn: {
        padding: '10px 20px',
        background: '#4A6CF7',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    message: {
        padding: '8px 12px',
        borderRadius: '6px',
        fontSize: '14px',
    },
    messageSuccess: {
        background: '#F0FDF4',
        color: '#22C55E',
        border: '1px solid #BBF7D0',
    },
    messageError: {
        background: '#FEF2F2',
        color: '#EF4444',
        border: '1px solid #FECACA',
    },
};

export default ContentUpload;