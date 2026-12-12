export type FormElement = {
    type: 'input' | 'textarea' | 'submit';
    name?: string;
    value?: string;
    attrs?: Record<string, any>;
    label?: string;
    labelHtml?: Record<string, any>;
};

class Form {
    private template: Record<string, any>;
    public elements: FormElement[] = [];

    constructor(template: Record<string, any>) {
        this.template = template;
    }

    input(name: string, options: Record<string, any> = {}): Form {
        if (!(name in this.template)) {
            throw new Error(`Field '${name}' does not exist in the template.`);
        }

        const value = String(this.template[name]);
        // Достаем label и labelHtml, чтобы они не попали в атрибуты инпута
        const { as, label, labelHtml, ...restOptions } = options;
        const type = as === 'textarea' ? 'textarea' : 'input';

        const newElement: FormElement = {
            type,
            name,
            value,
            attrs: restOptions,
            label,
            labelHtml,
        };

        this.elements = [...this.elements, newElement];
        return this;
    }

    submit(value: string = 'Save'): Form {
        const newElement: FormElement = {
            type: 'submit',
            value,
        };

        this.elements = [...this.elements, newElement];
        return this;
    }
}

export default Form;