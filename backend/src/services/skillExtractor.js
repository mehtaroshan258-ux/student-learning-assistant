class SkillExtractor {
    static getSkillList() {
        return [
            'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Go', 'TypeScript',
            'HTML', 'CSS', 'SQL', 'NoSQL', 'GraphQL',
            
            'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js', 'Django', 'Flask', 'Spring Boot',
            'Next.js', 'Nuxt.js', 'Svelte', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Material-UI',
            
            'MongoDB', 'MySQL', 'PostgreSQL', 'Oracle', 'SQLite', 'Redis', 'Cassandra', 'DynamoDB',
            'Elasticsearch', 'Firebase',
            
            'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub', 'GitLab',
            'CI/CD', 'Terraform', 'Ansible',
            
            'REST API', 'GraphQL', 'WebSocket', 'OAuth', 'JWT', 'Microservices',
            'Serverless', 'Lambda', 'S3', 'EC2', 'RDS',
            
            'Communication', 'Teamwork', 'Problem Solving', 'Leadership', 'Time Management',
            'Critical Thinking', 'Creativity', 'Adaptability', 'Collaboration',
            
            'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Pandas', 'NumPy',
            'TensorFlow', 'PyTorch', 'Scikit-learn',
            
            'Unit Testing', 'Integration Testing', 'Jest', 'Mocha', 'Chai', 'Selenium',
            
            'Agile', 'Scrum', 'Kanban', 'Waterfall', 'DevOps', 'TDD', 'BDD'
        ];
    }

    static extractSkills(text) {
        const skills = this.getSkillList();
        const foundSkills = [];
        const textLower = text.toLowerCase();

        for (const skill of skills) {
            const skillLower = skill.toLowerCase();
            const regex = new RegExp(`\\b${skillLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
            if (regex.test(textLower) || textLower.includes(skillLower)) {
                foundSkills.push(skill);
            }
        }

        return [...new Set(foundSkills)];
    }

    static extractExperience(text) {
        const patterns = [
            /(\d+)\s*\+\s*years?/i,
            /(\d+)\s*years?\s*of\s*experience/i,
            /(\d+)\s*years?\s*experience/i,
            /experience\s*[:]\s*(\d+)\s*years?/i,
            /(\d+)\s*\+\s*yr/i,
            /(\d+)\s*yr\s*exp/i,
        ];

        for (const pattern of patterns) {
            const match = text.match(pattern);
            if (match) {
                return parseFloat(match[1]);
            }
        }
        return 0;
    }

    static extractEducation(text) {
        const educationKeywords = ['B.Tech', 'B.E', 'B.Sc', 'M.Tech', 'M.E', 'M.Sc', 'MBA', 'PhD', 'BCA', 'MCA'];
        const foundEducation = [];
        const textLower = text.toLowerCase();

        for (const edu of educationKeywords) {
            if (textLower.includes(edu.toLowerCase())) {
                foundEducation.push(edu);
            }
        }

        return foundEducation.length > 0 ? foundEducation.join(', ') : 'Not specified';
    }
}

module.exports = SkillExtractor;