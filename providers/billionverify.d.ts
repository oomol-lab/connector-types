import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Download the result CSV of a finished file verification job as a transit file, optionally filtered by status. */
    "billionverify.download_file_results": {
      input: {
        /**
         * The file verification job ID returned as task_id by billionverify.verify_email_file.
         * @minLength 1
         */
        job_id: string;
        /**
         * The statuses to keep. Omit to download all results. For list cleaning, valid plus catchall (and role when role addresses are wanted).
         * @minItems 1
         */
        statuses?: Array<"valid" | "invalid" | "catchall" | "role" | "unknown" | "disposable" | "risky">;
      };
      output: {
        /** The result CSV stored in the temporary file storage. */
        file: {
          /** The file name. */
          name: string;
          /** The file MIME type. */
          mimeType: string;
          /**
           * The file size in bytes.
           * @minimum 0
           */
          sizeBytes: number;
          /** The transit download URL. */
          transitUrl: string;
        };
      };
    };
    /** Get the credit balance of the connected BillionVerify account. Free. */
    "billionverify.get_credit_balance": {
      input: Record<string, never>;
      output: {
        /** Credits available. */
        credits_balance: number;
        /**
         * Credits used so far.
         * @minimum 0
         */
        credits_consumed?: number;
        /**
         * Credits added so far.
         * @minimum 0
         */
        credits_added?: number;
        /** The name of the API key in use. */
        api_key_name?: string;
        /** When the balance last changed. */
        last_updated?: string;
        [key: string]: unknown;
      };
    };
    /** Get the status, progress and per-status counts of a file verification job. Can wait up to 90 seconds for the job to finish. Once it has finished, download the results with billionverify.download_file_results. */
    "billionverify.get_file_verification": {
      input: {
        /**
         * The file verification job ID returned as task_id by billionverify.verify_email_file.
         * @minLength 1
         */
        job_id: string;
        /**
         * Wait up to this many seconds for the job to finish before returning. Omit to return at once.
         * @minimum 0
         * @maximum 90
         */
        wait_seconds?: number;
      };
      output: {
        /** The job ID. */
        task_id: string;
        /** The job status: preparing, pending, running, processing, merging, paused, completed, completed_with_warning, failed or cancelled. */
        status: string;
        /**
         * Progress from 0 to 100.
         * @minimum 0
         * @maximum 100
         */
        progress?: number;
        /**
         * The number of addresses in the job.
         * @minimum 0
         */
        total_emails?: number;
        /**
         * The number of addresses verified so far.
         * @minimum 0
         */
        processed_emails?: number;
        /**
         * Valid addresses.
         * @minimum 0
         */
        valid_emails?: number;
        /**
         * Invalid addresses.
         * @minimum 0
         */
        invalid_emails?: number;
        /**
         * Catch-all addresses.
         * @minimum 0
         */
        catchall_emails?: number;
        /**
         * Role-based addresses.
         * @minimum 0
         */
        role_emails?: number;
        /**
         * Addresses without a conclusion.
         * @minimum 0
         */
        unknown_emails?: number;
        /**
         * Disposable addresses.
         * @minimum 0
         */
        disposable_emails?: number;
        /**
         * Risky addresses.
         * @minimum 0
         */
        risky_emails?: number;
        /**
         * Credits used by the job.
         * @minimum 0
         */
        credits_used?: number;
        /** Counts grouped for list cleaning. */
        deliverability_buckets?: {
          /**
           * valid plus role addresses.
           * @minimum 0
           */
          strict_deliverable?: number;
          /**
           * strict_deliverable plus catch-all addresses.
           * @minimum 0
           */
          usable_with_catchall?: number;
          /**
           * invalid, disposable and risky addresses to remove.
           * @minimum 0
           */
          not_deliverable?: number;
          /**
           * Addresses without a conclusion.
           * @minimum 0
           */
          unknown?: number;
          [key: string]: unknown;
        } | null;
        /** Why the job failed, when it failed. */
        error_message?: string | null;
        [key: string]: unknown;
      };
    };
    /** Check whether one email address can receive mail, without sending an email. */
    "billionverify.verify_email": {
      input: {
        /**
         * The email address to verify.
         * @format email
         */
        email: string;
        /** Whether to run the live SMTP mailbox check. Omit to use the account default (enabled); false limits the check to syntax, DNS and domain signals. */
        check_smtp?: boolean;
        /** Skip cached results and run a fresh live verification. Check credits_used for the actual charge. */
        force_refresh?: boolean;
        /** Also return the blacklist reputation of the domain's mail server in domain_reputation. */
        include_domain_reputation?: boolean;
      };
      output: {
        /** The verified email address. */
        email: string;
        /** The verification status. valid and role addresses are deliverable; catchall means the domain accepts every address; invalid, disposable and risky addresses should be removed; unknown means no conclusion was reached and is not billed. */
        status: "valid" | "invalid" | "catchall" | "role" | "unknown" | "disposable" | "risky";
        /**
         * Quality score from 0 to 1.
         * @minimum 0
         * @maximum 1
         */
        score?: number;
        /** The detailed reason for the status, such as smtp_deliverable or mailbox_not_found. */
        reason?: string;
        /** Whether the mailbox was confirmed to accept mail. */
        is_deliverable?: boolean;
        /** Whether the address belongs to a disposable or temporary email provider. */
        is_disposable?: boolean;
        /** Whether the domain accepts mail for every address. */
        is_catchall?: boolean;
        /** Whether the address is role-based, such as info@ or support@. */
        is_role?: boolean;
        /** Whether the address is hosted by a free email provider. */
        is_free?: boolean;
        /** The domain of the email address. */
        domain?: string;
        /** The domain's MX records. */
        mx_records?: Array<string> | null;
        /** The outcome of the SMTP check alone, independent of the status. */
        smtp_result?: "not_checked" | "deliverable" | "undeliverable" | "inconclusive";
        /** A suggested correction when the domain looks like a typo. */
        domain_suggestion?: string;
        /** Whether running the check again with force_refresh could give a different result. */
        retryable?: boolean;
        /**
         * Credits used for this address.
         * @minimum 0
         */
        credits_used?: number;
        /**
         * Seconds to wait before retrying, when the mail server asked for a delay.
         * @minimum 0
         */
        retry_after_seconds?: number | null;
        /** The blacklist reputation of the domain's mail server, returned with include_domain_reputation. */
        domain_reputation?: {
          /** Whether the reputation check ran. */
          checked?: boolean;
          /** The IP address of the MX server. */
          mx_ip?: string | null;
          /** Whether the IP is on any blacklist. */
          is_listed?: boolean;
          /** The blacklists that list the IP. */
          blacklists?: Array<string>;
          [key: string]: unknown;
        } | null;
        [key: string]: unknown;
      };
    };
    /** Upload a CSV, XLSX or TXT file of email addresses for asynchronous verification. Returns a task_id to follow with billionverify.get_file_verification. */
    "billionverify.verify_email_file": {
      input: {
        /**
         * Public URL of the CSV, XLSX or TXT file to verify (up to 20 MiB).
         * @format uri
         */
        file_url: string;
        /**
         * The file name sent with file_url, such as leads.csv. Its extension tells the API the format. Defaults to the last segment of the URL path.
         * @minLength 1
         */
        file_name?: string;
        /**
         * The name of the column that holds the email addresses. Detected automatically when omitted.
         * @minLength 1
         */
        email_column?: string;
        /** Whether the result file keeps the file's original columns. Defaults to true. */
        preserve_original?: boolean;
        /** Whether to run the live SMTP mailbox check. Omit to use the account default (enabled); false limits the check to syntax, DNS and domain signals. */
        check_smtp?: boolean;
      };
      output: {
        /** The job ID to pass to billionverify.get_file_verification. */
        task_id: string;
        /** The initial job status, such as pending or preparing. */
        status: string;
        /** The name of the uploaded file. */
        file_name?: string;
        /**
         * The size of the uploaded file in bytes.
         * @minimum 0
         */
        file_size?: number;
        /**
         * The estimated number of addresses in the file.
         * @minimum 0
         */
        estimated_count?: number;
        /** The detected email column. */
        email_column?: string | null;
        [key: string]: unknown;
      };
    };
    /** Verify up to 50 email addresses in one request and return a result for each. */
    "billionverify.verify_emails": {
      input: {
        /**
         * The email addresses to verify.
         * @minItems 1
         * @maxItems 50
         */
        emails: Array<string>;
        /** Whether to run the live SMTP mailbox check. Omit to use the account default (enabled); false limits the check to syntax, DNS and domain signals. */
        check_smtp?: boolean;
        /** Skip cached results and run a fresh live verification. Check credits_used for the actual charge. */
        force_refresh?: boolean;
        /** Also return the blacklist reputation of the domain's mail server in domain_reputation. */
        include_domain_reputation?: boolean;
      };
      output: {
        /** One verification result per address. */
        results: Array<{
          /** The verified email address. */
          email: string;
          /** The verification status. valid and role addresses are deliverable; catchall means the domain accepts every address; invalid, disposable and risky addresses should be removed; unknown means no conclusion was reached and is not billed. */
          status: "valid" | "invalid" | "catchall" | "role" | "unknown" | "disposable" | "risky";
          /**
           * Quality score from 0 to 1.
           * @minimum 0
           * @maximum 1
           */
          score?: number;
          /** The detailed reason for the status, such as smtp_deliverable or mailbox_not_found. */
          reason?: string;
          /** Whether the mailbox was confirmed to accept mail. */
          is_deliverable?: boolean;
          /** Whether the address belongs to a disposable or temporary email provider. */
          is_disposable?: boolean;
          /** Whether the domain accepts mail for every address. */
          is_catchall?: boolean;
          /** Whether the address is role-based, such as info@ or support@. */
          is_role?: boolean;
          /** Whether the address is hosted by a free email provider. */
          is_free?: boolean;
          /** The domain of the email address. */
          domain?: string;
          /** The domain's MX records. */
          mx_records?: Array<string> | null;
          /** The outcome of the SMTP check alone, independent of the status. */
          smtp_result?: "not_checked" | "deliverable" | "undeliverable" | "inconclusive";
          /** A suggested correction when the domain looks like a typo. */
          domain_suggestion?: string;
          /** Whether running the check again with force_refresh could give a different result. */
          retryable?: boolean;
          /**
           * Credits used for this address.
           * @minimum 0
           */
          credits_used?: number;
          /**
           * Seconds to wait before retrying, when the mail server asked for a delay.
           * @minimum 0
           */
          retry_after_seconds?: number | null;
          /** The blacklist reputation of the domain's mail server, returned with include_domain_reputation. */
          domain_reputation?: {
            /** Whether the reputation check ran. */
            checked?: boolean;
            /** The IP address of the MX server. */
            mx_ip?: string | null;
            /** Whether the IP is on any blacklist. */
            is_listed?: boolean;
            /** The blacklists that list the IP. */
            blacklists?: Array<string>;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        }>;
        /**
         * The number of addresses verified.
         * @minimum 0
         */
        total_emails?: number;
        /**
         * The number of valid addresses.
         * @minimum 0
         */
        valid_emails?: number;
        /**
         * The number of invalid addresses.
         * @minimum 0
         */
        invalid_emails?: number;
        /**
         * Credits used by the request.
         * @minimum 0
         */
        credits_used?: number;
        /** Counts grouped for list cleaning. */
        deliverability_buckets?: {
          /**
           * valid plus role addresses.
           * @minimum 0
           */
          strict_deliverable?: number;
          /**
           * strict_deliverable plus catch-all addresses.
           * @minimum 0
           */
          usable_with_catchall?: number;
          /**
           * invalid, disposable and risky addresses to remove.
           * @minimum 0
           */
          not_deliverable?: number;
          /**
           * Addresses without a conclusion.
           * @minimum 0
           */
          unknown?: number;
          [key: string]: unknown;
        } | null;
        /** Addresses whose result may change on a retry with force_refresh. */
        retryable_emails?: Array<string> | null;
        /** Addresses moved to background processing; check them again later. */
        deferred_emails?: Array<string> | null;
        /**
         * Seconds to wait before retrying retryable or deferred addresses.
         * @minimum 0
         */
        retry_after_seconds?: number | null;
        [key: string]: unknown;
      };
    };
  }
}
