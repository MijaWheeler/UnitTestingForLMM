const MAX_EMAIL_LENGTH = 254;
const MAX_LOCAL_PART_LENGTH = 64;
const MAX_DOMAIN_LENGTH = 253;
const MIN_DOMAIN_LABELS = 2;
const MAX_DOMAIN_LABEL_LENGTH = 63;
const ALLOWED_LOCAL_SPECIAL_CHARACTERS = "!#$%&'*+/=?^_`{|}~-";

function isAsciiAlphaNumeric(character: string): boolean {
    const lowercaseCharacter = character.toLowerCase();
    return (lowercaseCharacter >= 'a' && lowercaseCharacter <= 'z')
        || (character >= '0' && character <= '9');
}

/**
 * Implement this function to check if the given string is a valid email address.
 * @param email - The email string to validate.
 * @returns True if valid email, false otherwise.
 */
export function isValidEmail(email: string): boolean {
    const atIndex = email.indexOf('@');
    if (
        email.length > MAX_EMAIL_LENGTH
        || atIndex <= 0
        || atIndex !== email.lastIndexOf('@')
    ) {
        return false;
    }

    const localPart = email.slice(0, atIndex);
    const domain = email.slice(atIndex + 1);
    if (localPart.length > MAX_LOCAL_PART_LENGTH || domain.length > MAX_DOMAIN_LENGTH) {
        return false;
    }

    const localAtoms = localPart.split('.');
    if (!localAtoms.every(atom => {
        return atom.length > 0
            && [...atom].every(character => {
                return isAsciiAlphaNumeric(character)
                    || ALLOWED_LOCAL_SPECIAL_CHARACTERS.includes(character);
            });
    })) {
        return false;
    }

    const labels = domain.split('.');
    return labels.length >= MIN_DOMAIN_LABELS
        && labels.every(label => {
            if (
                label.length === 0
                || label.length > MAX_DOMAIN_LABEL_LENGTH
                || label.startsWith('-')
                || label.endsWith('-')
            ) {
                return false;
            }

            return [...label].every(character => {
                return character === '-' || isAsciiAlphaNumeric(character);
            });
        });
}