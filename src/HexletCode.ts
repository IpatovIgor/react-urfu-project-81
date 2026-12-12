import Tag from './Tag';

type FormOptions = {
    url?: string;
    method?: string;
};

class HexletCode {
    static formFor(
        template: Record<string, any>,
        options: FormOptions,
        callback: (f: any) => void
    ): string {
        const formAttrs = {
            action: options.url || '#',
            method: options.method || 'post',
        };

        const formTag = new Tag('form', formAttrs);

        return formTag.toString();
    }
}

export default HexletCode;