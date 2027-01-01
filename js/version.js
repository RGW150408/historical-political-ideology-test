/* Version of the scoring and matching rules. Every saved session is stamped
   with it. Change it only when answers could produce different results. */
export const METHOD_VERSION = '0.5.2';

/* Sessions saved before stamping was introduced have no version. */
export const UNSTAMPED_VERSION = '0.5.0';

/* Versions whose saved sessions this code can still score and match. */
export const SUPPORTED_VERSIONS = ['0.5.0', '0.5.1', '0.5.2'];
