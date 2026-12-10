import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Answer the question a demo is waiting on (status input_required), using demo.input_request.id as request_id. Answers are single use. For login and verification_code requests, prefer sending a person the input_request.answer_url so the secret is typed into Demosmith directly. */
    "demosmith.answer_demo_question": {
      input: {
        /**
         * The Demosmith demo ID.
         * @format uuid
         */
        demo_id: string;
        /**
         * The input request ID from demo.input_request.id.
         * @format uuid
         */
        request_id: string;
        /**
         * The answer.
         * @minLength 1
         * @maxLength 2000
         */
        value: string;
      };
      output: {
        /** Whether Demosmith accepted the answer. */
        accepted: boolean;
        /** A Demosmith demo and its current progress. */
        demo: {
          /**
           * The demo ID.
           * @format uuid
           */
          id: string;
          /** The object type. */
          object: "demo";
          /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
          status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
          /** The current stage while in progress. */
          stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
          /** Progress of the current run. */
          progress?: {
            /** Completion percentage. */
            percent?: number;
            /** Estimated seconds until the demo finishes. */
            eta_seconds?: number | null;
            [key: string]: unknown;
          };
          /** Queue position while the demo waits for a recording slot. */
          queue?: {
            /** The demo's position in the queue. */
            position?: number | null;
            /** The number of demos in the queue. */
            total?: number | null;
            [key: string]: unknown;
          } | null;
          /**
           * The URL the demo was recorded from.
           * @format uri
           */
          url?: string;
          /** The task the demo was created with. */
          task?: string;
          /** The narration language code. */
          language?: string | null;
          /** A question the recorder is waiting on while the demo is input_required. */
          input_request?: {
            /**
             * The input request ID, used as request_id when answering.
             * @format uuid
             */
            id?: string;
            /** What the recorder is asking for. */
            kind?: "login" | "verification_code" | "question" | "confirmation";
            /** The question shown to whoever answers. */
            question?: string;
            /** Suggested answers, when the recorder has any. */
            suggestions?: Array<string>;
            /**
             * When the request expires. Without an answer the recorder continues if it can.
             * @format date-time
             */
            expires_at?: string;
            /**
             * The demo page in the Demosmith app, where a person can answer securely.
             * @format uri
             */
            answer_url?: string;
            [key: string]: unknown;
          } | null;
          /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
          video?: {
            /**
             * A link that plays the video in a browser or as a video source.
             * @format uri
             */
            url?: string;
            /**
             * A link that downloads the video as an MP4 file.
             * @format uri
             */
            download_url?: string;
            /**
             * When the links expire.
             * @format date-time
             */
            expires_at?: string;
            /** The video length in seconds. */
            duration_seconds?: number | null;
            /**
             * A thumbnail image link.
             * @format uri
             */
            thumbnail_url?: string | null;
            [key: string]: unknown;
          } | null;
          /** Why the demo failed. */
          failure?: {
            /** A description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          /**
           * The demo page in the Demosmith app.
           * @format uri
           */
          app_url?: string;
          /** Where the demo was created. */
          source?: "api" | "mcp" | "web";
          /** Caller-supplied values stored with the demo. */
          metadata?: Record<string, string>;
          /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
          check_again_in_seconds?: number;
          /**
           * When the demo was created.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the demo last changed.
           * @format date-time
           */
          updated_at?: string;
          /**
           * When the demo finished.
           * @format date-time
           */
          finished_at?: string | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Cancel a demo that has not finished yet. */
    "demosmith.cancel_demo": {
      input: {
        /**
         * The Demosmith demo ID.
         * @format uuid
         */
        demo_id: string;
      };
      output: {
        /**
         * The demo ID.
         * @format uuid
         */
        id: string;
        /** The object type. */
        object: "demo";
        /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
        status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
        /** The current stage while in progress. */
        stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
        /** Progress of the current run. */
        progress?: {
          /** Completion percentage. */
          percent?: number;
          /** Estimated seconds until the demo finishes. */
          eta_seconds?: number | null;
          [key: string]: unknown;
        };
        /** Queue position while the demo waits for a recording slot. */
        queue?: {
          /** The demo's position in the queue. */
          position?: number | null;
          /** The number of demos in the queue. */
          total?: number | null;
          [key: string]: unknown;
        } | null;
        /**
         * The URL the demo was recorded from.
         * @format uri
         */
        url?: string;
        /** The task the demo was created with. */
        task?: string;
        /** The narration language code. */
        language?: string | null;
        /** A question the recorder is waiting on while the demo is input_required. */
        input_request?: {
          /**
           * The input request ID, used as request_id when answering.
           * @format uuid
           */
          id?: string;
          /** What the recorder is asking for. */
          kind?: "login" | "verification_code" | "question" | "confirmation";
          /** The question shown to whoever answers. */
          question?: string;
          /** Suggested answers, when the recorder has any. */
          suggestions?: Array<string>;
          /**
           * When the request expires. Without an answer the recorder continues if it can.
           * @format date-time
           */
          expires_at?: string;
          /**
           * The demo page in the Demosmith app, where a person can answer securely.
           * @format uri
           */
          answer_url?: string;
          [key: string]: unknown;
        } | null;
        /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
        video?: {
          /**
           * A link that plays the video in a browser or as a video source.
           * @format uri
           */
          url?: string;
          /**
           * A link that downloads the video as an MP4 file.
           * @format uri
           */
          download_url?: string;
          /**
           * When the links expire.
           * @format date-time
           */
          expires_at?: string;
          /** The video length in seconds. */
          duration_seconds?: number | null;
          /**
           * A thumbnail image link.
           * @format uri
           */
          thumbnail_url?: string | null;
          [key: string]: unknown;
        } | null;
        /** Why the demo failed. */
        failure?: {
          /** A description of the failure. */
          message?: string;
          [key: string]: unknown;
        } | null;
        /**
         * The demo page in the Demosmith app.
         * @format uri
         */
        app_url?: string;
        /** Where the demo was created. */
        source?: "api" | "mcp" | "web";
        /** Caller-supplied values stored with the demo. */
        metadata?: Record<string, string>;
        /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
        check_again_in_seconds?: number;
        /**
         * When the demo was created.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the demo last changed.
         * @format date-time
         */
        updated_at?: string;
        /**
         * When the demo finished.
         * @format date-time
         */
        finished_at?: string | null;
        [key: string]: unknown;
      };
    };
    /** Check a URL and task before creating a demo. It is free and creates nothing. Returns ready, needs_answers with questions, or not_feasible. Answer the questions by calling it again with check_id and answers, then pass check_id to create_demo. */
    "demosmith.check_demo_prompt": {
      input: {
        /**
         * The URL of the web product to record, where the demo starts.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * What the demo should show, in plain words. The narration is written from this text, so keep wording you do not want spoken out of it. Exact voiceover lines can be scripted per step with Say: "...".
         * @minLength 5
         * @maxLength 8000
         */
        task: string;
        /**
         * The check_id from an earlier check or needs_answers result. It is valid for 1 hour and lets the request skip reading the task again.
         * @minLength 1
         */
        check_id?: string;
        /** Answers to the questions returned with a check_id. */
        answers?: Array<{
          /**
           * The question ID, such as q1.
           * @minLength 1
           */
          question_id: string;
          /**
           * The chosen choice ID, such as a or b. Login questions also accept later, which makes the recorder ask for the login when it reaches the sign-in page.
           * @minLength 1
           */
          choice_id: string;
          /** Values for the fields a choice asks for, keyed by field name. */
          fields?: Record<string, string>;
        }>;
        /** A login for the recorded site. Demosmith encrypts it on arrival, uses it only for the recording, and never returns it. */
        site_login?: {
          /**
           * The username or email to sign in with.
           * @minLength 1
           * @maxLength 320
           */
          username?: string;
          /**
           * The password to sign in with.
           * @minLength 1
           * @maxLength 512
           */
          password?: string;
        };
      };
      output: {
        /** ready means the task can be recorded, needs_answers means the questions must be answered first, and not_feasible means the task must be changed. */
        status?: "ready" | "needs_answers" | "not_feasible";
        /** Send this back with answers, or with create_demo. Valid for 1 hour. */
        check_id?: string;
        /** Questions to answer before the demo can be created. */
        questions?: Array<{
          /** The question ID to send as question_id. */
          id?: string;
          /** The question text. */
          question?: string;
          /** Why Demosmith is asking. */
          reason?: string | null;
          /** Whether an answer is required. */
          required?: boolean;
          /** The question kind. */
          kind?: "choice" | "login";
          /** The choices to answer with. */
          choices?: Array<{
            /** The choice ID to send as choice_id, such as a, b, or later on a login question. */
            id?: string;
            /** The choice text. */
            text?: string;
            /** Whether choosing it means the site needs a login. */
            is_login?: boolean;
            /** Whether the choice needs extra values in fields. */
            needs_input?: boolean;
            /** What to enter when the choice needs extra input. */
            input_prompt?: string | null;
            /** The fields to fill in when choosing it. */
            fields?: Array<{
              /** The field name, used as the key in fields. */
              name?: string;
              /** The field label. */
              label?: string;
              /** The field input type. */
              type?: string;
              /** Whether the field is required. */
              required?: boolean;
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Problems Demosmith found in the task. */
        warnings?: Array<{
          /** The warning code. */
          code?: string;
          /** The warning text. */
          message?: string;
          /** A suggested fix. */
          suggestion?: string | null;
          [key: string]: unknown;
        }>;
        /** An estimate for the recording. */
        estimate?: {
          /** The estimated recording length in seconds. */
          recording_seconds?: number;
          [key: string]: unknown;
        } | null;
        /** A message about the result, such as why the task is not feasible. */
        message?: string | null;
        [key: string]: unknown;
      };
    };
    /** Create and start a narrated demo video of a web product. Returns at once with status queued; the video usually takes 5 to 20 minutes, longer for long demos. The finished length uses the plan's AI minutes. The workspace Brand Kit is applied automatically. Fails with needs_answers or not_feasible when the task is unclear; run check_demo_prompt first to resolve that for free. */
    "demosmith.create_demo": {
      input: {
        /**
         * The URL of the web product to record, where the demo starts.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * What the demo should show, in plain words. The narration is written from this text, so keep wording you do not want spoken out of it. Exact voiceover lines can be scripted per step with Say: "...".
         * @minLength 5
         * @maxLength 8000
         */
        task: string;
        /**
         * The check_id from an earlier check or needs_answers result. It is valid for 1 hour and lets the request skip reading the task again.
         * @minLength 1
         */
        check_id?: string;
        /** Answers to the questions returned with a check_id. */
        answers?: Array<{
          /**
           * The question ID, such as q1.
           * @minLength 1
           */
          question_id: string;
          /**
           * The chosen choice ID, such as a or b. Login questions also accept later, which makes the recorder ask for the login when it reaches the sign-in page.
           * @minLength 1
           */
          choice_id: string;
          /** Values for the fields a choice asks for, keyed by field name. */
          fields?: Record<string, string>;
        }>;
        /** A login for the recorded site. Demosmith encrypts it on arrival, uses it only for the recording, and never returns it. */
        site_login?: {
          /**
           * The username or email to sign in with.
           * @minLength 1
           * @maxLength 320
           */
          username?: string;
          /**
           * The password to sign in with.
           * @minLength 1
           * @maxLength 512
           */
          password?: string;
        };
        /**
         * The narration language code from list_demo_options. Defaults to en-US.
         * @minLength 1
         */
        language?: string;
        /**
         * A voice name from list_demo_options. Defaults to Jessica.
         * @minLength 1
         */
        voice?: string;
        /** The narration tone. Defaults to conversational. */
        tone?: "conversational" | "professional" | "casual" | "friendly" | "authoritative";
        /** Whether to burn in captions. Defaults to true. */
        subtitles?: boolean;
        /** A music track from list_demo_options, or null for none. Defaults to none. */
        background_music?: string | null;
        /** The video resolution. Defaults to 1080p; 2k depends on the plan. */
        resolution?: "1080p" | "2k";
        /**
         * An HTTPS URL that receives this demo's signed webhook events, except demo.progress.
         * @format uri
         */
        callback_url?: string;
        /** Your own string values, returned on the demo and in webhook payloads. */
        metadata?: Record<string, string>;
        /**
         * A key that makes retries safe: sending the same key again returns the earlier demo instead of creating another.
         * @minLength 1
         * @maxLength 100
         */
        idempotency_key?: string;
      };
      output: {
        /**
         * The demo ID.
         * @format uuid
         */
        id: string;
        /** The object type. */
        object: "demo";
        /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
        status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
        /** The current stage while in progress. */
        stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
        /** Progress of the current run. */
        progress?: {
          /** Completion percentage. */
          percent?: number;
          /** Estimated seconds until the demo finishes. */
          eta_seconds?: number | null;
          [key: string]: unknown;
        };
        /** Queue position while the demo waits for a recording slot. */
        queue?: {
          /** The demo's position in the queue. */
          position?: number | null;
          /** The number of demos in the queue. */
          total?: number | null;
          [key: string]: unknown;
        } | null;
        /**
         * The URL the demo was recorded from.
         * @format uri
         */
        url?: string;
        /** The task the demo was created with. */
        task?: string;
        /** The narration language code. */
        language?: string | null;
        /** A question the recorder is waiting on while the demo is input_required. */
        input_request?: {
          /**
           * The input request ID, used as request_id when answering.
           * @format uuid
           */
          id?: string;
          /** What the recorder is asking for. */
          kind?: "login" | "verification_code" | "question" | "confirmation";
          /** The question shown to whoever answers. */
          question?: string;
          /** Suggested answers, when the recorder has any. */
          suggestions?: Array<string>;
          /**
           * When the request expires. Without an answer the recorder continues if it can.
           * @format date-time
           */
          expires_at?: string;
          /**
           * The demo page in the Demosmith app, where a person can answer securely.
           * @format uri
           */
          answer_url?: string;
          [key: string]: unknown;
        } | null;
        /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
        video?: {
          /**
           * A link that plays the video in a browser or as a video source.
           * @format uri
           */
          url?: string;
          /**
           * A link that downloads the video as an MP4 file.
           * @format uri
           */
          download_url?: string;
          /**
           * When the links expire.
           * @format date-time
           */
          expires_at?: string;
          /** The video length in seconds. */
          duration_seconds?: number | null;
          /**
           * A thumbnail image link.
           * @format uri
           */
          thumbnail_url?: string | null;
          [key: string]: unknown;
        } | null;
        /** Why the demo failed. */
        failure?: {
          /** A description of the failure. */
          message?: string;
          [key: string]: unknown;
        } | null;
        /**
         * The demo page in the Demosmith app.
         * @format uri
         */
        app_url?: string;
        /** Where the demo was created. */
        source?: "api" | "mcp" | "web";
        /** Caller-supplied values stored with the demo. */
        metadata?: Record<string, string>;
        /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
        check_again_in_seconds?: number;
        /**
         * When the demo was created.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the demo last changed.
         * @format date-time
         */
        updated_at?: string;
        /**
         * When the demo finished.
         * @format date-time
         */
        finished_at?: string | null;
        [key: string]: unknown;
      };
    };
    /** Add a webhook endpoint that receives signed demo events. Events are signed with the organization's signing secret, which is shown only on the Developers page. */
    "demosmith.create_webhook": {
      input: {
        /**
         * The HTTPS URL that receives signed events.
         * @format uri
         */
        url: string;
        /**
         * The event types to send. Defaults to every event except demo.progress; * means all events.
         * @minItems 1
         */
        events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
        /**
         * A description of the endpoint.
         * @maxLength 200
         */
        description?: string;
        /** Whether the endpoint receives events. Set false to pause it. */
        enabled?: boolean;
      };
      output: {
        /**
         * The webhook endpoint ID.
         * @format uuid
         */
        id?: string;
        /**
         * The URL that receives signed events.
         * @format uri
         */
        url?: string;
        /** The endpoint description. */
        description?: string;
        /** The event types the endpoint receives. */
        events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
        /** Whether the endpoint receives events. */
        enabled?: boolean;
        /**
         * When the endpoint was turned off.
         * @format date-time
         */
        disabled_at?: string | null;
        /** Why the endpoint was turned off. */
        disabled_reason?: string | null;
        /** Failed deliveries in a row. */
        consecutive_failures?: number;
        /**
         * When a delivery last succeeded.
         * @format date-time
         */
        last_success_at?: string | null;
        /**
         * When a delivery last failed.
         * @format date-time
         */
        last_failure_at?: string | null;
        /**
         * When the endpoint was created.
         * @format date-time
         */
        created_at?: string;
        [key: string]: unknown;
      };
    };
    /** Delete a webhook endpoint. Its pending retries are dropped. */
    "demosmith.delete_webhook": {
      input: {
        /**
         * The Demosmith webhook endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
      };
      output: {
        /** Whether the endpoint was deleted. */
        deleted: boolean;
        /**
         * The deleted endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
      };
    };
    /** Get who the API key belongs to and what the plan has left, such as remaining AI minutes. Useful before creating several demos. */
    "demosmith.get_account": {
      input: Record<string, never>;
      output: Record<string, unknown>;
    };
    /** Get a demo's status, progress, any pending question and, once completed, fresh video links that expire after 2 hours. */
    "demosmith.get_demo": {
      input: {
        /**
         * The Demosmith demo ID.
         * @format uuid
         */
        demo_id: string;
      };
      output: {
        /**
         * The demo ID.
         * @format uuid
         */
        id: string;
        /** The object type. */
        object: "demo";
        /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
        status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
        /** The current stage while in progress. */
        stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
        /** Progress of the current run. */
        progress?: {
          /** Completion percentage. */
          percent?: number;
          /** Estimated seconds until the demo finishes. */
          eta_seconds?: number | null;
          [key: string]: unknown;
        };
        /** Queue position while the demo waits for a recording slot. */
        queue?: {
          /** The demo's position in the queue. */
          position?: number | null;
          /** The number of demos in the queue. */
          total?: number | null;
          [key: string]: unknown;
        } | null;
        /**
         * The URL the demo was recorded from.
         * @format uri
         */
        url?: string;
        /** The task the demo was created with. */
        task?: string;
        /** The narration language code. */
        language?: string | null;
        /** A question the recorder is waiting on while the demo is input_required. */
        input_request?: {
          /**
           * The input request ID, used as request_id when answering.
           * @format uuid
           */
          id?: string;
          /** What the recorder is asking for. */
          kind?: "login" | "verification_code" | "question" | "confirmation";
          /** The question shown to whoever answers. */
          question?: string;
          /** Suggested answers, when the recorder has any. */
          suggestions?: Array<string>;
          /**
           * When the request expires. Without an answer the recorder continues if it can.
           * @format date-time
           */
          expires_at?: string;
          /**
           * The demo page in the Demosmith app, where a person can answer securely.
           * @format uri
           */
          answer_url?: string;
          [key: string]: unknown;
        } | null;
        /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
        video?: {
          /**
           * A link that plays the video in a browser or as a video source.
           * @format uri
           */
          url?: string;
          /**
           * A link that downloads the video as an MP4 file.
           * @format uri
           */
          download_url?: string;
          /**
           * When the links expire.
           * @format date-time
           */
          expires_at?: string;
          /** The video length in seconds. */
          duration_seconds?: number | null;
          /**
           * A thumbnail image link.
           * @format uri
           */
          thumbnail_url?: string | null;
          [key: string]: unknown;
        } | null;
        /** Why the demo failed. */
        failure?: {
          /** A description of the failure. */
          message?: string;
          [key: string]: unknown;
        } | null;
        /**
         * The demo page in the Demosmith app.
         * @format uri
         */
        app_url?: string;
        /** Where the demo was created. */
        source?: "api" | "mcp" | "web";
        /** Caller-supplied values stored with the demo. */
        metadata?: Record<string, string>;
        /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
        check_again_in_seconds?: number;
        /**
         * When the demo was created.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the demo last changed.
         * @format date-time
         */
        updated_at?: string;
        /**
         * When the demo finished.
         * @format date-time
         */
        finished_at?: string | null;
        [key: string]: unknown;
      };
    };
    /** Get a webhook endpoint, including whether it was turned off after repeated failures. */
    "demosmith.get_webhook": {
      input: {
        /**
         * The Demosmith webhook endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
      };
      output: {
        /**
         * The webhook endpoint ID.
         * @format uuid
         */
        id?: string;
        /**
         * The URL that receives signed events.
         * @format uri
         */
        url?: string;
        /** The endpoint description. */
        description?: string;
        /** The event types the endpoint receives. */
        events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
        /** Whether the endpoint receives events. */
        enabled?: boolean;
        /**
         * When the endpoint was turned off.
         * @format date-time
         */
        disabled_at?: string | null;
        /** Why the endpoint was turned off. */
        disabled_reason?: string | null;
        /** Failed deliveries in a row. */
        consecutive_failures?: number;
        /**
         * When a delivery last succeeded.
         * @format date-time
         */
        last_success_at?: string | null;
        /**
         * When a delivery last failed.
         * @format date-time
         */
        last_failure_at?: string | null;
        /**
         * When the endpoint was created.
         * @format date-time
         */
        created_at?: string;
        [key: string]: unknown;
      };
    };
    /** List the last 100 webhook deliveries of one demo's events, to webhook endpoints and to its callback_url, newest first. */
    "demosmith.list_demo_deliveries": {
      input: {
        /**
         * The Demosmith demo ID.
         * @format uuid
         */
        demo_id: string;
      };
      output: {
        /** The deliveries, newest first. */
        results: Array<{
          /**
           * The delivery ID.
           * @format uuid
           */
          id?: string;
          /** The event ID, equal to the webhook-id header and stable across retries. */
          event_id?: string;
          /** The event type, such as demo.completed. */
          event_type?: string;
          /**
           * The demo the event is about.
           * @format uuid
           */
          demo_id?: string | null;
          /** The delivery status. */
          status?: "pending" | "succeeded" | "failed" | "abandoned";
          /** How many times delivery was attempted. */
          attempts?: number;
          /** The HTTP status of the last attempt. */
          last_status_code?: number | null;
          /** The error of the last attempt. */
          last_error?: string | null;
          /** How long the last attempt took, in milliseconds. */
          last_duration_ms?: number | null;
          /**
           * When the next retry is due.
           * @format date-time
           */
          next_attempt_at?: string | null;
          /**
           * When the delivery was created.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the delivery succeeded.
           * @format date-time
           */
          delivered_at?: string | null;
          /** Where the event went: a webhook endpoint, the demo's callback_url, or an endpoint deleted since. */
          target?: "endpoint" | "callback_url" | "deleted_endpoint";
          /**
           * The webhook endpoint the event went to.
           * @format uuid
           */
          endpoint_id?: string | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the languages, voices, tones, background music tracks and resolutions accepted by create_demo. */
    "demosmith.list_demo_options": {
      input: {
        /**
         * Only return voices that speak this language code, such as en-US.
         * @minLength 1
         */
        language?: string;
      };
      output: Record<string, unknown>;
    };
    /** List the organization's demos, newest first. */
    "demosmith.list_demos": {
      input: {
        /** Only return demos with this status. */
        status?: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
        /** Only return demos created from this source. */
        source?: "api" | "mcp" | "web";
        /**
         * The page number, starting at 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Demos per page. Defaults to 30.
         * @minimum 1
         * @maximum 100
         */
        page_size?: number;
      };
      output: {
        /** The total number of matching demos. */
        count?: number;
        /** The next page link, or null on the last page. Request page + 1 to continue. */
        next?: string | null;
        /** The previous page link, or null on the first page. */
        previous?: string | null;
        /** The demos on this page. */
        results: Array<{
          /**
           * The demo ID.
           * @format uuid
           */
          id: string;
          /** The object type. */
          object: "demo";
          /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
          status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
          /** The current stage while in progress. */
          stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
          /** Progress of the current run. */
          progress?: {
            /** Completion percentage. */
            percent?: number;
            /** Estimated seconds until the demo finishes. */
            eta_seconds?: number | null;
            [key: string]: unknown;
          };
          /** Queue position while the demo waits for a recording slot. */
          queue?: {
            /** The demo's position in the queue. */
            position?: number | null;
            /** The number of demos in the queue. */
            total?: number | null;
            [key: string]: unknown;
          } | null;
          /**
           * The URL the demo was recorded from.
           * @format uri
           */
          url?: string;
          /** The task the demo was created with. */
          task?: string;
          /** The narration language code. */
          language?: string | null;
          /** A question the recorder is waiting on while the demo is input_required. */
          input_request?: {
            /**
             * The input request ID, used as request_id when answering.
             * @format uuid
             */
            id?: string;
            /** What the recorder is asking for. */
            kind?: "login" | "verification_code" | "question" | "confirmation";
            /** The question shown to whoever answers. */
            question?: string;
            /** Suggested answers, when the recorder has any. */
            suggestions?: Array<string>;
            /**
             * When the request expires. Without an answer the recorder continues if it can.
             * @format date-time
             */
            expires_at?: string;
            /**
             * The demo page in the Demosmith app, where a person can answer securely.
             * @format uri
             */
            answer_url?: string;
            [key: string]: unknown;
          } | null;
          /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
          video?: {
            /**
             * A link that plays the video in a browser or as a video source.
             * @format uri
             */
            url?: string;
            /**
             * A link that downloads the video as an MP4 file.
             * @format uri
             */
            download_url?: string;
            /**
             * When the links expire.
             * @format date-time
             */
            expires_at?: string;
            /** The video length in seconds. */
            duration_seconds?: number | null;
            /**
             * A thumbnail image link.
             * @format uri
             */
            thumbnail_url?: string | null;
            [key: string]: unknown;
          } | null;
          /** Why the demo failed. */
          failure?: {
            /** A description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          /**
           * The demo page in the Demosmith app.
           * @format uri
           */
          app_url?: string;
          /** Where the demo was created. */
          source?: "api" | "mcp" | "web";
          /** Caller-supplied values stored with the demo. */
          metadata?: Record<string, string>;
          /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
          check_again_in_seconds?: number;
          /**
           * When the demo was created.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the demo last changed.
           * @format date-time
           */
          updated_at?: string;
          /**
           * When the demo finished.
           * @format date-time
           */
          finished_at?: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the last 100 deliveries to a webhook endpoint, newest first. */
    "demosmith.list_webhook_deliveries": {
      input: {
        /**
         * The Demosmith webhook endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
      };
      output: {
        /** The deliveries, newest first. */
        results: Array<{
          /**
           * The delivery ID.
           * @format uuid
           */
          id?: string;
          /** The event ID, equal to the webhook-id header and stable across retries. */
          event_id?: string;
          /** The event type, such as demo.completed. */
          event_type?: string;
          /**
           * The demo the event is about.
           * @format uuid
           */
          demo_id?: string | null;
          /** The delivery status. */
          status?: "pending" | "succeeded" | "failed" | "abandoned";
          /** How many times delivery was attempted. */
          attempts?: number;
          /** The HTTP status of the last attempt. */
          last_status_code?: number | null;
          /** The error of the last attempt. */
          last_error?: string | null;
          /** How long the last attempt took, in milliseconds. */
          last_duration_ms?: number | null;
          /**
           * When the next retry is due.
           * @format date-time
           */
          next_attempt_at?: string | null;
          /**
           * When the delivery was created.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the delivery succeeded.
           * @format date-time
           */
          delivered_at?: string | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's webhook endpoints. */
    "demosmith.list_webhooks": {
      input: Record<string, never>;
      output: {
        /** The webhook endpoints. */
        results: Array<{
          /**
           * The webhook endpoint ID.
           * @format uuid
           */
          id?: string;
          /**
           * The URL that receives signed events.
           * @format uri
           */
          url?: string;
          /** The endpoint description. */
          description?: string;
          /** The event types the endpoint receives. */
          events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
          /** Whether the endpoint receives events. */
          enabled?: boolean;
          /**
           * When the endpoint was turned off.
           * @format date-time
           */
          disabled_at?: string | null;
          /** Why the endpoint was turned off. */
          disabled_reason?: string | null;
          /** Failed deliveries in a row. */
          consecutive_failures?: number;
          /**
           * When a delivery last succeeded.
           * @format date-time
           */
          last_success_at?: string | null;
          /**
           * When a delivery last failed.
           * @format date-time
           */
          last_failure_at?: string | null;
          /**
           * When the endpoint was created.
           * @format date-time
           */
          created_at?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Send a signed ping event to a webhook endpoint now and report how it answered. */
    "demosmith.test_webhook": {
      input: {
        /**
         * The Demosmith webhook endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
      };
      output: {
        /** Whether the endpoint answered with a 2xx status. */
        delivered?: boolean;
        /** The HTTP status the endpoint answered with. */
        status_code?: number | null;
        /** How long the delivery took, in milliseconds. */
        duration_ms?: number;
        /** Why the delivery failed. */
        error?: string | null;
        [key: string]: unknown;
      };
    };
    /** Change a webhook endpoint's URL, events or description, or pause or turn it back on. */
    "demosmith.update_webhook": {
      input: {
        /**
         * The Demosmith webhook endpoint ID.
         * @format uuid
         */
        endpoint_id: string;
        /**
         * The HTTPS URL that receives signed events.
         * @format uri
         */
        url?: string;
        /**
         * The event types to send. Defaults to every event except demo.progress; * means all events.
         * @minItems 1
         */
        events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
        /**
         * A description of the endpoint.
         * @maxLength 200
         */
        description?: string;
        /** Whether the endpoint receives events. Set false to pause it. */
        enabled?: boolean;
      };
      output: {
        /**
         * The webhook endpoint ID.
         * @format uuid
         */
        id?: string;
        /**
         * The URL that receives signed events.
         * @format uri
         */
        url?: string;
        /** The endpoint description. */
        description?: string;
        /** The event types the endpoint receives. */
        events?: Array<"demo.queued" | "demo.started" | "demo.progress" | "demo.input_required" | "demo.completed" | "demo.failed" | "demo.canceled" | "*">;
        /** Whether the endpoint receives events. */
        enabled?: boolean;
        /**
         * When the endpoint was turned off.
         * @format date-time
         */
        disabled_at?: string | null;
        /** Why the endpoint was turned off. */
        disabled_reason?: string | null;
        /** Failed deliveries in a row. */
        consecutive_failures?: number;
        /**
         * When a delivery last succeeded.
         * @format date-time
         */
        last_success_at?: string | null;
        /**
         * When a delivery last failed.
         * @format date-time
         */
        last_failure_at?: string | null;
        /**
         * When the endpoint was created.
         * @format date-time
         */
        created_at?: string;
        [key: string]: unknown;
      };
    };
    /** Poll a demo until it completes, fails, is canceled or needs an answer, or until the timeout. Polls at the pace Demosmith asks for. A whole demo usually takes longer than one call can wait, so call it again while timed_out is true. */
    "demosmith.wait_for_demo": {
      input: {
        /**
         * The Demosmith demo ID.
         * @format uuid
         */
        demo_id: string;
        /**
         * How long to wait before returning the current state. Defaults to 120.
         * @minimum 0
         * @maximum 600
         */
        timeout_seconds?: number;
      };
      output: {
        /** A Demosmith demo and its current progress. */
        demo: {
          /**
           * The demo ID.
           * @format uuid
           */
          id: string;
          /** The object type. */
          object: "demo";
          /** The demo status. input_required means the recorder is waiting for an answer. A demo being edited in the app stays completed with its current video. */
          status: "queued" | "in_progress" | "input_required" | "completed" | "failed" | "canceled";
          /** The current stage while in progress. */
          stage?: "recording" | "analyzing" | "narrating" | "editing" | "rendering" | null;
          /** Progress of the current run. */
          progress?: {
            /** Completion percentage. */
            percent?: number;
            /** Estimated seconds until the demo finishes. */
            eta_seconds?: number | null;
            [key: string]: unknown;
          };
          /** Queue position while the demo waits for a recording slot. */
          queue?: {
            /** The demo's position in the queue. */
            position?: number | null;
            /** The number of demos in the queue. */
            total?: number | null;
            [key: string]: unknown;
          } | null;
          /**
           * The URL the demo was recorded from.
           * @format uri
           */
          url?: string;
          /** The task the demo was created with. */
          task?: string;
          /** The narration language code. */
          language?: string | null;
          /** A question the recorder is waiting on while the demo is input_required. */
          input_request?: {
            /**
             * The input request ID, used as request_id when answering.
             * @format uuid
             */
            id?: string;
            /** What the recorder is asking for. */
            kind?: "login" | "verification_code" | "question" | "confirmation";
            /** The question shown to whoever answers. */
            question?: string;
            /** Suggested answers, when the recorder has any. */
            suggestions?: Array<string>;
            /**
             * When the request expires. Without an answer the recorder continues if it can.
             * @format date-time
             */
            expires_at?: string;
            /**
             * The demo page in the Demosmith app, where a person can answer securely.
             * @format uri
             */
            answer_url?: string;
            [key: string]: unknown;
          } | null;
          /** The finished video. Every link expires after 2 hours; get the demo again for fresh links. */
          video?: {
            /**
             * A link that plays the video in a browser or as a video source.
             * @format uri
             */
            url?: string;
            /**
             * A link that downloads the video as an MP4 file.
             * @format uri
             */
            download_url?: string;
            /**
             * When the links expire.
             * @format date-time
             */
            expires_at?: string;
            /** The video length in seconds. */
            duration_seconds?: number | null;
            /**
             * A thumbnail image link.
             * @format uri
             */
            thumbnail_url?: string | null;
            [key: string]: unknown;
          } | null;
          /** Why the demo failed. */
          failure?: {
            /** A description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          /**
           * The demo page in the Demosmith app.
           * @format uri
           */
          app_url?: string;
          /** Where the demo was created. */
          source?: "api" | "mcp" | "web";
          /** Caller-supplied values stored with the demo. */
          metadata?: Record<string, string>;
          /** Seconds to wait before polling again: about 15 while queued, 30 while recording or waiting for an answer, then 30 to 90. It is 0 once the demo has finished. */
          check_again_in_seconds?: number;
          /**
           * When the demo was created.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the demo last changed.
           * @format date-time
           */
          updated_at?: string;
          /**
           * When the demo finished.
           * @format date-time
           */
          finished_at?: string | null;
          [key: string]: unknown;
        };
        /** Whether the wait ended at the timeout while the demo was still running. */
        timed_out: boolean;
      };
    };
  }
}
