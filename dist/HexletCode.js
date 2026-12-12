"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Tag_1 = require("./Tag");
const Form_1 = require("./Form");
class HexletCode {
    static formFor(template, options, callback) {
        const formAttrs = {
            action: options.url || '#',
            method: options.method || 'post',
        };
        const formBuilder = new Form_1.default(template);
        callback(formBuilder);
        const htmlElements = formBuilder.elements.map((el) => {
            if (el.type === 'submit') {
                return new Tag_1.default('input', { type: 'submit', value: el.value }).toString();
            }
            const labelText = el.name.charAt(0).toUpperCase() + el.name.slice(1);
            const labelHtml = new Tag_1.default('label', { for: el.name }, labelText).toString();
            if (el.type === 'textarea') {
                const attrs = {
                    cols: 20,
                    rows: 40,
                    ...el.attrs,
                    name: el.name,
                };
                const textareaHtml = new Tag_1.default('textarea', attrs, el.value).toString();
                return labelHtml + textareaHtml;
            }
            const attrs = {
                name: el.name,
                type: 'text',
                value: el.value,
                ...el.attrs,
            };
            const inputHtml = new Tag_1.default('input', attrs).toString();
            return labelHtml + inputHtml;
        }).join('');
        const formTag = new Tag_1.default('form', formAttrs, htmlElements);
        return formTag.toString();
    }
}
exports.default = HexletCode;
//# sourceMappingURL=HexletCode.js.map