import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Estructura de Screaming Architecture (H2.1)', () => {
  const rootDir = process.cwd();
  const srcDir = path.join(rootDir, 'src');

  it('mantiene carpetas por funcionalidad dentro de src/', () => {
    const entries = fs.readdirSync(srcDir, { withFileTypes: true });
    const folders = entries.filter((e) => e.isDirectory()).map((e) => e.name);

    for (const expected of [
      'products',
      'categories',
      'restaurants',
      'orders',
      'order-items',
      'shared',
    ]) {
      expect(folders).toContain(expected);
    }
  });

  it('incluye la documentación de arquitectura en docs/arquitectura.md', () => {
    const docPath = path.join(rootDir, 'docs', 'arquitectura.md');
    expect(fs.existsSync(docPath)).toBe(true);
    const content = fs.readFileSync(docPath, 'utf8');
    expect(content).toContain('Screaming Architecture');
  });
});
