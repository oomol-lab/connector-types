import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Read the current lifecycle state of an existing workspace browser. */
    "cloudbrowser.get_browser": {
      input: {
        /**
         * Browser ID returned by list_browsers.
         * @minLength 1
         */
        browserId: string;
      };
      output: {
        /**
         * Browser identifier.
         * @minLength 1
         */
        id: string;
        /** Browser name. */
        name: string;
        /** Current lifecycle state. */
        status: "starting" | "running" | "pausing" | "paused" | "resuming" | "restarting" | "failed" | "deleting";
        /** Chromium browser product. */
        browserType?: "chrome" | "edge" | "chromium" | "brave";
      };
    };
    /** Read workspace browser capacity and standard plan usage. */
    "cloudbrowser.get_usage": {
      input: Record<string, never>;
      output: {
        /** Current plan. */
        plan: "free" | "starter" | "basic" | "pro";
        /** Browsers currently running. */
        activeBrowsers: number;
        /** Running or reserved slots. */
        runningBrowsers: number;
        /** Maximum running or reserved browser slots. */
        concurrencyLimit: number;
        /** Included time for the current period. */
        includedSeconds: number;
        /** Consumed time for the current period. */
        usedSeconds: number;
        /** Remaining standard included time, excluding promotional credit. */
        remainingSeconds: number;
      };
    };
    /** List workspace browsers and their current lifecycle states. */
    "cloudbrowser.list_browsers": {
      input: {
        /**
         * Opaque cursor from a previous page.
         * @minLength 1
         */
        cursor?: string;
        /**
         * Maximum number of browsers to return.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** Browsers in this page. */
        items: Array<{
          /**
           * Browser identifier.
           * @minLength 1
           */
          id: string;
          /** Browser name. */
          name: string;
          /** Current lifecycle state. */
          status: "starting" | "running" | "pausing" | "paused" | "resuming" | "restarting" | "failed" | "deleting";
          /** Chromium browser product. */
          browserType?: "chrome" | "edge" | "chromium" | "brave";
        }>;
        /** Cursor for the next page, or null if there is no next page. */
        nextCursor: string | null;
      };
    };
  }
}
