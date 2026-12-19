
const {
    getAllContacts,
    getContact,
    createContact,
    updateContact,
    patchContact,
    deleteContact
} = require('./handlers');

const { sendJson } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const method = req.method;
    const pathname = url.pathname;

    // API information
    if (pathname === '/' && method === 'GET') {
        return sendJson(res, 200, {
            name: 'Kamila Ahmadzada',
            group: 'SE-2530',
            variant: 8,
            resource: 'Contacts',
            endpoints: [
                'GET /api/contacts',
                'GET /api/contacts/:id',
                'POST /api/contacts',
                'PUT /api/contacts/:id',
                'PATCH /api/contacts/:id',
                'DELETE /api/contacts/:id'
            ]
        });
    }

    const basePath = '/api/contacts';

    if (pathname === basePath) {
        if (method === 'GET') {
            return getAllContacts(req, res, url);
        }

        if (method === 'POST') {
            return createContact(req, res);
        }

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        }, {
            Allow: 'GET, POST'
        });
    }

    const match = pathname.match(/^\/api\/contacts\/([^/]+)$/);

    if (match) {
        const id = decodeURIComponent(match[1]);

        if (method === 'GET') {
            return getContact(req, res, id);
        }

        if (method === 'PUT') {
            return updateContact(req, res, id);
        }

        if (method === 'PATCH') {
            return patchContact(req, res, id);
        }

        if (method === 'DELETE') {
            return deleteContact(req, res, id);
        }

        return sendJson(res, 405, {
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        }, {
            Allow: 'GET, PUT, PATCH, DELETE'
        });
    }

    return sendJson(res, 404, {
        error: {
            status: 404,
            message: 'Route not found'
        }
    });
}

module.exports = router;
