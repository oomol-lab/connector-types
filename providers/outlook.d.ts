import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Attach a file from a public URL to a draft without sending it. Files below 3 MiB must fit a 4 MiB JSON request; files from 3 to 150 MiB use an upload session. Mailbox and storage limits apply. */
    "outlook.add_attachment": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Attachment downloaded from a public URL. */
        file: {
          /**
           * Public HTTP or HTTPS URL of the file.
           * @format uri
           */
          fileUrl: string;
          /**
           * Filename override.
           * @minLength 1
           */
          name?: string;
          /**
           * MIME type override.
           * @minLength 1
           */
          mimeType?: string;
        };
      };
      output: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Attachment ID returned by list_attachments.
         * @minLength 1
         */
        attachmentId: string;
        /** Attachment filename. */
        name: string;
        /**
         * File size in bytes.
         * @minimum 0
         */
        sizeBytes: number;
      };
    };
    /** Move an Outlook message to the mailbox's Archive folder. Use the returned message ID for subsequent operations. This does not move messages to an Exchange Online archive mailbox. */
    "outlook.archive_message": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Request immutable Outlook message IDs. */
        immutableId?: boolean;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Move up to 500 Outlook messages to the Archive folder in the same mailbox. Returns each resulting message ID. */
    "outlook.batch_archive_messages": {
      input: {
        /**
         * Distinct Outlook message IDs to process in order of input.
         * @minItems 1
         * @maxItems 500
         */
        messageIds: Array<string>;
        /** Return immutable message IDs that survive moves within the same mailbox. Repeat on every page or delta request. */
        immutableId?: boolean;
      };
      output: {
        /**
         * Number of messages requested.
         * @minimum 0
         */
        total: number;
        /**
         * Confirmed successes.
         * @minimum 0
         */
        succeeded: number;
        /**
         * Rejected or unattempted operations.
         * @minimum 0
         */
        failed: number;
        /**
         * Operations without an unambiguous result.
         * @minimum 0
         */
        unknown: number;
        /** One outcome per input ID, in input order. */
        results: Array<{
          /**
           * Outlook message ID.
           * @minLength 1
           */
          messageId: string;
          /** Operation outcome. */
          outcome: "succeeded" | "failed" | "unknown";
          /** HTTP status when available. */
          status?: number;
          /** Graph error code, BatchRejected, NotAttempted or UnknownBatchResult. */
          code?: string;
          /**
           * Suggested retry delay in seconds.
           * @minimum 0
           */
          retryAfterSeconds?: number;
          /**
           * Resulting message ID after a move, archive or update requesting immutable IDs.
           * @minLength 1
           */
          newMessageId?: string;
          /** Outlook message resource. */
          message?: {
            /**
             * Message ID.
             * @minLength 1
             */
            id?: string;
            /** Message subject. */
            subject?: string;
            /** Preview snippet of the message body. */
            bodyPreview?: string;
            /** Message importance. */
            importance?: string;
            /** Whether the message is marked as read. */
            isRead?: boolean;
            /** Whether the message is a draft. */
            isDraft?: boolean;
            /** Web URL for the message in Outlook. */
            webLink?: string;
            /** A generic JSON object returned by Microsoft Graph. */
            body?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            sender?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            from?: Record<string, unknown>;
            /** Primary recipients. */
            toRecipients?: Array<Record<string, unknown>>;
            /** Cc recipients. */
            ccRecipients?: Array<Record<string, unknown>>;
            /** Bcc recipients. */
            bccRecipients?: Array<Record<string, unknown>>;
            /** Reply-to recipients. */
            replyTo?: Array<Record<string, unknown>>;
            /** A generic JSON object returned by Microsoft Graph. */
            flag?: Record<string, unknown>;
            [key: string]: unknown;
          };
        }>;
      };
    };
    /** Use standard Graph deletion on up to 500 messages. To explicitly move to Deleted Items, use batch_move_messages with destinationId deleteditems. */
    "outlook.batch_delete_messages": {
      input: {
        /**
         * Distinct Outlook message IDs to process in order of input.
         * @minItems 1
         * @maxItems 500
         */
        messageIds: Array<string>;
      };
      output: {
        /**
         * Number of messages requested.
         * @minimum 0
         */
        total: number;
        /**
         * Confirmed successes.
         * @minimum 0
         */
        succeeded: number;
        /**
         * Rejected or unattempted operations.
         * @minimum 0
         */
        failed: number;
        /**
         * Operations without an unambiguous result.
         * @minimum 0
         */
        unknown: number;
        /** One outcome per input ID, in input order. */
        results: Array<{
          /**
           * Outlook message ID.
           * @minLength 1
           */
          messageId: string;
          /** Operation outcome. */
          outcome: "succeeded" | "failed" | "unknown";
          /** HTTP status when available. */
          status?: number;
          /** Graph error code, BatchRejected, NotAttempted or UnknownBatchResult. */
          code?: string;
          /**
           * Suggested retry delay in seconds.
           * @minimum 0
           */
          retryAfterSeconds?: number;
          /**
           * Resulting message ID after a move, archive or update requesting immutable IDs.
           * @minLength 1
           */
          newMessageId?: string;
          /** Outlook message resource. */
          message?: {
            /**
             * Message ID.
             * @minLength 1
             */
            id?: string;
            /** Message subject. */
            subject?: string;
            /** Preview snippet of the message body. */
            bodyPreview?: string;
            /** Message importance. */
            importance?: string;
            /** Whether the message is marked as read. */
            isRead?: boolean;
            /** Whether the message is a draft. */
            isDraft?: boolean;
            /** Web URL for the message in Outlook. */
            webLink?: string;
            /** A generic JSON object returned by Microsoft Graph. */
            body?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            sender?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            from?: Record<string, unknown>;
            /** Primary recipients. */
            toRecipients?: Array<Record<string, unknown>>;
            /** Cc recipients. */
            ccRecipients?: Array<Record<string, unknown>>;
            /** Bcc recipients. */
            bccRecipients?: Array<Record<string, unknown>>;
            /** Reply-to recipients. */
            replyTo?: Array<Record<string, unknown>>;
            /** A generic JSON object returned by Microsoft Graph. */
            flag?: Record<string, unknown>;
            [key: string]: unknown;
          };
        }>;
      };
    };
    /** Get up to 20 Outlook messages by ID. Returns summary fields unless select requests other fields, such as body. */
    "outlook.batch_get_messages": {
      input: {
        /**
         * Distinct Outlook message IDs.
         * @minItems 1
         * @maxItems 20
         */
        messageIds: Array<string>;
        /**
         * Message fields to request from Graph; id is always included.
         * @minItems 1
         */
        select?: Array<string>;
        /** Preferred Outlook body content type for the response. */
        bodyContentType?: "text" | "html";
        /** Return immutable message IDs that survive moves within the same mailbox. Repeat on every page or delta request. */
        immutableId?: boolean;
      };
      output: {
        /**
         * Number of messages requested.
         * @minimum 0
         */
        total: number;
        /**
         * Confirmed successes.
         * @minimum 0
         */
        succeeded: number;
        /**
         * Rejected or unattempted operations.
         * @minimum 0
         */
        failed: number;
        /**
         * Operations without an unambiguous result.
         * @minimum 0
         */
        unknown: number;
        /** One outcome per input ID, in input order. */
        results: Array<{
          /**
           * Outlook message ID.
           * @minLength 1
           */
          messageId: string;
          /** Operation outcome. */
          outcome: "succeeded" | "failed" | "unknown";
          /** HTTP status when available. */
          status?: number;
          /** Graph error code, BatchRejected, NotAttempted or UnknownBatchResult. */
          code?: string;
          /**
           * Suggested retry delay in seconds.
           * @minimum 0
           */
          retryAfterSeconds?: number;
          /**
           * Resulting message ID after a move, archive or update requesting immutable IDs.
           * @minLength 1
           */
          newMessageId?: string;
          /** Outlook message resource. */
          message?: {
            /**
             * Message ID.
             * @minLength 1
             */
            id?: string;
            /** Message subject. */
            subject?: string;
            /** Preview snippet of the message body. */
            bodyPreview?: string;
            /** Message importance. */
            importance?: string;
            /** Whether the message is marked as read. */
            isRead?: boolean;
            /** Whether the message is a draft. */
            isDraft?: boolean;
            /** Web URL for the message in Outlook. */
            webLink?: string;
            /** A generic JSON object returned by Microsoft Graph. */
            body?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            sender?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            from?: Record<string, unknown>;
            /** Primary recipients. */
            toRecipients?: Array<Record<string, unknown>>;
            /** Cc recipients. */
            ccRecipients?: Array<Record<string, unknown>>;
            /** Bcc recipients. */
            bccRecipients?: Array<Record<string, unknown>>;
            /** Reply-to recipients. */
            replyTo?: Array<Record<string, unknown>>;
            /** A generic JSON object returned by Microsoft Graph. */
            flag?: Record<string, unknown>;
            [key: string]: unknown;
          };
        }>;
      };
    };
    /** Move up to 500 Outlook messages to the same folder. Use newMessageId from each successful result. */
    "outlook.batch_move_messages": {
      input: {
        /**
         * Distinct Outlook message IDs to process in order of input.
         * @minItems 1
         * @maxItems 500
         */
        messageIds: Array<string>;
        /**
         * Destination folder ID or well-known name, such as inbox, archive, or deleteditems.
         * @minLength 1
         */
        destinationId: string;
        /** Return immutable message IDs that survive moves within the same mailbox. Repeat on every page or delta request. */
        immutableId?: boolean;
      };
      output: {
        /**
         * Number of messages requested.
         * @minimum 0
         */
        total: number;
        /**
         * Confirmed successes.
         * @minimum 0
         */
        succeeded: number;
        /**
         * Rejected or unattempted operations.
         * @minimum 0
         */
        failed: number;
        /**
         * Operations without an unambiguous result.
         * @minimum 0
         */
        unknown: number;
        /** One outcome per input ID, in input order. */
        results: Array<{
          /**
           * Outlook message ID.
           * @minLength 1
           */
          messageId: string;
          /** Operation outcome. */
          outcome: "succeeded" | "failed" | "unknown";
          /** HTTP status when available. */
          status?: number;
          /** Graph error code, BatchRejected, NotAttempted or UnknownBatchResult. */
          code?: string;
          /**
           * Suggested retry delay in seconds.
           * @minimum 0
           */
          retryAfterSeconds?: number;
          /**
           * Resulting message ID after a move, archive or update requesting immutable IDs.
           * @minLength 1
           */
          newMessageId?: string;
          /** Outlook message resource. */
          message?: {
            /**
             * Message ID.
             * @minLength 1
             */
            id?: string;
            /** Message subject. */
            subject?: string;
            /** Preview snippet of the message body. */
            bodyPreview?: string;
            /** Message importance. */
            importance?: string;
            /** Whether the message is marked as read. */
            isRead?: boolean;
            /** Whether the message is a draft. */
            isDraft?: boolean;
            /** Web URL for the message in Outlook. */
            webLink?: string;
            /** A generic JSON object returned by Microsoft Graph. */
            body?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            sender?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            from?: Record<string, unknown>;
            /** Primary recipients. */
            toRecipients?: Array<Record<string, unknown>>;
            /** Cc recipients. */
            ccRecipients?: Array<Record<string, unknown>>;
            /** Bcc recipients. */
            bccRecipients?: Array<Record<string, unknown>>;
            /** Reply-to recipients. */
            replyTo?: Array<Record<string, unknown>>;
            /** A generic JSON object returned by Microsoft Graph. */
            flag?: Record<string, unknown>;
            [key: string]: unknown;
          };
        }>;
      };
    };
    /** Apply the same read state, categories, follow-up flag or Focused Inbox classification to up to 500 messages. */
    "outlook.batch_update_messages": {
      input: Record<string, unknown>;
      output: {
        /**
         * Number of messages requested.
         * @minimum 0
         */
        total: number;
        /**
         * Confirmed successes.
         * @minimum 0
         */
        succeeded: number;
        /**
         * Rejected or unattempted operations.
         * @minimum 0
         */
        failed: number;
        /**
         * Operations without an unambiguous result.
         * @minimum 0
         */
        unknown: number;
        /** One outcome per input ID, in input order. */
        results: Array<{
          /**
           * Outlook message ID.
           * @minLength 1
           */
          messageId: string;
          /** Operation outcome. */
          outcome: "succeeded" | "failed" | "unknown";
          /** HTTP status when available. */
          status?: number;
          /** Graph error code, BatchRejected, NotAttempted or UnknownBatchResult. */
          code?: string;
          /**
           * Suggested retry delay in seconds.
           * @minimum 0
           */
          retryAfterSeconds?: number;
          /**
           * Resulting message ID after a move, archive or update requesting immutable IDs.
           * @minLength 1
           */
          newMessageId?: string;
          /** Outlook message resource. */
          message?: {
            /**
             * Message ID.
             * @minLength 1
             */
            id?: string;
            /** Message subject. */
            subject?: string;
            /** Preview snippet of the message body. */
            bodyPreview?: string;
            /** Message importance. */
            importance?: string;
            /** Whether the message is marked as read. */
            isRead?: boolean;
            /** Whether the message is a draft. */
            isDraft?: boolean;
            /** Web URL for the message in Outlook. */
            webLink?: string;
            /** A generic JSON object returned by Microsoft Graph. */
            body?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            sender?: Record<string, unknown>;
            /** A generic JSON object returned by Microsoft Graph. */
            from?: Record<string, unknown>;
            /** Primary recipients. */
            toRecipients?: Array<Record<string, unknown>>;
            /** Cc recipients. */
            ccRecipients?: Array<Record<string, unknown>>;
            /** Bcc recipients. */
            bccRecipients?: Array<Record<string, unknown>>;
            /** Reply-to recipients. */
            replyTo?: Array<Record<string, unknown>>;
            /** A generic JSON object returned by Microsoft Graph. */
            flag?: Record<string, unknown>;
            [key: string]: unknown;
          };
        }>;
      };
    };
    /** Copy an Outlook message to a folder in the same mailbox. Returns the new message; the original is unchanged. */
    "outlook.copy_message": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Destination folder ID or well-known name, such as inbox, archive, or deleteditems.
         * @minLength 1
         */
        destinationId: string;
        /** Return immutable message IDs that survive moves within the same mailbox. Repeat on every page or delta request. */
        immutableId?: boolean;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** A generic JSON object returned by Microsoft Graph. */
        body?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        sender?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        from?: Record<string, unknown>;
        /** Primary recipients. */
        toRecipients?: Array<Record<string, unknown>>;
        /** Cc recipients. */
        ccRecipients?: Array<Record<string, unknown>>;
        /** Bcc recipients. */
        bccRecipients?: Array<Record<string, unknown>>;
        /** Reply-to recipients. */
        replyTo?: Array<Record<string, unknown>>;
        /** A generic JSON object returned by Microsoft Graph. */
        flag?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create an Outlook master category with a unique name and color. */
    "outlook.create_category": {
      input: {
        /**
         * Unique display name of the Outlook master category.
         * @minLength 1
         * @pattern \S
         */
        displayName: string;
        /** Outlook color preset, or none to clear the color. */
        color: "none" | "preset0" | "preset1" | "preset2" | "preset3" | "preset4" | "preset5" | "preset6" | "preset7" | "preset8" | "preset9" | "preset10" | "preset11" | "preset12" | "preset13" | "preset14" | "preset15" | "preset16" | "preset17" | "preset18" | "preset19" | "preset20" | "preset21" | "preset22" | "preset23" | "preset24";
      };
      output: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        id?: string;
        /**
         * Unique display name of the Outlook master category.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Outlook color preset. */
        color?: string;
        [key: string]: unknown;
      };
    };
    /** Create a new Outlook draft message with subject, body, recipients, and other writable message properties. */
    "outlook.create_draft": {
      input: {
        /** Subject line for the draft message. */
        subject: string;
        /** Body content for the draft message. */
        body: string;
        /** Whether the draft body is already HTML content. */
        isHtml?: boolean;
        /** Primary recipients for the draft message. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients for the draft message. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients for the draft message. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Reply-to recipients for the draft message. */
        replyTo?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Message importance. */
        importance?: "low" | "normal" | "high";
        /** Categories to apply to the draft. */
        categories?: Array<string>;
        /**
         * Files to include in this request (under 3 MiB combined; the encoded request must fit 4 MiB). Use add_attachment on a draft for larger files.
         * @minItems 1
         * @maxItems 20
         */
        attachments?: Array<{
          /**
           * Public HTTP or HTTPS URL of the file.
           * @format uri
           */
          fileUrl: string;
          /**
           * Filename override.
           * @minLength 1
           */
          name?: string;
          /**
           * MIME type override.
           * @minLength 1
           */
          mimeType?: string;
        }>;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a draft forwarding a message to the specified recipients without sending it. */
    "outlook.create_forward_draft": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to prepend to the original message. Do not combine with body. */
        comment?: string;
        /** Replacement message body. Do not combine with comment. */
        body?: string;
        /** Whether the replacement body is HTML. */
        isHtml?: boolean;
        /**
         * Primary recipients of the forwarded message.
         * @minItems 1
         */
        toRecipients: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** A generic JSON object returned by Microsoft Graph. */
        body?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        sender?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        from?: Record<string, unknown>;
        /** Primary recipients. */
        toRecipients?: Array<Record<string, unknown>>;
        /** Cc recipients. */
        ccRecipients?: Array<Record<string, unknown>>;
        /** Bcc recipients. */
        bccRecipients?: Array<Record<string, unknown>>;
        /** Reply-to recipients. */
        replyTo?: Array<Record<string, unknown>>;
        /** A generic JSON object returned by Microsoft Graph. */
        flag?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create an inbox rule for organizing future messages. Set isEnabled explicitly; false lets you review before enabling. */
    "outlook.create_inbox_rule": {
      input: {
        /**
         * Inbox rule name.
         * @minLength 1
         * @pattern \S
         */
        displayName: string;
        /**
         * Order in which the rule runs, starting at 1.
         * @minimum 1
         * @maximum 2147483647
         */
        sequence: number;
        /** Apply the rule to new messages. Set false to stage a disabled rule. */
        isEnabled: boolean;
        /** At least one condition to match. */
        conditions: {
          /**
           * One or more terms.
           * @minItems 1
           */
          subjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyOrSubjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          senderContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          recipientContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          headerContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          categories?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          fromAddresses?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          sentToAddresses?: Array<string>;
          /** Match messages with attachments. */
          hasAttachments?: true;
          /** Message importance. */
          importance?: "low" | "normal" | "high";
        };
        /** Conditions that prevent this rule from running. */
        exceptions?: {
          /**
           * One or more terms.
           * @minItems 1
           */
          subjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyOrSubjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          senderContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          recipientContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          headerContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          categories?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          fromAddresses?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          sentToAddresses?: Array<string>;
          /** Match messages with attachments. */
          hasAttachments?: true;
          /** Message importance. */
          importance?: "low" | "normal" | "high";
        };
        /** How to organize matching messages. Forwarding, redirecting and deletion are not supported. */
        actions: {
          /**
           * Destination Outlook folder ID.
           * @minLength 1
           * @pattern \S
           */
          moveToFolder?: string;
          /**
           * Destination Outlook folder ID.
           * @minLength 1
           * @pattern \S
           */
          copyToFolder?: string;
          /**
           * Master categories to assign.
           * @minItems 1
           */
          assignCategories?: Array<string>;
          /** Mark matching messages as read. */
          markAsRead?: boolean;
          /** Message importance. */
          markImportance?: "low" | "normal" | "high";
          /** Stop processing later rules after a match. */
          stopProcessingRules?: boolean;
        };
      };
      output: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        id?: string;
        /**
         * Inbox rule name.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Rule execution order. */
        sequence?: number;
        /** Apply the rule to new messages. Set false to stage a disabled rule. */
        isEnabled?: boolean;
        /** Whether the rule can only be modified in Outlook. */
        isReadOnly?: boolean;
        /** A generic JSON object returned by Microsoft Graph. */
        conditions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        exceptions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        actions?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create a root or child Outlook mail folder. Hidden status can only be set at creation. */
    "outlook.create_mail_folder": {
      input: {
        /**
         * Folder display name.
         * @minLength 1
         * @pattern \S
         */
        displayName: string;
        /**
         * Parent folder ID or well-known name. Omit for a root folder.
         * @minLength 1
         * @pattern \S
         */
        parentFolderId?: string;
        /** Hide this folder from default folder listings. */
        isHidden?: boolean;
      };
      output: {
        /**
         * Mail folder ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Display name for the mail folder.
         * @minLength 1
         */
        displayName?: string;
        /** Parent mail folder ID. */
        parentFolderId?: string;
        /** Number of child folders. */
        childFolderCount?: number;
        /** Unread item count. */
        unreadItemCount?: number;
        /** Total item count. */
        totalItemCount?: number;
        /** Whether the folder is hidden. */
        isHidden?: boolean;
        [key: string]: unknown;
      };
    };
    /** Create a reply-all draft for the sender and all recipients without sending it. */
    "outlook.create_reply_all_draft": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to prepend to the original message. Do not combine with body. */
        comment?: string;
        /** Replacement message body. Do not combine with comment. */
        body?: string;
        /** Whether the replacement body is HTML. */
        isHtml?: boolean;
        /** Additional primary recipients for the reply. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** A generic JSON object returned by Microsoft Graph. */
        body?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        sender?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        from?: Record<string, unknown>;
        /** Primary recipients. */
        toRecipients?: Array<Record<string, unknown>>;
        /** Cc recipients. */
        ccRecipients?: Array<Record<string, unknown>>;
        /** Bcc recipients. */
        bccRecipients?: Array<Record<string, unknown>>;
        /** Reply-to recipients. */
        replyTo?: Array<Record<string, unknown>>;
        /** A generic JSON object returned by Microsoft Graph. */
        flag?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create a reply draft without sending. Use its returned ID with update_draft or send_draft. */
    "outlook.create_reply_draft": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to prepend to the original message. Do not combine with body. */
        comment?: string;
        /** Replacement message body. Do not combine with comment. */
        body?: string;
        /** Whether the replacement body is HTML. */
        isHtml?: boolean;
        /** Additional primary recipients for the reply. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** A generic JSON object returned by Microsoft Graph. */
        body?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        sender?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        from?: Record<string, unknown>;
        /** Primary recipients. */
        toRecipients?: Array<Record<string, unknown>>;
        /** Cc recipients. */
        ccRecipients?: Array<Record<string, unknown>>;
        /** Bcc recipients. */
        bccRecipients?: Array<Record<string, unknown>>;
        /** Reply-to recipients. */
        replyTo?: Array<Record<string, unknown>>;
        /** A generic JSON object returned by Microsoft Graph. */
        flag?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Remove one attachment from an Outlook message by ID. */
    "outlook.delete_attachment": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Attachment ID returned by list_attachments.
         * @minLength 1
         */
        attachmentId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Delete one category from the Outlook master list. */
    "outlook.delete_category": {
      input: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        categoryId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Delete one Outlook inbox rule. This does not undo changes to messages already processed. */
    "outlook.delete_inbox_rule": {
      input: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        ruleId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Delete an Outlook mail folder, including its contents and subfolders, using standard Graph deletion. */
    "outlook.delete_mail_folder": {
      input: {
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Delete an Outlook message using the standard mailbox deletion operation. To explicitly move a message to Deleted Items, use move_message with destinationId deleteditems. */
    "outlook.delete_message": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Download a file or the MIME contents of an Outlook item attachment to a temporary URL. Graph does not support downloading reference attachments. */
    "outlook.download_attachment": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Attachment ID returned as id by list_attachments.
         * @minLength 1
         */
        attachmentId: string;
        /** Suggested filename. Pass name from list_attachments for the original name. Defaults to outlook-attachment. */
        filename?: string;
      };
      output: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Attachment ID returned as id by list_attachments.
         * @minLength 1
         */
        attachmentId: string;
        /** Use this filename when saving the file. The temporary URL may use a different name. */
        filename: string;
        /** Content type of the downloaded attachment. */
        mimeType: string;
        /** Downloaded size in bytes. */
        sizeBytes: number;
        /**
         * Temporary download URL.
         * @format uri
         */
        transitUrl: string;
      };
    };
    /** Immediately forward an Outlook message to the specified recipients. */
    "outlook.forward_email": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to prepend to the original message. Do not combine with body. */
        comment?: string;
        /** Replacement message body. Do not combine with comment. */
        body?: string;
        /** Whether the replacement body is HTML. */
        isHtml?: boolean;
        /**
         * Primary recipients of the forwarded message.
         * @minItems 1
         */
        toRecipients: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Read one Outlook master category by ID. */
    "outlook.get_category": {
      input: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        categoryId: string;
      };
      output: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        id?: string;
        /**
         * Unique display name of the Outlook master category.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Outlook color preset. */
        color?: string;
        [key: string]: unknown;
      };
    };
    /** Get one Outlook inbox rule by ID. */
    "outlook.get_inbox_rule": {
      input: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        ruleId: string;
      };
      output: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        id?: string;
        /**
         * Inbox rule name.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Rule execution order. */
        sequence?: number;
        /** Apply the rule to new messages. Set false to stage a disabled rule. */
        isEnabled?: boolean;
        /** Whether the rule can only be modified in Outlook. */
        isReadOnly?: boolean;
        /** A generic JSON object returned by Microsoft Graph. */
        conditions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        exceptions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        actions?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get an Outlook mail folder by ID or well-known name, including item and child counts. */
    "outlook.get_mail_folder": {
      input: {
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId: string;
        /**
         * Mail folder fields to request from Microsoft Graph.
         * @minItems 1
         */
        select?: Array<string>;
      };
      output: {
        /**
         * Mail folder ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Display name for the mail folder.
         * @minLength 1
         */
        displayName?: string;
        /** Parent mail folder ID. */
        parentFolderId?: string;
        /** Number of child folders. */
        childFolderCount?: number;
        /** Unread item count. */
        unreadItemCount?: number;
        /** Total item count. */
        totalItemCount?: number;
        /** Whether the folder is hidden. */
        isHidden?: boolean;
        [key: string]: unknown;
      };
    };
    /** Get the current Outlook mailbox settings, including automatic replies, locale, time zone, and working hours. */
    "outlook.get_mailbox_settings": {
      input: Record<string, never>;
      output: {
        /** Automatic replies settings. */
        automaticRepliesSetting?: {
          /** Automatic replies status. */
          status?: string;
          /** External audience for automatic replies. */
          externalAudience?: string;
          /** Scheduled automatic-replies start time. */
          scheduledStartDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Scheduled automatic-replies end time. */
          scheduledEndDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Automatic reply message sent to internal recipients. */
          internalReplyMessage?: string;
          /** Automatic reply message sent to external recipients. */
          externalReplyMessage?: string;
          [key: string]: unknown;
        };
        /** Preferred mailbox time zone. */
        timeZone?: string;
        /** Preferred mailbox locale. */
        language?: {
          /** Locale code for the mailbox. */
          locale: string;
          /** Display name of the locale. */
          displayName?: string;
        };
        /** Working-hours settings. */
        workingHours?: {
          /** Working days of the week. */
          daysOfWeek?: Array<string>;
          /** Working-hours start time. */
          startTime?: string;
          /** Working-hours end time. */
          endTime?: string;
          /** Working-hours time zone information. */
          timeZone?: {
            /** Working-hours time zone name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Mailbox user-purpose metadata. */
        userPurpose?: unknown;
        /** Preferred date format. */
        dateFormat?: string;
        /** Preferred time format. */
        timeFormat?: string;
        /** Delegate meeting-message delivery behavior. */
        delegateMeetingMessageDeliveryOptions?: string;
        [key: string]: unknown;
      };
    };
    /** Get a single Outlook message by message ID, including message metadata and optional body formatting. */
    "outlook.get_message": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Message fields to request from Microsoft Graph. */
        select?: Array<string>;
        /** Preferred Outlook body content type for the response. */
        bodyContentType?: "text" | "html";
        /** Request immutable Outlook message IDs. */
        immutableId?: boolean;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get the current Outlook account profile from Microsoft Graph so you can identify the connected mailbox. */
    "outlook.get_profile": {
      input: Record<string, never>;
      output: {
        /** Unique identifier for the current account. */
        id: string;
        /** Display name of the current account. */
        displayName?: string;
        /** Primary SMTP address for the current account. */
        mail?: string | null;
        /** User principal name for the current account. */
        userPrincipalName?: string;
        [key: string]: unknown;
      };
    };
    /** List attachment metadata for an Outlook message, including inline attachments. Use id and name as attachmentId and filename for download_attachment. */
    "outlook.list_attachments": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Pagination URL returned for the same message.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Outlook attachments without file contents. */
        attachments: Array<{
          /**
           * Attachment ID returned as id by list_attachments.
           * @minLength 1
           */
          id: string;
          /** Attachment display name. */
          name: string;
          /** Graph attachment type. Reference attachments cannot be downloaded. */
          "@odata.type"?: string;
          /** Attachment MIME type. */
          contentType?: string | null;
          /** File attachment Content-ID to match a cid: reference in the HTML message body. */
          contentId?: string | null;
          /** Attachment size in bytes. */
          size?: number;
          /** Whether the attachment is embedded in the message. */
          isInline?: boolean;
          /** When the attachment was last modified. */
          lastModifiedDateTime?: string;
        }>;
        /** Pagination URL, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the Outlook master categories available for messages and events. */
    "outlook.list_categories": {
      input: {
        /**
         * Opaque pagination URL returned by a previous Outlook response.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Mailbox categories. */
        categories: Array<{
          /**
           * Master category ID returned by list_categories.
           * @minLength 1
           */
          id?: string;
          /**
           * Unique display name of the Outlook master category.
           * @minLength 1
           * @pattern \S
           */
          displayName?: string;
          /** Outlook color preset. */
          color?: string;
          [key: string]: unknown;
        }>;
        /** Continuation URL, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the immediate children of an Outlook mail folder. Pass the same parent mailFolderId on every page. */
    "outlook.list_child_folders": {
      input: {
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId: string;
        /**
         * Opaque pagination URL returned by a previous Outlook response.
         * @format uri
         */
        nextLink?: string;
        /** Whether to include hidden mail folders. */
        includeHiddenFolders?: boolean;
        /**
         * Maximum number of mail folders to return.
         * @minimum 1
         * @maximum 1000
         */
        top?: number;
        /**
         * Mail folder fields to request from Microsoft Graph.
         * @minItems 1
         */
        select?: Array<string>;
      };
      output: {
        /** Mail folders returned by Outlook. */
        mailFolders: Array<{
          /**
           * Mail folder ID.
           * @minLength 1
           */
          id?: string;
          /**
           * Display name for the mail folder.
           * @minLength 1
           */
          displayName?: string;
          /** Parent mail folder ID. */
          parentFolderId?: string;
          /** Number of child folders. */
          childFolderCount?: number;
          /** Unread item count. */
          unreadItemCount?: number;
          /** Total item count. */
          totalItemCount?: number;
          /** Whether the folder is hidden. */
          isHidden?: boolean;
          [key: string]: unknown;
        }>;
        /** Pagination URL for the next page, or null when there is no next page. */
        nextLink: string | null;
      };
    };
    /** List rules applied to new messages in the Outlook Inbox. */
    "outlook.list_inbox_rules": {
      input: {
        /**
         * Opaque pagination URL returned by a previous Outlook response.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Inbox rules. */
        rules: Array<{
          /**
           * Inbox rule ID returned by list_inbox_rules.
           * @minLength 1
           */
          id?: string;
          /**
           * Inbox rule name.
           * @minLength 1
           * @pattern \S
           */
          displayName?: string;
          /** Rule execution order. */
          sequence?: number;
          /** Apply the rule to new messages. Set false to stage a disabled rule. */
          isEnabled?: boolean;
          /** Whether the rule can only be modified in Outlook. */
          isReadOnly?: boolean;
          /** A generic JSON object returned by Microsoft Graph. */
          conditions?: Record<string, unknown>;
          /** A generic JSON object returned by Microsoft Graph. */
          exceptions?: Record<string, unknown>;
          /** A generic JSON object returned by Microsoft Graph. */
          actions?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Continuation URL, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the root-level Outlook mail folders for the connected mailbox, with optional hidden folders and field selection. */
    "outlook.list_mail_folders": {
      input: {
        /**
         * Opaque pagination URL returned by a previous Outlook mail folders response.
         * @format uri
         */
        nextLink?: string;
        /** Whether to include hidden mail folders. */
        includeHiddenFolders?: boolean;
        /**
         * Maximum number of mail folders to return.
         * @minimum 1
         * @maximum 1000
         */
        top?: number;
        /** Mail folder fields to request from Microsoft Graph. */
        select?: Array<string>;
      };
      output: {
        /** Root-level mail folders returned by Outlook. */
        mailFolders: Array<{
          /** OData type for the mail folder. */
          "@odata.type"?: string;
          /** Mail folder ID. */
          id: string;
          /** Display name for the mail folder. */
          displayName: string;
          /** Parent mail folder ID. */
          parentFolderId?: string;
          /** Number of child folders. */
          childFolderCount?: number;
          /** Unread item count. */
          unreadItemCount?: number;
          /** Total item count. */
          totalItemCount?: number;
          /** Whether the folder is hidden. */
          isHidden?: boolean;
          [key: string]: unknown;
        }>;
        /** Pagination URL for the next page, or null when there is no next page. */
        nextLink: string | null;
      };
    };
    /** List Outlook messages from the mailbox or from a specific mail folder, with support for OData filters, sorting, field selection, and pagination. */
    "outlook.list_messages": {
      input: {
        /** Track changes for one mail folder. Requires mailFolderId; delta queries only support receivedDateTime ge/gt filters and receivedDateTime desc ordering. */
        delta?: boolean;
        /**
         * Opaque delta URL from the previous round. nextLink takes precedence.
         * @format uri
         */
        deltaLink?: string;
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId?: string;
        /**
         * Maximum number of messages to return.
         * @minimum 1
         * @maximum 1000
         */
        top?: number;
        /** OData filter expression for the messages query. When combined with orderby, include every orderby property first, in the same order. Example: receivedDateTime ge 2026-01-01T00:00:00Z and isRead eq false. */
        filter?: string;
        /** OData orderby expression for the messages query. When combined with filter, every ordered property must appear first in the filter and in the same order. Example: receivedDateTime desc. */
        orderby?: string;
        /** Message fields to request from Microsoft Graph. */
        select?: Array<string>;
        /**
         * Opaque pagination URL returned by a previous Outlook messages response.
         * @format uri
         */
        nextLink?: string;
        /** Preferred Outlook body content type for the response. */
        bodyContentType?: "text" | "html";
        /** Request immutable Outlook message IDs. */
        immutableId?: boolean;
      };
      output: {
        /** URL for the next round of message changes, or null before a delta round completes. */
        deltaLink: string | null;
        /** Messages returned by Outlook. */
        messages: Array<{
          /** Entity tag for the message. */
          "@odata.etag"?: string;
          /** Message ID. */
          id: string;
          /** Timestamp when the message was created. */
          createdDateTime?: string;
          /** Timestamp when the message was last modified. */
          lastModifiedDateTime?: string;
          /** Change key for the message. */
          changeKey?: string;
          /** Categories applied to the message. */
          categories?: Array<string>;
          /** Timestamp when the message was received. */
          receivedDateTime?: string;
          /** Timestamp when the message was sent. */
          sentDateTime?: string;
          /** Whether the message has attachments. */
          hasAttachments?: boolean;
          /** Internet message identifier for the message. */
          internetMessageId?: string;
          /** Message subject. */
          subject?: string;
          /** Preview snippet of the message body. */
          bodyPreview?: string;
          /** Message importance. */
          importance?: string;
          /** Parent folder ID for the message. */
          parentFolderId?: string;
          /** Conversation ID for the message. */
          conversationId?: string;
          /** Conversation index for the message. */
          conversationIndex?: string;
          /** Whether delivery receipts are requested. */
          isDeliveryReceiptRequested?: boolean;
          /** Whether read receipts are requested. */
          isReadReceiptRequested?: boolean;
          /** Whether the message is marked as read. */
          isRead?: boolean;
          /** Whether the message is a draft. */
          isDraft?: boolean;
          /** Web URL for the message in Outlook. */
          webLink?: string;
          /** Outlook inference classification for the message. */
          inferenceClassification?: string;
          /** Message body. */
          body?: {
            /** Message body content type. */
            contentType: string;
            /** Message body content. */
            content: string;
          };
          /** Sender of the message. */
          sender?: {
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          };
          /** Mailbox owner and sender of the message. */
          from?: {
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          };
          /** Primary recipients. */
          toRecipients?: Array<{
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          }>;
          /** Cc recipients. */
          ccRecipients?: Array<{
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          }>;
          /** Bcc recipients. */
          bccRecipients?: Array<{
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          }>;
          /** Reply-to recipients. */
          replyTo?: Array<{
            /** Recipient email address. */
            emailAddress: {
              /** Display name for the email address. */
              name?: string;
              /** Email address value. */
              address: string;
            };
          }>;
          /** Follow-up flag details. */
          flag?: {
            /** Follow-up flag status. */
            flagStatus?: string;
            /** Follow-up start date and time. */
            startDateTime?: {
              /** Date and time value. */
              dateTime: string;
              /** Time zone identifier for the date and time value. */
              timeZone: string;
            };
            /** Follow-up due date and time. */
            dueDateTime?: {
              /** Date and time value. */
              dateTime: string;
              /** Time zone identifier for the date and time value. */
              timeZone: string;
            };
            /** Follow-up completion date and time. */
            completedDateTime?: {
              /** Date and time value. */
              dateTime: string;
              /** Time zone identifier for the date and time value. */
              timeZone: string;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
        /** Pagination URL for the next page, or null when there is no next page. */
        nextLink: string | null;
      };
    };
    /** Move an Outlook folder and its contents underneath another folder in the same mailbox. */
    "outlook.move_mail_folder": {
      input: {
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId: string;
        /**
         * Destination folder ID or well-known name, such as inbox, archive, or deleteditems.
         * @minLength 1
         */
        destinationId: string;
      };
      output: {
        /**
         * Mail folder ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Display name for the mail folder.
         * @minLength 1
         */
        displayName?: string;
        /** Parent mail folder ID. */
        parentFolderId?: string;
        /** Number of child folders. */
        childFolderCount?: number;
        /** Unread item count. */
        unreadItemCount?: number;
        /** Total item count. */
        totalItemCount?: number;
        /** Whether the folder is hidden. */
        isHidden?: boolean;
        [key: string]: unknown;
      };
    };
    /** Move an Outlook message to another folder in the same mailbox, including Archive or Deleted Items. Use the returned message ID for subsequent operations because moving can change it. */
    "outlook.move_message": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /**
         * Destination folder ID or well-known name, such as inbox, archive, or deleteditems.
         * @minLength 1
         */
        destinationId: string;
        /** Request immutable Outlook message IDs. */
        immutableId?: boolean;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Immediately reply to the sender and all recipients of an Outlook message. */
    "outlook.reply_all": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to prepend to the original message. Do not combine with body. */
        comment?: string;
        /** Replacement message body. Do not combine with comment. */
        body?: string;
        /** Whether the replacement body is HTML. */
        isHtml?: boolean;
        /** Additional primary recipients for the reply. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Reply to an existing Outlook message with either a comment or a replacement body, and optionally add more recipients to the reply. */
    "outlook.reply_email": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Comment to include with the reply. */
        comment?: string;
        /** Reply body content. */
        body?: string;
        /** Whether the reply body is already HTML content. */
        isHtml?: boolean;
        /** Additional primary recipients for the reply. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Additional Cc recipients for the reply. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Additional Bcc recipients for the reply. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Search Outlook by keyword or KQL (up to 1,000 matches sorted by sent time). Some Exchange search backends reject the immutableId preference or return regular IDs. Retry without it and use get_message with immutableId for stable IDs. */
    "outlook.search_messages": {
      input: Record<string, unknown>;
      output: {
        /** Messages returned by Outlook. */
        messages: Array<{
          /**
           * Message ID.
           * @minLength 1
           */
          id?: string;
          /** Message subject. */
          subject?: string;
          /** Preview snippet of the message body. */
          bodyPreview?: string;
          /** Message importance. */
          importance?: string;
          /** Whether the message is marked as read. */
          isRead?: boolean;
          /** Whether the message is a draft. */
          isDraft?: boolean;
          /** Web URL for the message in Outlook. */
          webLink?: string;
          /** A generic JSON object returned by Microsoft Graph. */
          body?: Record<string, unknown>;
          /** A generic JSON object returned by Microsoft Graph. */
          sender?: Record<string, unknown>;
          /** A generic JSON object returned by Microsoft Graph. */
          from?: Record<string, unknown>;
          /** Primary recipients. */
          toRecipients?: Array<Record<string, unknown>>;
          /** Cc recipients. */
          ccRecipients?: Array<Record<string, unknown>>;
          /** Bcc recipients. */
          bccRecipients?: Array<Record<string, unknown>>;
          /** Reply-to recipients. */
          replyTo?: Array<Record<string, unknown>>;
          /** A generic JSON object returned by Microsoft Graph. */
          flag?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Pagination URL for the next page, or null when there is no next page. */
        nextLink: string | null;
        /** Delta URL for the next round of changes once a delta round is complete, or null (always null for plain listings). */
        deltaLink: string | null;
      };
    };
    /** Send an existing Outlook draft message by message ID. */
    "outlook.send_draft": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Send a new Outlook email in a single operation, without creating a standalone draft first. */
    "outlook.send_email": {
      input: {
        /** Subject line for the message. */
        subject: string;
        /** Body content for the message. */
        body: string;
        /** Whether the message body is already HTML content. */
        isHtml?: boolean;
        /** Primary recipients for the message. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Cc recipients for the message. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Bcc recipients for the message. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Reply-to recipients for the message. */
        replyTo?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Message importance. */
        importance?: "low" | "normal" | "high";
        /** Categories for the message. */
        categories?: Array<string>;
        /** Whether to save the sent message in Sent Items. */
        saveToSentItems?: boolean;
        /**
         * Files to include in this request (under 3 MiB combined; the encoded request must fit 4 MiB). Use add_attachment on a draft for larger files.
         * @minItems 1
         * @maxItems 20
         */
        attachments?: Array<{
          /**
           * Public HTTP or HTTPS URL of the file.
           * @format uri
           */
          fileUrl: string;
          /**
           * Filename override.
           * @minLength 1
           */
          name?: string;
          /**
           * MIME type override.
           * @minLength 1
           */
          mimeType?: string;
        }>;
      };
      output: {
        /** Whether the Outlook operation completed successfully. */
        success: true;
      };
    };
    /** Mark an Outlook message as read or unread. */
    "outlook.set_message_read": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** True to mark as read; false to mark as unread. */
        isRead: boolean;
        /** Request immutable Outlook message IDs. */
        immutableId?: boolean;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Change the color of a master category. Graph does not support renaming categories. */
    "outlook.update_category": {
      input: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        categoryId: string;
        /** Outlook color preset, or none to clear the color. */
        color: "none" | "preset0" | "preset1" | "preset2" | "preset3" | "preset4" | "preset5" | "preset6" | "preset7" | "preset8" | "preset9" | "preset10" | "preset11" | "preset12" | "preset13" | "preset14" | "preset15" | "preset16" | "preset17" | "preset18" | "preset19" | "preset20" | "preset21" | "preset22" | "preset23" | "preset24";
      };
      output: {
        /**
         * Master category ID returned by list_categories.
         * @minLength 1
         */
        id?: string;
        /**
         * Unique display name of the Outlook master category.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Outlook color preset. */
        color?: string;
        [key: string]: unknown;
      };
    };
    /** Update an existing Outlook draft message. Use this to revise the subject, body, recipients, or other draft-only properties before sending. */
    "outlook.update_draft": {
      input: {
        /**
         * Outlook message ID.
         * @minLength 1
         */
        messageId: string;
        /** Updated subject line for the draft message. */
        subject?: string;
        /** Updated body content for the draft message. */
        body?: string;
        /** Whether the updated draft body is already HTML content. */
        isHtml?: boolean;
        /** Updated primary recipients for the draft message. */
        toRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Updated Cc recipients for the draft message. */
        ccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Updated Bcc recipients for the draft message. */
        bccRecipients?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Updated reply-to recipients for the draft message. */
        replyTo?: Array<string | {
          /**
           * Recipient email address.
           * @minLength 1
           */
          address: string;
          /** Recipient display name. */
          name?: string;
        }>;
        /** Message importance. */
        importance?: "low" | "normal" | "high";
        /** Updated categories for the draft message. */
        categories?: Array<string>;
      };
      output: {
        /** Entity tag for the message. */
        "@odata.etag"?: string;
        /** Message ID. */
        id: string;
        /** Timestamp when the message was created. */
        createdDateTime?: string;
        /** Timestamp when the message was last modified. */
        lastModifiedDateTime?: string;
        /** Change key for the message. */
        changeKey?: string;
        /** Categories applied to the message. */
        categories?: Array<string>;
        /** Timestamp when the message was received. */
        receivedDateTime?: string;
        /** Timestamp when the message was sent. */
        sentDateTime?: string;
        /** Whether the message has attachments. */
        hasAttachments?: boolean;
        /** Internet message identifier for the message. */
        internetMessageId?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Parent folder ID for the message. */
        parentFolderId?: string;
        /** Conversation ID for the message. */
        conversationId?: string;
        /** Conversation index for the message. */
        conversationIndex?: string;
        /** Whether delivery receipts are requested. */
        isDeliveryReceiptRequested?: boolean;
        /** Whether read receipts are requested. */
        isReadReceiptRequested?: boolean;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** Outlook inference classification for the message. */
        inferenceClassification?: string;
        /** Message body. */
        body?: {
          /** Message body content type. */
          contentType: string;
          /** Message body content. */
          content: string;
        };
        /** Sender of the message. */
        sender?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Mailbox owner and sender of the message. */
        from?: {
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        };
        /** Primary recipients. */
        toRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Cc recipients. */
        ccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Bcc recipients. */
        bccRecipients?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Reply-to recipients. */
        replyTo?: Array<{
          /** Recipient email address. */
          emailAddress: {
            /** Display name for the email address. */
            name?: string;
            /** Email address value. */
            address: string;
          };
        }>;
        /** Follow-up flag details. */
        flag?: {
          /** Follow-up flag status. */
          flagStatus?: string;
          /** Follow-up start date and time. */
          startDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up due date and time. */
          dueDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Follow-up completion date and time. */
          completedDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Change an inbox rule. Omitted top-level fields stay unchanged. Supply actions, conditions or exceptions in full: each replaces the entire nested object. Rules with unsupported actions can only be disabled. */
    "outlook.update_inbox_rule": {
      input: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        ruleId: string;
        /**
         * Inbox rule name.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /**
         * Order in which the rule runs, starting at 1.
         * @minimum 1
         * @maximum 2147483647
         */
        sequence?: number;
        /** Apply the rule to new messages. Set false to stage a disabled rule. */
        isEnabled?: boolean;
        /** At least one condition to match. */
        conditions?: {
          /**
           * One or more terms.
           * @minItems 1
           */
          subjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyOrSubjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          senderContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          recipientContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          headerContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          categories?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          fromAddresses?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          sentToAddresses?: Array<string>;
          /** Match messages with attachments. */
          hasAttachments?: true;
          /** Message importance. */
          importance?: "low" | "normal" | "high";
        };
        /** Conditions that prevent this rule from running. */
        exceptions?: {
          /**
           * One or more terms.
           * @minItems 1
           */
          subjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          bodyOrSubjectContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          senderContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          recipientContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          headerContains?: Array<string>;
          /**
           * One or more terms.
           * @minItems 1
           */
          categories?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          fromAddresses?: Array<string>;
          /**
           * One or more email addresses.
           * @minItems 1
           */
          sentToAddresses?: Array<string>;
          /** Match messages with attachments. */
          hasAttachments?: true;
          /** Message importance. */
          importance?: "low" | "normal" | "high";
        };
        /** How to organize matching messages. Forwarding, redirecting and deletion are not supported. */
        actions?: {
          /**
           * Destination Outlook folder ID.
           * @minLength 1
           * @pattern \S
           */
          moveToFolder?: string;
          /**
           * Destination Outlook folder ID.
           * @minLength 1
           * @pattern \S
           */
          copyToFolder?: string;
          /**
           * Master categories to assign.
           * @minItems 1
           */
          assignCategories?: Array<string>;
          /** Mark matching messages as read. */
          markAsRead?: boolean;
          /** Message importance. */
          markImportance?: "low" | "normal" | "high";
          /** Stop processing later rules after a match. */
          stopProcessingRules?: boolean;
        };
      };
      output: {
        /**
         * Inbox rule ID returned by list_inbox_rules.
         * @minLength 1
         */
        id?: string;
        /**
         * Inbox rule name.
         * @minLength 1
         * @pattern \S
         */
        displayName?: string;
        /** Rule execution order. */
        sequence?: number;
        /** Apply the rule to new messages. Set false to stage a disabled rule. */
        isEnabled?: boolean;
        /** Whether the rule can only be modified in Outlook. */
        isReadOnly?: boolean;
        /** A generic JSON object returned by Microsoft Graph. */
        conditions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        exceptions?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        actions?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Rename an Outlook mail folder. */
    "outlook.update_mail_folder": {
      input: {
        /**
         * Outlook mail folder ID.
         * @minLength 1
         */
        mailFolderId: string;
        /**
         * Folder display name.
         * @minLength 1
         * @pattern \S
         */
        displayName: string;
      };
      output: {
        /**
         * Mail folder ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Display name for the mail folder.
         * @minLength 1
         */
        displayName?: string;
        /** Parent mail folder ID. */
        parentFolderId?: string;
        /** Number of child folders. */
        childFolderCount?: number;
        /** Unread item count. */
        unreadItemCount?: number;
        /** Total item count. */
        totalItemCount?: number;
        /** Whether the folder is hidden. */
        isHidden?: boolean;
        [key: string]: unknown;
      };
    };
    /** Update Outlook mailbox settings such as automatic replies, locale, time zone, working hours, and date or time formatting. */
    "outlook.update_mailbox_settings": {
      input: {
        /** Updated automatic replies settings. */
        automaticRepliesSetting?: {
          /** Automatic replies status. */
          status?: "disabled" | "alwaysEnabled" | "scheduled";
          /** External audience for automatic replies. */
          externalAudience?: "none" | "contactsOnly" | "all";
          /** Scheduled automatic-replies start time. */
          scheduledStartDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Scheduled automatic-replies end time. */
          scheduledEndDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Automatic reply message for internal recipients. */
          internalReplyMessage?: string;
          /** Automatic reply message for external recipients. */
          externalReplyMessage?: string;
        };
        /** Updated date format. */
        dateFormat?: string;
        /** Updated delegate meeting-message delivery behavior. */
        delegateMeetingMessageDeliveryOptions?: "sendToDelegateAndInformationToPrincipal" | "sendToDelegateAndPrincipal" | "sendToDelegateOnly";
        /** Updated locale information. */
        language?: {
          /**
           * Updated locale code.
           * @minLength 1
           */
          locale: string;
          /** Updated locale display name. */
          displayName?: string;
        };
        /** Updated time format. */
        timeFormat?: string;
        /** Updated mailbox time zone. */
        timeZone?: string;
        /** Updated working-hours settings. */
        workingHours?: {
          /** Working days of the week. */
          daysOfWeek?: Array<string>;
          /** Working-hours start time. */
          startTime?: string;
          /** Working-hours end time. */
          endTime?: string;
          /** Working-hours time zone name or time zone object. */
          timeZone?: string | {
            /**
             * Working-hours time zone name.
             * @minLength 1
             */
            name: string;
          };
        };
      };
      output: {
        /** Automatic replies settings. */
        automaticRepliesSetting?: {
          /** Automatic replies status. */
          status?: string;
          /** External audience for automatic replies. */
          externalAudience?: string;
          /** Scheduled automatic-replies start time. */
          scheduledStartDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Scheduled automatic-replies end time. */
          scheduledEndDateTime?: {
            /** Date and time value. */
            dateTime: string;
            /** Time zone identifier for the date and time value. */
            timeZone: string;
          };
          /** Automatic reply message sent to internal recipients. */
          internalReplyMessage?: string;
          /** Automatic reply message sent to external recipients. */
          externalReplyMessage?: string;
          [key: string]: unknown;
        };
        /** Preferred mailbox time zone. */
        timeZone?: string;
        /** Preferred mailbox locale. */
        language?: {
          /** Locale code for the mailbox. */
          locale: string;
          /** Display name of the locale. */
          displayName?: string;
        };
        /** Working-hours settings. */
        workingHours?: {
          /** Working days of the week. */
          daysOfWeek?: Array<string>;
          /** Working-hours start time. */
          startTime?: string;
          /** Working-hours end time. */
          endTime?: string;
          /** Working-hours time zone information. */
          timeZone?: {
            /** Working-hours time zone name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Mailbox user-purpose metadata. */
        userPurpose?: unknown;
        /** Preferred date format. */
        dateFormat?: string;
        /** Preferred time format. */
        timeFormat?: string;
        /** Delegate meeting-message delivery behavior. */
        delegateMeetingMessageDeliveryOptions?: string;
        [key: string]: unknown;
      };
    };
    /** Change an Outlook message's read state, categories, follow-up flag or Focused Inbox classification. Use update_draft to edit draft content. */
    "outlook.update_message": {
      input: Record<string, unknown>;
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Message subject. */
        subject?: string;
        /** Preview snippet of the message body. */
        bodyPreview?: string;
        /** Message importance. */
        importance?: string;
        /** Whether the message is marked as read. */
        isRead?: boolean;
        /** Whether the message is a draft. */
        isDraft?: boolean;
        /** Web URL for the message in Outlook. */
        webLink?: string;
        /** A generic JSON object returned by Microsoft Graph. */
        body?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        sender?: Record<string, unknown>;
        /** A generic JSON object returned by Microsoft Graph. */
        from?: Record<string, unknown>;
        /** Primary recipients. */
        toRecipients?: Array<Record<string, unknown>>;
        /** Cc recipients. */
        ccRecipients?: Array<Record<string, unknown>>;
        /** Bcc recipients. */
        bccRecipients?: Array<Record<string, unknown>>;
        /** Reply-to recipients. */
        replyTo?: Array<Record<string, unknown>>;
        /** A generic JSON object returned by Microsoft Graph. */
        flag?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
