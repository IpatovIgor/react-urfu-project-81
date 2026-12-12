"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const Tag_1 = require("./Tag");
(0, vitest_1.describe)('Tag', () => {
    (0, vitest_1.it)('should render a void tag without attributes', () => {
        (0, vitest_1.expect)(new Tag_1.default('br').toString()).toBe('<br>');
    });
    (0, vitest_1.it)('should render a void tag with attributes', () => {
        const tag = new Tag_1.default('img', { src: 'path/to/image' });
        (0, vitest_1.expect)(tag.toString()).toBe('<img src="path/to/image">');
    });
    (0, vitest_1.it)('should render a paired tag with content and no attributes', () => {
        const tag = new Tag_1.default('label', {}, 'Email');
        (0, vitest_1.expect)(tag.toString()).toBe('<label>Email</label>');
    });
    (0, vitest_1.it)('should render a paired tag with attributes and content', () => {
        const tag = new Tag_1.default('label', { for: 'email' }, 'Email');
        (0, vitest_1.expect)(tag.toString()).toBe('<label for="email">Email</label>');
    });
    (0, vitest_1.it)('should render an empty paired tag', () => {
        (0, vitest_1.expect)(new Tag_1.default('div').toString()).toBe('<div></div>');
    });
});
//# sourceMappingURL=Tag.test.js.map