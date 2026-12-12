export type FormElement = {
    type: 'input' | 'textarea' | 'submit';
    name?: string;
    value?: string;
    attrs?: Record<string, any>;
};
declare class Form {
    private template;
    elements: FormElement[];
    constructor(template: Record<string, any>);
    input(name: string, options?: Record<string, any>): Form;
    submit(value?: string): Form;
}
export default Form;
//# sourceMappingURL=Form.d.ts.map