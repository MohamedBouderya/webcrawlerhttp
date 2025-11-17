import { normalizeUrl } from "./crawl";
import { jest } from '@jest/globals';

describe('normalizeUrl', () => {
  test('Strip https://', () => {
    const input = 'https://example.com/path';
    const actual = normalizeUrl(input);
    const expected = 'example.com/path';

    expect(actual).toEqual(expected);
  });
  test('Trim trailing slash', () => {
    const input = 'https://example.com/path/';
    const actual = normalizeUrl(input);
    const expected = 'example.com/path';

    expect(actual).toEqual(expected);
  });
  test('Strip http://', () => {
    const input = 'http://example.com/path';
    const actual = normalizeUrl(input);
    const expected = 'example.com/path';

    expect(actual).toEqual(expected);
  });
  test('Uncapitalize URL', () => {
    const input = 'https://EXAMPLE.com/path';
    const actual = normalizeUrl(input);
    const expected = 'example.com/path';

    expect(actual).toEqual(expected);
  });
})