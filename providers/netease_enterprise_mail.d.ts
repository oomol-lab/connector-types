import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Copy messages to another folder without removing the originals. */
    "netease_enterprise_mail.batch_copy_emails": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /**
         * An existing destination path from list_folders, different from the source.
         * @minLength 1
         */
        targetFolder: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * The resolved destination folder.
         * @minLength 1
         */
        targetFolder: string;
        /** UIDVALIDITY of the destination when confirmed by COPYUID. */
        targetUidValidity: string | null;
        /** One result for each requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
          /** The destination UID when confirmed by the server. */
          targetUid: number | null;
        }>;
      };
    };
    /** Fetch IMAP summaries by UID, optionally with bounded bodies and attachment metadata. Does not mark mail as read. */
    "netease_enterprise_mail.batch_get_emails": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /**
         * Share a 5 MiB body fetch budget equally between all requested UIDs.
         * @default false
         */
        includeBody?: boolean;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /** One outcome per requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
          /** A lightweight NetEase Enterprise Mail message summary. */
          summary?: {
            /**
             * The IMAP UID of the message.
             * @exclusiveMinimum 0
             */
            uid: number;
            /** The Message-ID header when available. */
            messageId: string | null;
            /** The email subject when available. */
            subject: string | null;
            /** A normalized email address. */
            from: {
              /** The display name when one was provided. */
              name: string | null;
              /** The email address when one was provided. */
              email: string | null;
            } | null;
            /** The primary recipients parsed from the message envelope. */
            to: Array<{
              /** The display name when one was provided. */
              name: string | null;
              /** The email address when one was provided. */
              email: string | null;
            }>;
            /**
             * The message date as an ISO 8601 timestamp.
             * @format date-time
             */
            date: string | null;
            /** The IMAP flags currently set on the message. */
            flags: Array<string>;
            /** Whether the message has the IMAP Seen flag. */
            seen: boolean;
            /** Whether the message has attachment parts. */
            hasAttachments: boolean;
            /** The message size in bytes when available. */
            size: number | null;
          };
          /** Body parts without attachment contents. */
          body?: {
            /** Carbon-copy recipients. */
            cc: Array<{
              /** The display name when one was provided. */
              name: string | null;
              /** The email address when one was provided. */
              email: string | null;
            }>;
            /** Plain text body. */
            text: string | null;
            /** HTML body. */
            html: string | null;
            /** Whether the body was truncated or omitted by budget. */
            truncated: boolean;
            /** Attachment metadata. */
            attachments: Array<{
              /**
               * The IMAP body part identifier returned in an attachment metadata item.
               * @minLength 1
               */
              attachmentId: string;
              /** The attachment filename when available. */
              filename: string | null;
              /** The attachment MIME content type when available. */
              contentType: string | null;
              /** The attachment size in bytes when available. */
              size: number | null;
              /** The attachment Content-ID when available. */
              contentId: string | null;
            }>;
          };
        }>;
      };
    };
    /** Mark messages in one folder as read and verify each UID. */
    "netease_enterprise_mail.batch_mark_emails_read": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /** One outcome per requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
        }>;
      };
    };
    /** Mark messages in one folder as unread and verify each UID. */
    "netease_enterprise_mail.batch_mark_emails_unread": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /** One outcome per requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
        }>;
      };
    };
    /** Move messages using MOVE or confirmed copies with UID-scoped removal. */
    "netease_enterprise_mail.batch_move_emails": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /**
         * An existing destination path from list_folders, different from the source.
         * @minLength 1
         */
        targetFolder: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * The resolved destination folder.
         * @minLength 1
         */
        targetFolder: string;
        /** UIDVALIDITY of the destination when confirmed by COPYUID. */
        targetUidValidity: string | null;
        /** One result for each requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
          /** The destination UID when confirmed by the server. */
          targetUid: number | null;
        }>;
      };
    };
    /** Move messages into Trash without permanently deleting other messages. */
    "netease_enterprise_mail.batch_trash_emails": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * Distinct UIDs in one folder. Results preserve this order.
         * @minItems 1
         * @maxItems 100
         */
        uids: Array<number>;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /**
         * Explicit Trash path from list_folders if automatic discovery is ambiguous.
         * @minLength 1
         */
        trashFolder?: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * The resolved destination folder.
         * @minLength 1
         */
        targetFolder: string;
        /** UIDVALIDITY of the destination when confirmed by COPYUID. */
        targetUidValidity: string | null;
        /** One result for each requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
          /** The destination UID when confirmed by the server. */
          targetUid: number | null;
        }>;
      };
    };
    /** Create a IMAP folder. Returns created=false if it already exists. */
    "netease_enterprise_mail.create_folder": {
      input: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
      };
      output: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /** Whether the mailbox was newly created. */
        created: boolean;
      };
    };
    /** Move one verified draft to Trash without permanently deleting it. */
    "netease_enterprise_mail.delete_draft": {
      input: {
        /**
         * Drafts folder path from list_folders. Omit to discover the special-use folder.
         * @minLength 1
         */
        folder?: string;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /**
         * Explicit Trash path from list_folders if automatic discovery is ambiguous.
         * @minLength 1
         */
        trashFolder?: string;
      };
      output: {
        /**
         * The source folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * The resolved destination folder.
         * @minLength 1
         */
        targetFolder: string;
        /** UIDVALIDITY of the destination when confirmed by COPYUID. */
        targetUidValidity: string | null;
        /** One result for each requested UID. */
        results: Array<{
          /**
           * A UID in this mailbox, not a sequence number.
           * @minimum 1
           * @maximum 4294967295
           */
          uid: number;
          /** Per-UID outcome. Inspect unknown results before retrying. */
          status: "success" | "failed" | "unknown";
          /** A machine-readable reason for a failed or uncertain result. */
          reason: string | null;
          /** The destination UID when confirmed by the server. */
          targetUid: number | null;
        }>;
      };
    };
    /** Delete one NetEase Enterprise Mail message from a folder. */
    "netease_enterprise_mail.delete_email": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
      };
      output: {
        /**
         * The IMAP folder path that contained the message.
         * @minLength 1
         */
        folder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /** Whether the message was deleted. */
        deleted: true;
      };
    };
    /** Delete an empty ordinary IMAP folder without subfolders. Avoid concurrent deliveries: the emptiness check and DELETE are separate commands. */
    "netease_enterprise_mail.delete_folder": {
      input: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
      };
      output: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /** Whether the folder was deleted. */
        deleted: boolean;
      };
    };
    /** Download one NetEase Enterprise Mail attachment by IMAP body part identifier. */
    "netease_enterprise_mail.download_attachment": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /**
         * The IMAP body part identifier returned in an attachment metadata item.
         * @minLength 1
         */
        attachmentId: string;
      };
      output: {
        /**
         * The IMAP folder path that contained the message.
         * @minLength 1
         */
        folder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /**
         * The IMAP body part identifier returned in an attachment metadata item.
         * @minLength 1
         */
        attachmentId: string;
        /** The attachment size in bytes when available. */
        size: number | null;
        /** A file uploaded to connector transit storage. */
        file: {
          /**
           * The file name used in transit storage.
           * @minLength 1
           */
          name: string;
          /**
           * The file MIME type.
           * @minLength 1
           */
          mimetype: string;
          /**
           * The accessible transit URL for downloading the file.
           * @format uri
           */
          s3url: string;
          /** The file size in bytes when available. */
          size: number | null;
        };
      };
    };
    /** Forward one NetEase Enterprise Mail email using SMTP with quoted original content. */
    "netease_enterprise_mail.forward_email": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /**
         * The forwarding recipient email addresses.
         * @minItems 1
         */
        to: Array<string>;
        /**
         * The carbon-copy recipient email addresses.
         * @minItems 1
         */
        cc?: Array<string>;
        /**
         * The blind-carbon-copy recipient email addresses.
         * @minItems 1
         */
        bcc?: Array<string>;
        /** Override forward email subject. */
        subject?: string;
        /** Additional plain text content to prepend before the forwarded message. */
        text?: string;
        /** Additional HTML content to prepend before the forwarded message. */
        html?: string;
        /**
         * Attachments to fetch and include in the outgoing email.
         * @minItems 1
         * @maxItems 10
         */
        attachments?: Array<{
          /**
           * The filename to use for the outgoing attachment.
           * @minLength 1
           */
          filename: string;
          /**
           * The MIME content type of the attachment.
           * @minLength 1
           */
          contentType?: string;
          /**
           * The public HTTP or HTTPS URL to fetch attachment content from.
           * @format uri
           */
          contentUrl: string;
        }>;
      };
      output: {
        /** The SMTP Message-ID returned by the mail client. */
        messageId: string | null;
        /** Recipient addresses accepted by the SMTP server. */
        accepted: Array<string>;
        /** Recipient addresses rejected by the SMTP server. */
        rejected: Array<string>;
        /** The SMTP response text returned by the server. */
        response: string;
      };
    };
    /** Read a non-deleted draft by UID, including blind recipients and attachment metadata. */
    "netease_enterprise_mail.get_draft": {
      input: {
        /**
         * Drafts folder path from list_folders. Omit to discover the special-use folder.
         * @minLength 1
         */
        folder?: string;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
      };
      output: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /** A lightweight NetEase Enterprise Mail message summary. */
        summary: {
          /**
           * The IMAP UID of the message.
           * @exclusiveMinimum 0
           */
          uid: number;
          /** The Message-ID header when available. */
          messageId: string | null;
          /** The email subject when available. */
          subject: string | null;
          /** A normalized email address. */
          from: {
            /** The display name when one was provided. */
            name: string | null;
            /** The email address when one was provided. */
            email: string | null;
          } | null;
          /** The primary recipients parsed from the message envelope. */
          to: Array<{
            /** The display name when one was provided. */
            name: string | null;
            /** The email address when one was provided. */
            email: string | null;
          }>;
          /**
           * The message date as an ISO 8601 timestamp.
           * @format date-time
           */
          date: string | null;
          /** The IMAP flags currently set on the message. */
          flags: Array<string>;
          /** Whether the message has the IMAP Seen flag. */
          seen: boolean;
          /** Whether the message has attachment parts. */
          hasAttachments: boolean;
          /** The message size in bytes when available. */
          size: number | null;
        };
        /** Carbon-copy recipients. */
        cc: Array<{
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        }>;
        /** Blind-carbon-copy recipients. */
        bcc: Array<{
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        }>;
        /** Reply-To addresses. */
        replyTo: Array<{
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        }>;
        /** Plain text body. */
        text: string | null;
        /** HTML body. */
        html: string | null;
        /** Whether body content was limited by the fetch budget. */
        truncated: boolean;
        /** Attachment metadata. */
        attachments: Array<{
          /**
           * The IMAP body part identifier returned in an attachment metadata item.
           * @minLength 1
           */
          attachmentId: string;
          /** The attachment filename when available. */
          filename: string | null;
          /** The attachment MIME content type when available. */
          contentType: string | null;
          /** The attachment size in bytes when available. */
          size: number | null;
          /** The attachment Content-ID when available. */
          contentId: string | null;
        }>;
      };
    };
    /** Fetch and parse one NetEase Enterprise Mail message without marking it as read. */
    "netease_enterprise_mail.get_email": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /**
         * Require the UIDVALIDITY returned by get_folder_status for this folder before fetching the message.
         * @pattern ^[1-9][0-9]*$
         */
        expectedUidValidity?: string;
      };
      output: {
        /**
         * The IMAP folder path that contained the message.
         * @minLength 1
         */
        folder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /** The Message-ID header when available. */
        messageId: string | null;
        /** The email subject when available. */
        subject: string | null;
        /** A normalized email address. */
        from: {
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        } | null;
        /** The primary recipients parsed from the message. */
        to: Array<{
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        }>;
        /** The carbon-copy recipients parsed from the message. */
        cc: Array<{
          /** The display name when one was provided. */
          name: string | null;
          /** The email address when one was provided. */
          email: string | null;
        }>;
        /**
         * The message date as an ISO 8601 timestamp.
         * @format date-time
         */
        date: string | null;
        /** The IMAP flags currently set on the message. */
        flags: Array<string>;
        /** Whether the message has the IMAP Seen flag. */
        seen: boolean;
        /** The parsed plain text body within the fetch budget. */
        text: string | null;
        /** The parsed HTML body within the fetch budget. */
        html: string | null;
        /** Whether returned body content was truncated or omitted by budget. */
        truncated: boolean;
        /** Attachment metadata parsed from the message. */
        attachments: Array<{
          /**
           * The IMAP body part identifier returned in an attachment metadata item.
           * @minLength 1
           */
          attachmentId: string;
          /** The attachment filename when available. */
          filename: string | null;
          /** The attachment MIME content type when available. */
          contentType: string | null;
          /** The attachment size in bytes when available. */
          size: number | null;
          /** The attachment Content-ID when available. */
          contentId: string | null;
        }>;
      };
    };
    /** Get lightweight message counters for one NetEase Enterprise Mail folder. */
    "netease_enterprise_mail.get_folder_status": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
      };
      output: {
        /**
         * The IMAP folder path that was checked.
         * @minLength 1
         */
        folder: string;
        /** The total number of messages when available. */
        messages: number | null;
        /** The number of recent messages when available. */
        recent: number | null;
        /** The number of unread messages when available. */
        unseen: number | null;
        /** The next predicted IMAP UID when available. */
        uidNext: number | null;
        /** The mailbox UIDVALIDITY value when available. */
        uidValidity: string | null;
      };
    };
    /** List folders visible to the connected NetEase Enterprise Mail account. */
    "netease_enterprise_mail.list_folders": {
      input: Record<string, never>;
      output: {
        /** The folders returned by NetEase Enterprise Mail IMAP. */
        folders: Array<{
          /**
           * The canonical IMAP mailbox path to pass back into folder inputs.
           * @minLength 1
           */
          path: string;
          /**
           * The decoded display name for the folder.
           * @minLength 1
           */
          name: string;
          /** The mailbox hierarchy delimiter when available. */
          delimiter: string | null;
          /** The IMAP flags attached to this mailbox. */
          flags: Array<string>;
          /** The special-use mailbox flag when available. */
          specialUse: string | null;
        }>;
      };
    };
    /** Mark one NetEase Enterprise Mail message as read. */
    "netease_enterprise_mail.mark_email_read": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
      };
      output: {
        /**
         * The IMAP folder path that contained the message.
         * @minLength 1
         */
        folder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /** Whether the message is now marked as read. */
        read: true;
      };
    };
    /** Mark one NetEase Enterprise Mail message as unread. */
    "netease_enterprise_mail.mark_email_unread": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
      };
      output: {
        /**
         * The IMAP folder path that contained the message.
         * @minLength 1
         */
        folder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /** Whether the message is now marked as read. */
        read: false;
      };
    };
    /** Move one NetEase Enterprise Mail message to another folder. */
    "netease_enterprise_mail.move_email": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /**
         * The destination IMAP folder path.
         * @minLength 1
         */
        targetFolder: string;
      };
      output: {
        /**
         * The source IMAP folder path.
         * @minLength 1
         */
        folder: string;
        /**
         * The destination IMAP folder path.
         * @minLength 1
         */
        targetFolder: string;
        /**
         * The IMAP UID of the message.
         * @exclusiveMinimum 0
         */
        uid: number;
        /** Whether the message was moved. */
        moved: true;
      };
    };
    /** Rename one ordinary IMAP folder without subfolders. INBOX and special-use folders are protected. */
    "netease_enterprise_mail.rename_folder": {
      input: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /**
         * An unused full mailbox path outside the current folder.
         * @minLength 1
         */
        newFolder: string;
      };
      output: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /**
         * An unused full mailbox path outside the current folder.
         * @minLength 1
         */
        newFolder: string;
      };
    };
    /** Reply to one NetEase Enterprise Mail email using SMTP reply headers and quoted content. */
    "netease_enterprise_mail.reply_email": {
      input: Record<string, unknown>;
      output: {
        /** The SMTP Message-ID returned by the mail client. */
        messageId: string | null;
        /** Recipient addresses accepted by the SMTP server. */
        accepted: Array<string>;
        /** Recipient addresses rejected by the SMTP server. */
        rejected: Array<string>;
        /** The SMTP response text returned by the server. */
        response: string;
      };
    };
    /** Append a new draft without sending. A recipient and subject may be added later in a mail client. Complete encoded message limit: 5 MiB. */
    "netease_enterprise_mail.save_draft": {
      input: Record<string, unknown>;
      output: {
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /** Whether APPEND was confirmed. Reconcile unknown saves using messageId. */
        status: "saved" | "unknown";
        /** Confirmed draft UID, if available. */
        uid: number | null;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * Generated Message-ID for identifying the saved draft.
         * @minLength 1
         */
        messageId: string;
      };
    };
    /** Search one NetEase Enterprise Mail folder and return lightweight email summaries. */
    "netease_enterprise_mail.search_emails": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /** Whether to return only unread messages. */
        unseen?: boolean;
        /**
         * A sender search term.
         * @minLength 1
         */
        from?: string;
        /**
         * A recipient search term.
         * @minLength 1
         */
        to?: string;
        /**
         * A subject search term.
         * @minLength 1
         */
        subject?: string;
        /**
         * A body text search term.
         * @minLength 1
         */
        text?: string;
        /**
         * Only include messages on or after this YYYY-MM-DD date.
         * @format date
         */
        since?: string;
        /**
         * Only include messages before this YYYY-MM-DD date.
         * @format date
         */
        before?: string;
        /**
         * The maximum number of email summaries to return.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        limit?: number;
        /**
         * Only include message UIDs lower than this cursor.
         * @exclusiveMinimum 0
         */
        beforeUid?: number;
      };
      output: {
        /**
         * The IMAP folder path that was searched.
         * @minLength 1
         */
        folder: string;
        /** The email summaries returned for this page. */
        emails: Array<{
          /**
           * The IMAP UID of the message.
           * @exclusiveMinimum 0
           */
          uid: number;
          /** The Message-ID header when available. */
          messageId: string | null;
          /** The email subject when available. */
          subject: string | null;
          /** A normalized email address. */
          from: {
            /** The display name when one was provided. */
            name: string | null;
            /** The email address when one was provided. */
            email: string | null;
          } | null;
          /** The primary recipients parsed from the message envelope. */
          to: Array<{
            /** The display name when one was provided. */
            name: string | null;
            /** The email address when one was provided. */
            email: string | null;
          }>;
          /**
           * The message date as an ISO 8601 timestamp.
           * @format date-time
           */
          date: string | null;
          /** The IMAP flags currently set on the message. */
          flags: Array<string>;
          /** Whether the message has the IMAP Seen flag. */
          seen: boolean;
          /** Whether the message has attachment parts. */
          hasAttachments: boolean;
          /** The message size in bytes when available. */
          size: number | null;
        }>;
        /**
         * The cursor to pass as beforeUid for the next page.
         * @exclusiveMinimum 0
         */
        nextBeforeUid: number | null;
      };
    };
    /** Submit a complete draft via SMTP. Concurrent calls for the same draft can send duplicate emails. Check delivery before retrying, even if the draft was retained. */
    "netease_enterprise_mail.send_draft": {
      input: {
        /**
         * Drafts folder path from list_folders. Omit to discover the special-use folder.
         * @minLength 1
         */
        folder?: string;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /** Append an IMAP Sent copy. Off by default to avoid duplicates on servers that save their own copy. */
        saveToSent?: boolean;
        /**
         * Explicit Sent path from list_folders. Providing it enables saveToSent.
         * @minLength 1
         */
        sentFolder?: string;
      };
      output: {
        /** The SMTP Message-ID returned by the mail client. */
        messageId: string | null;
        /** Recipient addresses accepted by the SMTP server. */
        accepted: Array<string>;
        /** Recipient addresses rejected by the SMTP server. */
        rejected: Array<string>;
        /** The SMTP response text returned by the server. */
        response: string;
        /**
         * The full IMAP path using this account's hierarchy delimiter.
         * @minLength 1
         */
        folder: string;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /** SMTP acceptance. Never automatically resend partial or unknown results. */
        delivery: "sent" | "partial" | "unknown";
        /** Whether removal of the original draft was confirmed. */
        cleanup: "removed" | "retained" | "unknown";
        /** Status of the optional IMAP Sent copy. */
        sentCopy: "not_requested" | "saved" | "skipped" | "unknown";
      };
    };
    /** Send an email through NetEase Enterprise Mail SMTP. */
    "netease_enterprise_mail.send_email": {
      input: Record<string, unknown>;
      output: {
        /** The SMTP Message-ID returned by the mail client. */
        messageId: string | null;
        /** Recipient addresses accepted by the SMTP server. */
        accepted: Array<string>;
        /** Recipient addresses rejected by the SMTP server. */
        rejected: Array<string>;
        /** The SMTP response text returned by the server. */
        response: string;
      };
    };
    /** Star or unstar one email without changing other flags. */
    "netease_enterprise_mail.set_email_flag": {
      input: {
        /**
         * The IMAP folder path returned by list_folders.
         * @minLength 1
         * @default "INBOX"
         */
        folder?: string;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /**
         * Require this folder's UIDVALIDITY from get_folder_status before accessing any UIDs.
         * @pattern ^[1-9][0-9]{0,9}$
         */
        expectedUidValidity?: string;
        /** Whether to set the IMAP Flagged flag. */
        flagged: boolean;
      };
      output: {
        /**
         * The selected folder.
         * @minLength 1
         */
        folder: string;
        /** UIDVALIDITY of the selected folder, when reported. */
        uidValidity: string | null;
        /**
         * A UID in this mailbox, not a sequence number.
         * @minimum 1
         * @maximum 4294967295
         */
        uid: number;
        /** Whether to set the IMAP Flagged flag. */
        flagged: boolean;
      };
    };
  }
}
