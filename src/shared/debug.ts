export function isDebugEnabled(env: Record<string, string | undefined> = process.env): boolean {
  const mode = (env.NODE_ENV ?? env.MODE ?? '').toLowerCase();
  if (mode === 'production' || mode === 'prod') {
    return false;
  }
  return env.DEBUG === 'true' || mode === 'development' || mode === 'dev' || mode === '';
}

export function debugLog(...args: unknown[]): void {
  if (isDebugEnabled()) {
    console.debug('[SaborYa:DEBUG]', ...args);
  }
}
