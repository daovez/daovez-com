// Tipos mínimos de node:fs para el build (sin instalar @types/node).
declare module 'node:fs' {
  export function statSync(path: string): { mtime: Date };
}
