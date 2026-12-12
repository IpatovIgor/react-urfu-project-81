"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const voidElements = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr'
]);
class Tag {
    name;
    attrs;
    content;
    constructor(name, attrs = {}, content = '') {
        this.name = name;
        this.attrs = attrs;
        this.content = content;
    }
    renderAttributes() {
        const entries = Object.entries(this.attrs).filter(([, value]) => value !== undefined && value !== null);
        if (entries.length === 0) {
            return '';
        }
        const attrsString = entries
            .map(([key, value]) => `${key}="${value}"`)
            .join(' ');
        return ` ${attrsString}`;
    }
    toString() {
        const attrsString = this.renderAttributes();
        const isVoid = voidElements.has(this.name);
        if (isVoid) {
            return `<${this.name}${attrsString}>`;
        }
        return `<${this.name}${attrsString}>${this.content}</${this.name}>`;
    }
}
exports.default = Tag;
//# sourceMappingURL=Tag.js.map