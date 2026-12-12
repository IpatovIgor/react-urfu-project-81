import Tag from './Tag';
import Form, { FormElement } from './Form';

type FormOptions = {
    url?: string;
    method?: string;
};

class HexletCode {
    static formFor(
        template: Record<string, any>,
        options: FormOptions,
        callback: (f: Form) => void
    ): string {
        const formAttrs = {
            method: options.method || 'post',
            action: options.url || '#',
        };

        const formBuilder = new Form(template);
        callback(formBuilder);

        const htmlElements = formBuilder.elements.map((el: FormElement) => {
            if (el.type === 'submit') {
                return new Tag('input', { type: 'submit', value: el.value }).toString();
            }

            const labelText = el.label || (el.name!.charAt(0).toUpperCase() + el.name!.slice(1));
            const labelAttrs = { for: el.name, ...el.labelHtml };
            const labelHtml = new Tag('label', labelAttrs, labelText).toString();

            if (el.type === 'textarea') {
                const attrs = {
                    cols: 20,
                    rows: 40,
                    ...el.attrs,
                    name: el.name,
                };
                const textareaHtml = new Tag('textarea', attrs, el.value).toString();
                return labelHtml + textareaHtml;
            }

            const attrs = {
                name: el.name,
                type: 'text',
                value: el.value,
                ...el.attrs,
            };
            const inputHtml = new Tag('input', attrs).toString();
            return labelHtml + inputHtml;
        }).join('');

        const formTag = new Tag('form', formAttrs, htmlElements);
        return formTag.toString();
    }
}

export default HexletCode;