import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import HexletCode from './HexletCode';

const getFixturePath = (filename: string) => join(__dirname, '..', '__fixtures__', filename);
const readFixture = (filename: string) => readFileSync(getFixturePath(filename), 'utf-8').trim();

describe('HexletCode', () => {
    it('should generate an empty form with default action and method', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, {}, () => {});
        expect(form).toBe(readFixture('emptyForm.html'));
    });

    it('should support custom label text and label attributes', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('name', {
                label: 'User',
                labelHtml: { class: 'form-label', id: 'name-label' }
            });
            f.submit('Ok');
        });

        expect(form).toBe('<form method="post" action="#"><label for="name" class="form-label" id="name-label">User</label><input name="name" type="text" value="rob"><input type="submit" value="Ok"></form>');
    });

    it('should generate full form with labels, input, textarea and submit', () => {
        const template = { name: 'rob', job: 'hexlet' };
        const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
            f.input('name');
            f.input('job', { as: 'textarea' });
            f.submit('Wow');
        });
        expect(form).toBe(readFixture('fullForm.html'));
    });

    it('should add custom attributes and custom url', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, { url: '/users', method: 'post' }, (f) => {
            f.input('name', { class: 'user-input' });
        });
        expect(form).toBe(readFixture('customAttrsForm.html'));
    });

    it('should override default textarea attributes', () => {
        const template = { job: 'hexlet' };
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('job', { as: 'textarea', rows: 50, cols: 50 });
        });

        // ИСПРАВЛЕНО: method теперь идет перед action
        expect(form).toBe('<form method="post" action="#"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>');
    });

    it('should support custom submit button text', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, {}, (f) => {
            f.submit('Wow');
        });

        // ИСПРАВЛЕНО: method теперь идет перед action
        expect(form).toBe('<form method="post" action="#"><input type="submit" value="Wow"></form>');
    });

    it('should throw an error if field is not in template', () => {
        const template = { name: 'rob' };

        expect(() => {
            HexletCode.formFor(template, {}, (f) => {
                f.input('age');
            });
        }).toThrowError("Field 'age' does not exist in the template.");
    });
});