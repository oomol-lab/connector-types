import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the remaining MailVeri verification credit balance. This call is free. */
    "mailveri.get_balance": {
      input: Record<string, never>;
      output: {
        /** Remaining account verification credit balance. */
        balance: number;
        /** The human-readable message returned by MailVeri. */
        message?: string;
        /** Daily verification limit on daily-quota plans. */
        daily_limit?: number;
        /** Verifications left today on daily-quota plans. */
        daily_remaining?: number;
        /** Verifications used today on daily-quota plans. */
        daily_used?: number;
      };
    };
    /** Verify whether a single email address is deliverable and get its MailVeri status (VALID, INVALID, DISPOSABLE, ROLE_ACCOUNT, CATCH_ALL, FULL_INBOX or UNKNOWN), quality score and forwarding flag. Uses 1 credit; UNKNOWN results are free. */
    "mailveri.verify_email": {
      input: {
        /**
         * The email address to verify.
         * @format email
         */
        email: string;
      };
      output: {
        /** The deliverability status returned by MailVeri. */
        status: "VALID" | "INVALID" | "DISPOSABLE" | "ROLE_ACCOUNT" | "CATCH_ALL" | "FULL_INBOX" | "UNKNOWN";
        /** The email address evaluated by MailVeri. */
        email: string;
        /** The human-readable message returned by MailVeri. */
        message?: string;
        /**
         * Deliverability score between 0 and 100.
         * @minimum 0
         * @maximum 100
         */
        quality_score?: number;
        /** Whether the recipient domain routes incoming mail through an email forwarding relay. */
        is_forwarding?: boolean;
        /** Credits charged for this result: 1 on conclusive statuses and 0 on UNKNOWN results. */
        credits_used?: number;
        /** Remaining account verification credit balance after this call. */
        balance?: number;
      };
    };
  }
}
