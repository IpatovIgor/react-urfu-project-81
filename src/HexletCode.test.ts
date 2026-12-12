import { describe, it, expect } from 'vitest';
import HexletCode from './HexletCode';

describe('HexletCode', () => {
    it('should generate an empty form with default action and method', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, {}, () => {});

        expect(form).toBe('<form action="#" method="post"></form>');
    });

    it('should generate an empty form with custom url in action', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, { url: '/users' }, () => {});

        expect(form).toBe('<form action="/users" method="post"></form>');
    });
});