
const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'contacts.json');

// Read all contacts from the JSON file
async function readAll() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(DATA_FILE, '[]', 'utf8');
            return [];
        }

        throw error;
    }
}

// Save contacts to the JSON file
async function writeAll(contacts) {
    await fs.writeFile(
        DATA_FILE,
        JSON.stringify(contacts, null, 2),
        'utf8'
    );
}

module.exports = {
    readAll,
    writeAll
};
