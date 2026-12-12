import Form from './Form';
type FormOptions = {
    url?: string;
    method?: string;
};
declare class HexletCode {
    static formFor(template: Record<string, any>, options: FormOptions, callback: (f: Form) => void): string;
}
export default HexletCode;
//# sourceMappingURL=HexletCode.d.ts.map