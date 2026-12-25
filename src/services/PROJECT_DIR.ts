import { packageDirectory } from 'package-directory';
import { name, autoService, singleton, location } from 'knifecycle/util.js';
import { YError } from 'yerror';
import { noop } from 'common-services/libs/utils.js';
import { type LogService } from 'common-services/services/log.js';


export interface ProjectDirErrorRegistry {
    /**
     * Thrown when the project directory cannot be found.
     */
    E_NO_PROJECT_DIR: [];
}
declare module 'yerror' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface YErrorRegistry extends ProjectDirErrorRegistry {}
}

/* Architecture Note #1.2: `PROJECT_DIR`

A service to determine the directory of the NodeJS project
 currently running.
*/

export type ProjectDirService = string;
export interface ProjectDirDependencies {
  log: LogService;
}

/**
 * Initialize the PROJECT_DIR service
 * @param  {Object}   services
 * The services PROJECT_DIR depends on
 * @param  {Object}   [services.log=noop]
 * An optional logging service
 * @return {Promise<Object>}
 * A promise of a an object the actual configuration properties.
 */
async function initProjectDirectory({
  log = noop,
}: ProjectDirDependencies): Promise<ProjectDirService> {
  const theProjectDirectory = await packageDirectory();

  if (theProjectDirectory) {
    log('debug', '💡 - Found the project dir:', theProjectDirectory);
    return theProjectDirectory;
  }

  log(
    'error',
    '❌ - Could not find project directory, are you sure you run the script inside a Node project?',
  );
  throw new YError('E_NO_PROJECT_DIR');
}

export default location(
  singleton(name('PROJECT_DIR', autoService(initProjectDirectory))),
  import.meta.url,
);
