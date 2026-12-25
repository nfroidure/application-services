import { YError } from 'yerror';

export interface AppEnvErrorRegistry {
  /**
   * Thrown when an invalid application environment is provided.
   */
  E_BAD_APP_ENV: [providedAppEnv: string, availableAppEnvs: readonly string[]];
}

declare module 'yerror' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface YErrorRegistry extends AppEnvErrorRegistry {}
}

/**
 * Cast any string into an application environment
 * @param appEnv string
 * @param availableAppEnvs string[]
 * @returns string
 */
export function extractAppEnv<T extends string = 'local'>(
  appEnv = 'local',
  availableAppEnvs: readonly T[],
): T {
  if ((availableAppEnvs as readonly string[]).includes(appEnv)) {
    return appEnv as T;
  }
  throw new YError('E_BAD_APP_ENV', [appEnv, availableAppEnvs]);
}
