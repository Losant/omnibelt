import jsonParseSafe from './json-parse-safe.js';

describe('jsonParseSafe', () => {
  it('parses a valid JSON object string into [null, parsedObject]', () => {
    const [error, result] = jsonParseSafe('{ "foo": "bar", "num": 42 }');

    expect(error).toBeNull();
    expect(result).toEqual({ foo: 'bar', num: 42 });
  });

  it('parses valid JSON arrays and primitive values', () => {
    expect(jsonParseSafe('[1, 2, 3]')).toEqual([null, [1, 2, 3]]);
    expect(jsonParseSafe('true')).toEqual([null, true]);
    expect(jsonParseSafe('false')).toEqual([null, false]);
    expect(jsonParseSafe('123.45')).toEqual([null, 123.45]);
    expect(jsonParseSafe('"hello"')).toEqual([null, 'hello']);
    expect(jsonParseSafe('null')).toEqual([null, null]);
  });

  it('returns [SyntaxError, null] when JSON is malformed', () => {
    const [error, result] = jsonParseSafe('{ invalid json }');

    expect(result).toBeNull();
    expect(error).toBeInstanceOf(SyntaxError);
  });

  it('returns [SyntaxError, null] for empty string or non-JSON values', () => {
    const [emptyError, emptyResult] = jsonParseSafe('');
    expect(emptyResult).toBeNull();
    expect(emptyError).toBeInstanceOf(SyntaxError);

    const [unquotedError, unquotedResult] = jsonParseSafe('undefined');
    expect(unquotedResult).toBeNull();
    expect(unquotedError).toBeInstanceOf(SyntaxError);
  });
});
