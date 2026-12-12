declare class Tag {
    private name;
    private attrs;
    private content;
    constructor(name: string, attrs?: Record<string, string | number | undefined | null>, content?: string);
    private renderAttributes;
    toString(): string;
}
export default Tag;
//# sourceMappingURL=Tag.d.ts.map