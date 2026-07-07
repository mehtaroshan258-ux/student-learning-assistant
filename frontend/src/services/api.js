const API_BASE_URL = 'http://localhost:5004/api';

const apiService = {
    register: async (userData) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData),
        });
        return response.json();
    },

    login: async (credentials) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        return response.json();
    },

    getCurrentUser: async (token) => {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });
        return response.json();
    },

    uploadContent: async (formData, token) => {
        const response = await fetch(`${API_BASE_URL}/content`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData,
        });
        return response.json();
    },

    getAllContent: async (token) => {
        const response = await fetch(`${API_BASE_URL}/content`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });
        return response.json();
    },

    searchContent: async (query, token) => {
        const response = await fetch(`${API_BASE_URL}/content/search?q=${encodeURIComponent(query)}`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });
        return response.json();
    },

    askQuestion: async (question, token) => {
        const response = await fetch(`${API_BASE_URL}/questions/ask`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ question }),
        });
        return response.json();
    },

    getMyQuestions: async (token) => {
        const response = await fetch(`${API_BASE_URL}/questions/my`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });
        return response.json();
    },

    generatePractice: async (topic, token) => {
        const response = await fetch(`${API_BASE_URL}/questions/practice`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ topic, count: 5 }),
        });
        return response.json();
    },

    getUserAnalytics: async (token) => {
        const response = await fetch(`${API_BASE_URL}/analytics/me`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });
        return response.json();
    },
};

export default apiService;