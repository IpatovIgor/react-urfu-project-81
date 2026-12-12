import { describe, it, expect } from 'vitest';
import Tag from './Tag';

describe('Tag', () => {
    it('should render a void tag without attributes', () => {
        expect(new Tag('br').toString()).toBe('<br>');
    });

    it('should render a void tag with attributes', () => {
        const tag = new Tag('img', { src: 'path/to/image' });
        expect(tag.toString()).toBe('<img src="path/to/image">');
    });

    it('should render a paired tag with content and no attributes', () => {
        const tag = new Tag('label', {}, 'Email');
        expect(tag.toString()).toBe('<label>Email</label>');
    });

    it('should render a paired tag with attributes and content', () => {
        const tag = new Tag('label', { for: 'email' }, 'Email');
        expect(tag.toString()).toBe('<label for="email">Email</label>');
    });

    it('should render an empty paired tag', () => {
        expect(new Tag('div').toString()).toBe('<div></div>');
    });
});