
const http = require('http');
const router = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();

    // Log every completed request
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const timestamp = new Date().toISOString();

        console.log(
            `[${timestamp}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error('Server error:', error.message);

        if (!res.headersSent) {
            sendJson(res, 500, {
                error: {
                    status: 500,
                    message: 'Internal server error'
                }
            });
        } else if (!res.writableEnded) {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
