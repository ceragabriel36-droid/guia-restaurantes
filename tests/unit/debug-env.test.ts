import { describe, expect, it } from 'vitest';
import { isDebugEnabled } from '../../src/shared/debug.js';

describe('H2.2 y H2.3 - DEBUG solo en desarrollo', () => {
  it('activa DEBUG en desarrollo', () => {
    expect(isDebugEnabled({ NODE_ENV: 'development', DEBUG: 'true' })).toBe(true);
  });

  it('desactiva DEBUG en produccion aunque DEBUG=true', () => {
    expect(isDebugEnabled({ NODE_ENV: 'production', DEBUG: 'true' })).toBe(false);
  });
});
