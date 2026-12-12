import Tag from './Tag';

class Form {
    private template: Record<string, any>;
    private fields: string[] = [];

    constructor(template: Record<string, any>) {
        this.template = template;
    }

    input(name: string, options: Record<string, any> = {}): void {
        if (!(name in this.template)) {
            throw new Error(`Field '${name}' does not exist in the template.`);
        }

        const value = this.template[name];
        const { as, ...restOptions } = options;

        const labelText = name.charAt(0).toUpperCase() + name.slice(1);
        const labelTag = new Tag('label', { for: name }, labelText);
        this.fields.push(labelTag.toString());

        if (as === 'textarea') {
            const attrs = {
                cols: 20,
                rows: 40,
                ...restOptions,
                name,
            };
            const tag = new Tag('textarea', attrs, String(value));
            this.fields.push(tag.toString());
        } else {
            const attrs = {
                name,
                type: 'text',
                value,
                ...restOptions,
            };
            const tag = new Tag('input', attrs);
            this.fields.push(tag.toString());
        }
    }

    submit(value: string = 'Save'): void {
        const tag = new Tag('input', { type: 'submit', value });
        this.fields.push(tag.toString());
    }

    toString(): string {
        return this.fields.join('');
    }
}

export default Form;