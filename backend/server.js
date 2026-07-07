const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log('\n✅ Student Learning Assistant Server Started!');
    console.log(`📁 Health: http://localhost:${PORT}/health`);
    console.log(`🔐 Auth: http://localhost:${PORT}/api/auth`);
    console.log(`📚 Content: http://localhost:${PORT}/api/content`);
    console.log(`❓ Questions: http://localhost:${PORT}/api/questions`);
    console.log(`📊 Analytics: http://localhost:${PORT}/api/analytics`);
    console.log(`🔹 Server running on port ${PORT}\n`);
});