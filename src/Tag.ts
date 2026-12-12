const voidElements = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

class Tag {
    private name: string;
    private attrs: Record<string, string | number | undefined | null>;
    private content: string;

    constructor(
        name: string,
        attrs: Record<string, string | number | undefined | null> = {},
        content: string = ''
    ) {
        this.name = name;
        this.attrs = attrs;
        this.content = content;
    }

    private renderAttributes(): string {
        const entries = Object.entries(this.attrs).filter(
            ([, value]) => value !== undefined && value !== null
        );

        if (entries.length === 0) {
            return '';
        }

        const attrsString = entries
            .map(([key, value]) => `${key}="${value}"`)
            .join(' ');

        return ` ${attrsString}`;
    }

    toString(): string {
        const attrsString = this.renderAttributes();
        const isVoid = voidElements.has(this.name);

        if (isVoid) {
            return `<${this.name}${attrsString}>`;
        }

        return `<${this.name}${attrsString}>${this.content}</${this.name}>`;
    }
}

export default Tag;