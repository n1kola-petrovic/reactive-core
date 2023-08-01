export type RequestOptions<TData = unknown, TPayload = unknown> = {
  /** #### onCompleted
   *
   * Optional function for additional data handling; runs when a fetch finishes execution.
   * Guaranteed to run each time a fetch is completed.
   */
  onCompleted?: (data: TData, payload: TPayload) => void;
  /** #### onError
   *
   * Optional function for additional error handling; runs when if a fetch encounters an error.
   * Isn't guaranteed to run on each fetch.
   */
  onError?: (error: any) => void;
  /** #### cleanup
   *
   * Optional function for if any extra cleanup is needed on component unmount.
   * Runs on component unmount.
   */
  cleanup?: () => void;
  /**
   * #### pollInterval
   *
   * If provided, starts polling. Poll value in milliseconds(ms)
   */
  pollInterval?: number;
  /**
   * #### autoFetch
   *
   * If set to true, executes request on mount. (only if initialPayload is provided)
   */
  autoFetch?: boolean;
  /**
   * #### initialPayload
   *
   * Only works if autoFetch is set to true.
   * Uses payload ones to execute request on mount.
   */
  initialPayload?: TPayload;
};
