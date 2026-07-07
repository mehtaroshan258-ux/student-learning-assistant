const ContentModel = require('../models/contentModel');

class AIService {
    static async answerQuestion(question, contentIds = []) {
        try {
            console.log('🤖 AI Processing question:', question);
            
            let relevantContent = [];
            
            if (contentIds.length > 0) {
                for (const id of contentIds) {
                    const content = await ContentModel.getContentById(id);
                    if (content) relevantContent.push(content);
                }
            } else {
                const keywords = question.split(' ').filter(w => w.length > 3);
                for (const keyword of keywords) {
                    const results = await ContentModel.searchContent(keyword);
                    relevantContent = [...relevantContent, ...results];
                }
                const seen = new Set();
                relevantContent = relevantContent.filter(item => {
                    if (seen.has(item.id)) return false;
                    seen.add(item.id);
                    return true;
                });
            }
            
            let answer = '';
            
            if (relevantContent.length === 0) {
                return {
                    answer: "I couldn't find any relevant content to answer your question. Please try rephrasing or upload more study material.",
                    sources: []
                };
            }
            
            const context = relevantContent.slice(0, 3).map(c => {
                return `📚 ${c.title}\n${c.full_text || c.description || ''}`;
            }).join('\n\n');
                        answer = this.generateAnswer(context, question);
            
            return {
                answer: answer,
                sources: relevantContent.slice(0, 3).map(c => ({
                    id: c.id,
                    title: c.title,
                    type: c.content_type
                }))
            };
        } catch (error) {
            console.error('❌ AI Error:', error);
            return {
                answer: "I encountered an error while processing your question. Please try again.",
                sources: []
            };
        }
    }

    static generateAnswer(context, question) {
        const keywords = question.toLowerCase().split(' ').filter(w => w.length > 3);
        
        const sentences = context.split(/[.!?]+/);
        let answerSentences = [];
        
        for (const sentence of sentences) {
            const sentenceLower = sentence.toLowerCase();
            const matchCount = keywords.filter(k => sentenceLower.includes(k)).length;
            if (matchCount > 0) {
                answerSentences.push({
                    text: sentence.trim(),
                    score: matchCount
                });
            }
        }

        answerSentences.sort((a, b) => b.score - a.score);
        const topSentences = answerSentences.slice(0, 3);
        
        if (topSentences.length === 0) {
            return "Based on the available content, I couldn't find a specific answer to your question. Could you please rephrase or ask about something else?";
        }
        
        let answer = "📝 Based on the study material:\n\n";
        topSentences.forEach((s, i) => {
            answer += `${i + 1}. ${s.text}\n`;
        });
        
        return answer;
    }

    static async generatePracticeQuestions(topic, count = 5) {
        const questions = [
            `What are the key concepts of ${topic}?`,
            `Explain the importance of ${topic} in modern education.`,
            `How does ${topic} relate to real-world applications?`,
            `What are the best practices for learning ${topic}?`,
            `Describe the main challenges in ${topic}.`,
            `What are the future trends in ${topic}?`,
            `How can ${topic} be applied in daily life?`,
            `What are the prerequisites for studying ${topic}?`
        ];
        
        const shuffled = questions.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, count);
        
        return selected.map((q, i) => ({
            id: i + 1,
            question: q,
            topic: topic
        }));
    }

    static async summarizeContent(contentId) {
        try {
            const content = await ContentModel.getContentById(contentId);
            if (!content) {
                return { summary: "Content not found." };
            }
            
            const text = content.full_text || content.description || '';
            const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
            
            if (sentences.length === 0) {
                return { summary: "No content to summarize." };
            }
            
            // Take first 3 sentences for summary
            const summary = sentences.slice(0, 3).join('. ') + '.';
            
            return {
                summary: summary,
                title: content.title,
                type: content.content_type
            };
        } catch (error) {
            return { summary: "Failed to summarize content." };
        }
    }
}

module.exports = AIService;