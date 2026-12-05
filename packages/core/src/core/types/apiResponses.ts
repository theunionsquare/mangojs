/**
 * Wire format of error responses produced by the error handler (`errorMessage`/`errorCode`).
 * Not the same shape as `api.ErrorResponse`; changing it would break clients, so it is kept.
 */
export interface Base {
  ok: boolean;
  timestamp: string;
  requestId: string;
}

/**
 * Wire format used by the error handler.
 */
export interface Error extends Base {
  errorMessage?: string;
  errorCode?: string;
}

/**
 * Wire format used by the error handler.
 */
export interface Success<D> extends Base {
  data: D;
}
