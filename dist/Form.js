"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Form {
    template;
    elements = [];
    constructor(template) {
        this.template = template;
    }
    input(name, options = {}) {
        if (!(name in this.template)) {
            throw new Error(`Field '${name}' does not exist in the template.`);
        }
        const value = String(this.template[name]);
        const { as, ...restOptions } = options;
        const type = as === 'textarea' ? 'textarea' : 'input';
        const newElement = {
            type,
            name,
            value,
            attrs: restOptions,
        };
        this.elements = [...this.elements, newElement];
        return this;
    }
    submit(value = 'Save') {
        const newElement = {
            type: 'submit',
            value,
        };
        this.elements = [...this.elements, newElement];
        return this;
    }
}
exports.default = Form;
//# sourceMappingURL=Form.js.map