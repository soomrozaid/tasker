require('dotenv').config();
const http = require('http');
const https = require('https');

const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;

if (!CLAUDE_API_KEY) {
    console.error('❌ Error: CLAUDE_API_KEY not found in .env file');
    console.error('   Please create a .env file with your Claude API key:');
    console.error('   CLAUDE_API_KEY=your-api-key-here');
    process.exit(1);
}

const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/api/suggest-tasks') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const { projectName, projectDescription } = JSON.parse(body);

                const prompt = `I'm planning a project called "${projectName}".

Description: ${projectDescription}

Please suggest 5-7 concrete, actionable tasks that would help accomplish this project. For each task, provide:
1. The task description (specific, actionable, single clear objective, realistic in scope)
2. Acceptance criteria (how we'll know the task is complete - be specific and measurable)

You MUST format your response EXACTLY like this example - no numbering, no extra text:

TASK: Set up project repository and development environment
CRITERIA: Repository created on GitHub with README, .gitignore configured, all team members have clone access, and local dev environment runs without errors

TASK: Design database schema for user authentication
CRITERIA: Entity-relationship diagram created, all tables and relationships documented, schema reviewed by team, and migration scripts written

Now provide 5-7 tasks for this project in the same format:`;

                const postData = JSON.stringify({
                    model: 'claude-sonnet-4-5-20250929',
                    max_tokens: 2048,
                    messages: [{
                        role: 'user',
                        content: prompt
                    }]
                });

                const options = {
                    hostname: 'api.anthropic.com',
                    path: '/v1/messages',
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-api-key': CLAUDE_API_KEY,
                        'anthropic-version': '2023-06-01',
                        'Content-Length': Buffer.byteLength(postData)
                    }
                };

                const apiReq = https.request(options, (apiRes) => {
                    let data = '';

                    apiRes.on('data', (chunk) => {
                        data += chunk;
                    });

                    apiRes.on('end', () => {
                        try {
                            console.log('API Response Status:', apiRes.statusCode);
                            console.log('API Response Data:', data);

                            const jsonData = JSON.parse(data);

                            if (apiRes.statusCode !== 200) {
                                console.error('API Error Response:', jsonData);
                                throw new Error(jsonData.error?.message || `API Error: ${apiRes.statusCode}`);
                            }

                            res.writeHead(200, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ response: jsonData.content[0].text }));
                        } catch (err) {
                            console.error('Error processing API response:', err);
                            res.writeHead(500, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ error: err.message }));
                        }
                    });
                });

                apiReq.on('error', (error) => {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: error.message }));
                });

                apiReq.write(postData);
                apiReq.end();
            } catch (error) {
                console.error('Error:', error);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: error.message }));
            }
        });
    } else {
        res.writeHead(404);
        res.end();
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`\n✅ Tasker API server running at http://localhost:${PORT}`);
    console.log(`   Open index.html in your browser to use the app\n`);
});
