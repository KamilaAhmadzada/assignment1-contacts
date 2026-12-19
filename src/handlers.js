
const crypto = require('crypto');

const { readAll, writeAll } = require('./storage');
const { validateContact } = require('./validate');
const { sendJson, parseBody } = require('./utils');

const FIELDS = ['name', 'email', 'phone', 'group'];

function pickFields(body) {
    const contact = {};

    for (const field of FIELDS) {
        if (body[field] !== undefined) {
            contact[field] = body[field];
        }
    }

    return contact;
}

// GET all contacts
async function getAllContacts(req, res, url) {
    let contacts = await readAll();

    const group = url.searchParams.get('group');

    if (group) {
        contacts = contacts.filter(
            contact => contact.group.toLowerCase() === group.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: contacts.length,
        data: contacts
    });
}

// GET one contact
async function getContact(req, res, id) {
    const contacts = await readAll();

    const contact = contacts.find(item => item.id === id);

    if (!contact) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    sendJson(res, 200, { data: contact });
}

// POST - Create contact
async function createContact(req, res) {
    const body = await parseBody(req);

    const errors = validateContact(body);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const contacts = await readAll();
    const now = new Date().toISOString();

    const contact = {
        id: crypto.randomUUID(),
        ...pickFields(body),
        createdAt: now,
        updatedAt: now
    };

    contacts.push(contact);

    await writeAll(contacts);

    sendJson(res, 201, { data: contact }, {
        Location: `/api/contacts/${contact.id}`
    });
}

// PUT - Replace a contact
async function updateContact(req, res, id) {
    const contacts = await readAll();

    const index = contacts.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    const body = await parseBody(req);
    const errors = validateContact(body);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const contact = {
        id: contacts[index].id,
        ...pickFields(body),
        createdAt: contacts[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    contacts[index] = contact;

    await writeAll(contacts);

    sendJson(res, 200, { data: contact });
}

// PATCH - Update selected fields
async function patchContact(req, res, id) {
    const contacts = await readAll();

    const index = contacts.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    const body = await parseBody(req);
    const updates = pickFields(body);

    const errors = validateContact(updates, true);

    if (errors.length > 0) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const contact = {
        ...contacts[index],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    contacts[index] = contact;

    await writeAll(contacts);

    sendJson(res, 200, { data: contact });
}

// DELETE - Remove a contact
async function deleteContact(req, res, id) {
    const contacts = await readAll();

    const index = contacts.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    contacts.splice(index, 1);

    await writeAll(contacts);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getAllContacts,
    getContact,
    createContact,
    updateContact,
    patchContact,
    deleteContact
};
