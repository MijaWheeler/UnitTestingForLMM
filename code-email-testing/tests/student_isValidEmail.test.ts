import { isValidEmail } from '../src/isValidEmail';

describe('isValidEmail', () => {
    it('should return false for an empty string', () => {
        expect(isValidEmail('')).toBe(false);
    });

    it.each([
        'first.last+tag@example.co.uk',
        'user123@example.com',
    ])('accepts a valid email address: %s', email => {
        expect(isValidEmail(email)).toBe(true);
    });

    it.each([
        'missing-at.example.com',
        'multiple@@example.com',
        'first..last@example.com',
        'user@-example.com',
        'user@example',
        'user name@example.com',
    ])('rejects an invalid email address: %s', email => {
        expect(isValidEmail(email)).toBe(false);
    });
});