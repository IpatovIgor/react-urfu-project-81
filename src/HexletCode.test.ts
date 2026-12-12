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

    it('should generate form with labels, input, textarea and submit', () => {
        const template = { name: 'rob', job: 'hexlet' };
        const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
            f.input('name');
            f.input('job', { as: 'textarea' });
            f.submit();
        });

        expect(form).toBe('<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value="rob"><label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea><input type="submit" value="Save"></form>');
    });

    it('should add custom attributes to input', () => {
        const template = { name: 'rob', job: 'hexlet' };
        const form = HexletCode.formFor(template, {}, (f) => {
            f.input('name', { class: 'user-input' });
            f.input('job');
        });

        expect(form).toBe('<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"><label for="job">Job</label><input name="job" type="text" value="hexlet"></form>');
    });

    it('should override default textarea attributes', () => {
        const template = { job: 'hexlet' };
        const form = HexletCode.formFor(template, { url: '#' }, (f) => {
            f.input('job', { as: 'textarea', rows: 50, cols: 50 });
        });

        expect(form).toBe('<form action="#" method="post"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>');
    });

    it('should support custom submit button text', () => {
        const template = { name: 'rob' };
        const form = HexletCode.formFor(template, {}, (f) => {
            f.submit('Wow');
        });

        expect(form).toBe('<form action="#" method="post"><input type="submit" value="Wow"></form>');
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