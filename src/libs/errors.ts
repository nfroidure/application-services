import { type AppEnvErrorRegistry } from './env.js';
import { type AppConfigErrorRegistry } from '../services/APP_CONFIG.js';
import { type EnvErrorRegistry } from '../services/ENV.js';
import { type ProjectDirErrorRegistry } from '../services/PROJECT_DIR.js';

/**
 * Error registry for application-services
 *
 * This registry defines all error codes used in the application-services library,
 * providing type safety and documentation for error handling.
 */
export interface CommonServicesErrorRegistry
  extends
    EnvErrorRegistry,
    ProjectDirErrorRegistry,
    AppConfigErrorRegistry,
    AppEnvErrorRegistry {}
declare module 'yerror' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface YErrorRegistry extends CommonServicesErrorRegistry {}
}
