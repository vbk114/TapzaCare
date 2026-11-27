import {isLayoutConfig} from '../src/services/configValidation';import {normalConfig} from '../src/data/configs';
test('accepts a valid remote layout config',()=>expect(isLayoutConfig(normalConfig)).toBe(true));test('rejects malformed config',()=>expect(isLayoutConfig({version:'x'})).toBe(false));
