import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a conversation session for an existing chatbot, optionally supplying initial variables. */
    "gpt_trainer.create_session": {
      input: {
        /**
         * Chatbot UUID.
         * @minLength 1
         */
        chatbot_uuid: string;
        /** Flat initial variables to store in the session. */
        initial_variables?: Record<string, string | number | boolean | null>;
      };
      output: {
        /** Resource UUID. */
        uuid?: string;
        /** Creation timestamp. */
        created_at?: string;
        /** Last modification timestamp. */
        modified_at?: string;
        /** Session metadata, including submitted lead and identity data. */
        meta?: Record<string, unknown>;
        /** Initial session variables. */
        initial_variables?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Delete a conversation session by UUID. */
    "gpt_trainer.delete_session": {
      input: {
        /**
         * Session UUID.
         * @minLength 1
         */
        session_uuid: string;
      };
      output: {
        /** Whether deletion succeeded. */
        success?: boolean;
        [key: string]: unknown;
      };
    };
    /** Fetch one chatbot by UUID. */
    "gpt_trainer.get_chatbot": {
      input: {
        /**
         * Chatbot UUID.
         * @minLength 1
         */
        chatbot_uuid: string;
      };
      output: {
        /** Resource UUID. */
        uuid?: string;
        /** Creation timestamp. */
        created_at?: string;
        /** Last modification timestamp. */
        modified_at?: string;
        /** Chatbot name. */
        name?: string;
        /** Chatbot configuration. */
        meta?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Fetch one conversation session by UUID. */
    "gpt_trainer.get_session": {
      input: {
        /**
         * Session UUID.
         * @minLength 1
         */
        session_uuid: string;
      };
      output: {
        /** Resource UUID. */
        uuid?: string;
        /** Creation timestamp. */
        created_at?: string;
        /** Last modification timestamp. */
        modified_at?: string;
        /** Session metadata, including submitted lead and identity data. */
        meta?: Record<string, unknown>;
        /** Initial session variables. */
        initial_variables?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Fetch a session's conversation history as a plain-text transcript. */
    "gpt_trainer.get_session_history": {
      input: {
        /**
         * Session UUID.
         * @minLength 1
         */
        session_uuid: string;
      };
      output: {
        /** Complete response text. */
        text: string;
      };
    };
    /** List the chatbots belonging to the authenticated user. */
    "gpt_trainer.list_chatbots": {
      input: Record<string, never>;
      output: {
        /** Available chatbots. */
        chatbots: Array<{
          /** Resource UUID. */
          uuid?: string;
          /** Creation timestamp. */
          created_at?: string;
          /** Last modification timestamp. */
          modified_at?: string;
          /** Chatbot name. */
          name?: string;
          /** Chatbot configuration. */
          meta?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List stored messages and citations in a conversation session. */
    "gpt_trainer.list_messages": {
      input: {
        /**
         * Session UUID.
         * @minLength 1
         */
        session_uuid: string;
      };
      output: {
        /** Stored conversation messages. */
        messages: Array<{
          /** Resource UUID. */
          uuid?: string;
          /** Creation timestamp. */
          created_at?: string;
          /** Last modification timestamp. */
          modified_at?: string;
          /** User query. */
          query?: string;
          /** Assistant response. */
          response?: string;
          /** Generation finish reason. */
          finish_reason?: string;
          /** Citation data encoded as JSON. */
          cite_data_json?: string;
          /** Message metadata encoded as JSON. */
          meta_json?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List a chatbot's sessions, optionally filtered by inclusive creation timestamps. */
    "gpt_trainer.list_sessions": {
      input: {
        /**
         * Chatbot UUID.
         * @minLength 1
         */
        chatbot_uuid: string;
        /**
         * Inclusive creation start time; normalized to UTC with milliseconds.
         * @format date-time
         */
        start_timestamp?: string;
        /**
         * Inclusive creation end time; normalized to UTC with milliseconds.
         * @format date-time
         */
        end_timestamp?: string;
      };
      output: {
        /** Matching sessions. */
        sessions: Array<{
          /** Resource UUID. */
          uuid?: string;
          /** Creation timestamp. */
          created_at?: string;
          /** Last modification timestamp. */
          modified_at?: string;
          /** Session metadata, including submitted lead and identity data. */
          meta?: Record<string, unknown>;
          /** Initial session variables. */
          initial_variables?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
    };
    /** Send a query to a session and collect the streamed reply as text. Use list_messages afterward for stored message details and citations. */
    "gpt_trainer.send_message": {
      input: {
        /**
         * Session UUID.
         * @minLength 1
         */
        session_uuid: string;
        /**
         * User query to send.
         * @minLength 1
         */
        query: string;
      };
      output: {
        /** Complete response text. */
        text: string;
      };
    };
  }
}
