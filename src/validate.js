
const ALLOWED_GROUPS = ['family', 'friends', 'work'];

function validateContact(contact, partial = false) {
    const errors = [];

    const requiredFields = ['name', 'email', 'phone', 'group'];

    // Check required fields
    if (!partial) {
        for (const field of requiredFields) {
            if (
                contact[field] === undefined ||
                contact[field] === null ||
                contact[field] === ''
            ) {
                errors.push(`${field} is required`);
            }
        }
    }

    // Validate name
    if (contact.name !== undefined &&
        (typeof contact.name !== 'string' || contact.name.trim() === '')) {
        errors.push('name must be a non-empty string');
    }

    // Validate email
    if (contact.email !== undefined &&
        (typeof contact.email !== 'string' || !contact.email.includes('@'))) {
        errors.push('email must be a string containing @');
    }

    // Validate phone
    if (contact.phone !== undefined &&
        (typeof contact.phone !== 'string' || contact.phone.trim() === '')) {
        errors.push('phone must be a non-empty string');
    }

    // Validate group
    if (contact.group !== undefined &&
        !ALLOWED_GROUPS.includes(contact.group)) {
        errors.push('group must be one of: family, friends, work');
    }

    return errors;
}

module.exports = { validateContact };
