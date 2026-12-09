import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Submit a question to GeoEval targets for asynchronous AI answer capture. Use list_targets for available IDs and prices. Completed queries may contain failed tasks; inspect each task's status. */
    "geoeval.create_query": {
      input: {
        /**
         * Question to send to each target, up to 2,000 characters.
         * @minLength 1
         * @maxLength 2000
         */
        query: string;
        /**
         * Target IDs returned by list_targets. Each distinct target creates a separately billed task.
         * @minItems 1
         */
        targets: Array<string>;
        /**
         * Public HTTPS URL that GeoEval calls once the query is finalized, up to 2048 bytes.
         * @format uri
         */
        callback_url?: string;
        /**
         * Optional user-wide retry key, up to 200 bytes. Reuse the same key after an uncertain submission to avoid duplicate charges; the original query is returned even when the body differs.
         * @minLength 1
         */
        idempotency_key?: string;
      };
      output: {
        /** Query ID used to fetch status and results. */
        query_id: string;
        /** Submitted question with leading and trailing whitespace trimmed. */
        query: string;
        /** Deduplicated list of target IDs. */
        targets: Array<string>;
        /** Starts as pending, then transitions permanently to completed (all tasks reached done, failed, or unavailable), timeout (deadline passed first), or failed (could not be queued; see error). */
        status: string;
        /** Failure reason when status is failed. */
        error: string | null;
        /** When the query was accepted. Unix timestamp in milliseconds. */
        created_at: number;
        /** Last update timestamp. Unix timestamp in milliseconds. */
        updated_at: number;
        /** Cutoff timestamp when unfinished tasks time out, roughly 6 hours after submission. null until queued. Unix timestamp in milliseconds. */
        deadline_at: number | null;
        /** When the query left pending. Unix timestamp in milliseconds. */
        finished_at: number | null;
        /** Credits reserved while the query is pending. Resets to 0 once finalized. */
        credits_held: number;
        /** Total credits billed. null while pending; only done tasks are charged. */
        credits_charged: number | null;
        /** Callback delivery status. */
        callback: {
          /** callback_url provided on submission. */
          url: string | null;
          /** none (no callback_url provided), pending, sent, or failed (delivery abandoned). */
          status: string;
          /** Number of delivery attempts made. */
          attempts: number;
          /** When the callback was delivered. Unix timestamp in milliseconds. */
          sent_at: number | null;
          /** Failure reason from the latest attempt. */
          error: string | null;
          [key: string]: unknown;
        };
        /** One task per target. May be empty immediately after submission while the query is being queued. */
        tasks: Array<{
          /** Task ID. */
          task_id: string;
          /** ID of the target this task runs on, such as doubao-app. */
          target: string;
          /** Platform part of the target ID, such as doubao. */
          platform: string;
          /** Surface part of the target ID. Either app (the platform's Android app) or web (the platform's web version). */
          surface: string;
          /** queued or running while in progress; ends as done, failed, or unavailable. */
          status: string;
          /** Human-readable reason when status is failed or unavailable. Free-form text; do not parse or match on it. */
          error: string | null;
          /** Answer payload. null until status is done. */
          result: {
            /** Full answer in Markdown. Never empty. */
            answer_markdown: string;
            /** Reasoning text shown before the answer, or null if not shown or unavailable. */
            reasoning: string | null;
            /** Sources cited by the target, in display order. [] means none were cited; null means unavailable. */
            citations: Array<{
              /** 1-based index in the target's source list, unique per result. */
              position: number;
              /** Absolute http(s) URL of the source, returned verbatim. */
              url: string;
              /** Page title displayed by the target. */
              title: string | null;
              /** Publisher name displayed by the target, or null if not shown. */
              site_name: string | null;
              /** Lowercase source hostname without port. Retains subdomains, including www. */
              domain: string;
              /** Page snippet displayed by the target. */
              snippet: string | null;
              /** true if referenced inline in the answer; false if listed only in sources; null if indistinguishable for this target. */
              cited_in_answer: boolean | null;
              [key: string]: unknown;
            }> | null;
            /** Product cards shown with the answer, in display order. Uses the same [] and null semantics as citations. */
            products: Array<{
              /** Product ID assigned by the shopping platform. */
              product_id: string | null;
              /** Product name shown on the card. */
              name: string;
              /** Brand name. */
              brand: string | null;
              /** Destination link of the card. May be an app deep link rather than an http(s) URL. */
              url: string | null;
              /** Product image URL. */
              image_url: string | null;
              /** Store selling the product. */
              store: string | null;
              /** Raw price text shown on the card. Returned as a string because values may be masked or ranges. */
              price_text: string | null;
              /** Rating shown on the card. */
              rating: number | null;
              /** Review count shown on the card. */
              review_count: number | null;
              /** Additional card text, such as the full listing title. */
              description: string | null;
              [key: string]: unknown;
            }> | null;
            /** Follow-up questions suggested by the target. Uses the same [] and null semantics as citations. */
            suggested_followups: Array<string> | null;
            [key: string]: unknown;
          } | null;
          /** Screen recording; available only for done tasks and retained for 30 days. Always null for targets where recording is false. */
          video: {
            /** Signed download URL for the MP4 screen recording. Expires at expires_at; fetch the query again for a fresh URL. */
            url: string;
            /** 540 px wide JPEG of the recording's first frame. */
            poster_url: string | null;
            /** Expiration timestamp for both URLs, roughly 1 hour after the read. Unix timestamp in milliseconds. */
            expires_at: number;
            /** Video file size in bytes. */
            size_bytes: number | null;
            [key: string]: unknown;
          } | null;
          /** Task creation timestamp. Unix timestamp in milliseconds. */
          created_at: number;
          /** Last update timestamp. Unix timestamp in milliseconds. */
          updated_at: number;
          /** When execution started. Unix timestamp in milliseconds. */
          started_at: number | null;
          /** When the task reached its final status (done, failed, or unavailable); null before that. Unix timestamp in milliseconds. */
          finished_at: number | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get GeoEval account status, submission and read limits, and current usage. */
    "geoeval.get_account": {
      input: Record<string, never>;
      output: {
        /** Your user ID. */
        user_id: string;
        /** Account status: active. */
        status: string;
        /** Account limits shared across all API keys, except query_read_rpm (per key). */
        limits: {
          /** Maximum queries per minute. */
          enqueue_rpm: number;
          /** Maximum concurrent unfinished tasks. */
          max_inflight_tasks: number;
          /** Maximum tasks per UTC day. */
          daily_task_limit: number;
          /** Maximum read requests per minute per API key. */
          query_read_rpm: number;
          [key: string]: unknown;
        };
        /** Current usage against those limits. */
        usage: {
          /** Queries accepted in the last 60 seconds. */
          queries_last_minute: number;
          /** Tasks belonging to pending queries. */
          inflight_tasks: number;
          /** Tasks accepted today (UTC). */
          tasks_today: number;
          /** Number of API keys on your account. */
          api_keys: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get total, held, and available GeoEval credits and the default task price. Use list_targets for target-specific prices. */
    "geoeval.get_credits": {
      input: Record<string, never>;
      output: {
        /** Your user ID. */
        user_id: string;
        /** Total credit balance, including held credits. */
        balance: number;
        /** Credits reserved for pending queries. */
        held: number;
        /** Spendable credits for new queries (balance minus held). */
        available: number;
        /** Default credit cost per done task. See GET /v1/targets for each target's price. */
        task_price: number;
        [key: string]: unknown;
      };
    };
    /** Get the GeoEval user and API key metadata for the connected credential. */
    "geoeval.get_me": {
      input: Record<string, never>;
      output: {
        /** User that owns this API key. */
        user: {
          /** User ID. */
          id: string;
          /** Account email address. */
          email: string;
          /** Display name. */
          name: string;
          /** Account creation timestamp. Unix timestamp in milliseconds. */
          created_at: number;
          [key: string]: unknown;
        };
        /** API key used for this request. */
        api_key: {
          /** Key ID, matching api_key_id in other endpoints. */
          id: string;
          /** Name assigned to the key. */
          name: string;
          /** Visible prefix for identifying the key. */
          key_prefix: string;
          /** Expiration timestamp, or null if the key never expires. Unix timestamp in milliseconds. */
          expires_at: number | null;
          /** Key creation timestamp. Unix timestamp in milliseconds. */
          created_at: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get query status, per-target answers, citations, products, and temporary recording URLs. Reading again refreshes recording URLs. A completed query can include failed or unavailable tasks. */
    "geoeval.get_query": {
      input: {
        /**
         * query_id returned when the query was submitted.
         * @format uuid
         */
        query_id: string;
      };
      output: {
        /** Query ID used to fetch status and results. */
        query_id: string;
        /** Submitted question with leading and trailing whitespace trimmed. */
        query: string;
        /** Deduplicated list of target IDs. */
        targets: Array<string>;
        /** Starts as pending, then transitions permanently to completed (all tasks reached done, failed, or unavailable), timeout (deadline passed first), or failed (could not be queued; see error). */
        status: string;
        /** Failure reason when status is failed. */
        error: string | null;
        /** When the query was accepted. Unix timestamp in milliseconds. */
        created_at: number;
        /** Last update timestamp. Unix timestamp in milliseconds. */
        updated_at: number;
        /** Cutoff timestamp when unfinished tasks time out, roughly 6 hours after submission. null until queued. Unix timestamp in milliseconds. */
        deadline_at: number | null;
        /** When the query left pending. Unix timestamp in milliseconds. */
        finished_at: number | null;
        /** Credits reserved while the query is pending. Resets to 0 once finalized. */
        credits_held: number;
        /** Total credits billed. null while pending; only done tasks are charged. */
        credits_charged: number | null;
        /** Callback delivery status. */
        callback: {
          /** callback_url provided on submission. */
          url: string | null;
          /** none (no callback_url provided), pending, sent, or failed (delivery abandoned). */
          status: string;
          /** Number of delivery attempts made. */
          attempts: number;
          /** When the callback was delivered. Unix timestamp in milliseconds. */
          sent_at: number | null;
          /** Failure reason from the latest attempt. */
          error: string | null;
          [key: string]: unknown;
        };
        /** One task per target. May be empty immediately after submission while the query is being queued. */
        tasks: Array<{
          /** Task ID. */
          task_id: string;
          /** ID of the target this task runs on, such as doubao-app. */
          target: string;
          /** Platform part of the target ID, such as doubao. */
          platform: string;
          /** Surface part of the target ID. Either app (the platform's Android app) or web (the platform's web version). */
          surface: string;
          /** queued or running while in progress; ends as done, failed, or unavailable. */
          status: string;
          /** Human-readable reason when status is failed or unavailable. Free-form text; do not parse or match on it. */
          error: string | null;
          /** Answer payload. null until status is done. */
          result: {
            /** Full answer in Markdown. Never empty. */
            answer_markdown: string;
            /** Reasoning text shown before the answer, or null if not shown or unavailable. */
            reasoning: string | null;
            /** Sources cited by the target, in display order. [] means none were cited; null means unavailable. */
            citations: Array<{
              /** 1-based index in the target's source list, unique per result. */
              position: number;
              /** Absolute http(s) URL of the source, returned verbatim. */
              url: string;
              /** Page title displayed by the target. */
              title: string | null;
              /** Publisher name displayed by the target, or null if not shown. */
              site_name: string | null;
              /** Lowercase source hostname without port. Retains subdomains, including www. */
              domain: string;
              /** Page snippet displayed by the target. */
              snippet: string | null;
              /** true if referenced inline in the answer; false if listed only in sources; null if indistinguishable for this target. */
              cited_in_answer: boolean | null;
              [key: string]: unknown;
            }> | null;
            /** Product cards shown with the answer, in display order. Uses the same [] and null semantics as citations. */
            products: Array<{
              /** Product ID assigned by the shopping platform. */
              product_id: string | null;
              /** Product name shown on the card. */
              name: string;
              /** Brand name. */
              brand: string | null;
              /** Destination link of the card. May be an app deep link rather than an http(s) URL. */
              url: string | null;
              /** Product image URL. */
              image_url: string | null;
              /** Store selling the product. */
              store: string | null;
              /** Raw price text shown on the card. Returned as a string because values may be masked or ranges. */
              price_text: string | null;
              /** Rating shown on the card. */
              rating: number | null;
              /** Review count shown on the card. */
              review_count: number | null;
              /** Additional card text, such as the full listing title. */
              description: string | null;
              [key: string]: unknown;
            }> | null;
            /** Follow-up questions suggested by the target. Uses the same [] and null semantics as citations. */
            suggested_followups: Array<string> | null;
            [key: string]: unknown;
          } | null;
          /** Screen recording; available only for done tasks and retained for 30 days. Always null for targets where recording is false. */
          video: {
            /** Signed download URL for the MP4 screen recording. Expires at expires_at; fetch the query again for a fresh URL. */
            url: string;
            /** 540 px wide JPEG of the recording's first frame. */
            poster_url: string | null;
            /** Expiration timestamp for both URLs, roughly 1 hour after the read. Unix timestamp in milliseconds. */
            expires_at: number;
            /** Video file size in bytes. */
            size_bytes: number | null;
            [key: string]: unknown;
          } | null;
          /** Task creation timestamp. Unix timestamp in milliseconds. */
          created_at: number;
          /** Last update timestamp. Unix timestamp in milliseconds. */
          updated_at: number;
          /** When execution started. Unix timestamp in milliseconds. */
          started_at: number | null;
          /** When the task reached its final status (done, failed, or unavailable); null before that. Unix timestamp in milliseconds. */
          finished_at: number | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List credit purchases, query charges, and adjustments, newest first. Pass next as before for the following page. */
    "geoeval.list_credit_transactions": {
      input: {
        /**
         * Results per page. Default 50, max 200.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
        /**
         * Return items older than this ID; pass next from the previous page.
         * @minLength 1
         */
        before?: string;
      };
      output: {
        /** Balance ledger entries, newest first. */
        transactions: Array<{
          /** Transaction ID. */
          id: string;
          /** Entry type: topup (credit purchase), charge (query billing), or adjust (support adjustment). */
          kind: string;
          /** Signed credit delta. */
          amount: number;
          /** Balance after this transaction. */
          balance_after: number;
          /** query_id for charge, top-up ID for topup, or null for adjust. */
          ref_id: string | null;
          /** Note on an adjustment; empty otherwise. */
          note: string;
          /** Transaction timestamp. Unix timestamp in milliseconds. */
          created_at: number;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; pass as the before parameter. null on the last page. */
        next: string | null;
        [key: string]: unknown;
      };
    };
    /** List query summaries across the account's API keys, newest first, without task results. Pass next as before for the following page. */
    "geoeval.list_queries": {
      input: {
        /**
         * Results per page. Default 50, max 200.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
        /**
         * Return items older than this ID; pass next from the previous page.
         * @minLength 1
         */
        before?: string;
      };
      output: {
        /** Queries across all your API keys, newest first. Excludes tasks and results. */
        queries: Array<{
          /** Query ID. */
          query_id: string;
          /** ID of the API key that submitted the query. */
          api_key_id: string;
          /** Submitted question. */
          query: string;
          /** Target IDs. */
          targets: Array<string>;
          /** Starts as pending, then transitions permanently to completed (all tasks reached done, failed, or unavailable), timeout (deadline passed first), or failed (could not be queued; see error). */
          status: string;
          /** Failure reason when status is failed. */
          error: string | null;
          /** When the query was accepted. Unix timestamp in milliseconds. */
          created_at: number;
          /** When the query left pending. Unix timestamp in milliseconds. */
          finished_at: number | null;
          /** Credits reserved while the query is pending. Resets to 0 once finalized. */
          credits_held: number;
          /** Total credits billed. null while pending; only done tasks are charged. */
          credits_charged: number | null;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; pass as the before parameter. null on the last page. */
        next: string | null;
        [key: string]: unknown;
      };
    };
    /** List available AI capture targets, recording support, and current per-task credit prices. */
    "geoeval.list_targets": {
      input: Record<string, never>;
      output: {
        /** Targets you can send a query to. */
        targets: Array<{
          /** Value to pass in the targets field when submitting a query, in the form <platform>-<surface>. */
          id: string;
          /** AI platform of the target, such as doubao. */
          platform: string;
          /** Platform surface where the question is asked. Either app (the Android app) or web (the web version). */
          surface: string;
          /** Whether tasks on this target include a screen recording. */
          recording: boolean;
          /** Credits charged per done task on this target. */
          price: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
