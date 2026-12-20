
const http = require('http');
const router = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const startTime = Date.now();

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
            const statusCode = error.statusCode || 500;

            sendJson(res, statusCode, {
                error: {
                    status: statusCode,
                    message: statusCode === 400
                        ? error.message
                        : 'Internal server error'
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
