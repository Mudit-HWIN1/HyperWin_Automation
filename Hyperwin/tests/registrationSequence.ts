import { mkdirSync } from 'node:fs';
import path from 'node:path';

export function reserveNextRegistrationIndex(): number {
  const reservationsPath = path.resolve(process.cwd(), '.registration-users');
  mkdirSync(reservationsPath, { recursive: true });

  for (let index = 0; ; index++) {
    try {
      mkdirSync(path.join(reservationsPath, `autest${index}`));
      return index;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
        throw error;
      }
    }
  }
}