
function sendJson(res, statusCode, data, headers = {}) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const parsed = JSON.parse(body);

                if (
                    parsed === null ||
                    typeof parsed !== 'object' ||
                    Array.isArray(parsed)
                ) {
                    const error = new Error(
                        'Request body must be a JSON object'
                    );
                    error.statusCode = 400;
                    reject(error);
                    return;
                }

                resolve(parsed);
            } catch (error) {
                const invalidError = new Error('Invalid JSON');
                invalidError.statusCode = 400;
                reject(invalidError);
            }
        });

        req.on('error', reject);
    });
}

module.exports = {
    sendJson,
    parseBody
};
