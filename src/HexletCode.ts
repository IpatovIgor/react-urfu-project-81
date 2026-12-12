import Tag from './Tag';
import Form from './Form';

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
            action: options.url || '#',
            method: options.method || 'post',
        };

        const formBuilder = new Form(template);
        callback(formBuilder);

        const formTag = new Tag('form', formAttrs, formBuilder.toString());

        return formTag.toString();
    }
}

export default HexletCode;