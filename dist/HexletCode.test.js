"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const fs_1 = require("fs");
const path_1 = require("path");
const HexletCode_1 = require("./HexletCode");
const getFixturePath = (filename) => (0, path_1.join)(__dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => (0, fs_1.readFileSync)(getFixturePath(filename), 'utf-8').trim();
(0, vitest_1.describe)('HexletCode', () => {
    (0, vitest_1.it)('should generate an empty form with default action and method', () => {
        const template = { name: 'rob' };
        const form = HexletCode_1.default.formFor(template, {}, () => { });
        (0, vitest_1.expect)(form).toBe(readFixture('emptyForm.html'));
    });
    (0, vitest_1.it)('should generate full form with labels, input, textarea and submit', () => {
        const template = { name: 'rob', job: 'hexlet' };
        const form = HexletCode_1.default.formFor(template, { method: 'post' }, (f) => {
            f.input('name');
            f.input('job', { as: 'textarea' });
            f.submit('Wow');
        });
        (0, vitest_1.expect)(form).toBe(readFixture('fullForm.html'));
    });
    (0, vitest_1.it)('should add custom attributes and custom url', () => {
        const template = { name: 'rob' };
        const form = HexletCode_1.default.formFor(template, { url: '/users', method: 'post' }, (f) => {
            f.input('name', { class: 'user-input' });
        });
        (0, vitest_1.expect)(form).toBe(readFixture('customAttrsForm.html'));
    });
    (0, vitest_1.it)('should override default textarea attributes', () => {
        const template = { job: 'hexlet' };
        const form = HexletCode_1.default.formFor(template, {}, (f) => {
            f.input('job', { as: 'textarea', rows: 50, cols: 50 });
        });
        (0, vitest_1.expect)(form).toBe('<form action="#" method="post"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>');
    });
    (0, vitest_1.it)('should support custom submit button text', () => {
        const template = { name: 'rob' };
        const form = HexletCode_1.default.formFor(template, {}, (f) => {
            f.submit('Wow');
        });
        (0, vitest_1.expect)(form).toBe('<form action="#" method="post"><input type="submit" value="Wow"></form>');
    });
    (0, vitest_1.it)('should throw an error if field is not in template', () => {
        const template = { name: 'rob' };
        (0, vitest_1.expect)(() => {
            HexletCode_1.default.formFor(template, {}, (f) => {
                f.input('age');
            });
        }).toThrowError("Field 'age' does not exist in the template.");
    });
});
//# sourceMappingURL=HexletCode.test.js.map