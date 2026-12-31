import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get one channel in a Microsoft team. */
    "microsoft_teams.get_channel": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Teams channel ID.
         * @minLength 1
         */
        channelId: string;
        /**
         * Microsoft Graph fields to include in the response.
         * @minItems 1
         */
        select?: Array<string>;
      };
      output: {
        /**
         * Channel ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Channel display name.
         * @minLength 1
         */
        displayName?: string;
        /** Channel description. */
        description?: string | null;
        /** Standard, private, or shared membership type. */
        membershipType?: string;
        /** Microsoft Teams channel URL. */
        webUrl?: string;
        /** Microsoft Entra tenant ID. */
        tenantId?: string;
        [key: string]: unknown;
      };
    };
    /** Get the profile for the connected Microsoft work or school account. */
    "microsoft_teams.get_current_user": {
      input: Record<string, never>;
      output: {
        /**
         * Microsoft account ID.
         * @minLength 1
         */
        id?: string;
        /** Account display name. */
        displayName?: string;
        /** Primary email address. */
        mail?: string | null;
        /** User principal name. */
        userPrincipalName?: string;
        [key: string]: unknown;
      };
    };
    /** Find the connected account's online meeting by its join URL, such as a calendar event's onlineMeeting.joinUrl. Returns null when no meeting matches. */
    "microsoft_teams.get_online_meeting_by_join_url": {
      input: {
        /**
         * Join URL of the Teams meeting.
         * @format uri
         */
        joinUrl: string;
      };
      output: {
        /** Microsoft Graph online meeting resource. */
        onlineMeeting: {
          /**
           * Online meeting ID.
           * @minLength 1
           */
          id?: string;
          /** Join URL of the online meeting. */
          joinWebUrl?: string | null;
          /** Meeting subject. */
          subject?: string | null;
          /** Scheduled start time. */
          startDateTime?: string | null;
          /** Scheduled end time. */
          endDateTime?: string | null;
          [key: string]: unknown;
        } | null;
      };
    };
    /** Get one Microsoft team by ID. */
    "microsoft_teams.get_team": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Graph fields to include in the response.
         * @minItems 1
         */
        select?: Array<string>;
      };
      output: {
        /**
         * Team ID.
         * @minLength 1
         */
        id?: string;
        /**
         * Team display name.
         * @minLength 1
         */
        displayName?: string;
        /** Team description. */
        description?: string | null;
        /** Microsoft Teams web URL. */
        webUrl?: string;
        /** Whether the team is archived. */
        isArchived?: boolean;
        /** Microsoft Entra tenant ID. */
        tenantId?: string;
        [key: string]: unknown;
      };
    };
    /** Read one meeting transcript as WebVTT text with speaker names. Needs tenant administrator consent. */
    "microsoft_teams.get_transcript_content": {
      input: {
        /**
         * Microsoft Graph online meeting ID.
         * @minLength 1
         */
        onlineMeetingId: string;
        /**
         * Transcript ID.
         * @minLength 1
         */
        transcriptId: string;
      };
      output: {
        /** Media type of content. */
        contentType: "text/vtt";
        /** Transcript text in WebVTT, with <v Speaker> voice tags. */
        content: string;
      };
    };
    /** List the connected account's calendar events between two times, recurring meetings expanded into occurrences, with the fields needed to find each Teams meeting. Times in the result are UTC. */
    "microsoft_teams.list_calendar_view": {
      input: {
        /**
         * Window start, ISO 8601, such as 2026-11-01T00:00:00Z.
         * @format date-time
         */
        startDateTime: string;
        /**
         * Window end, ISO 8601, such as 2026-11-08T00:00:00Z.
         * @format date-time
         */
        endDateTime: string;
        /**
         * Events per page.
         * @minimum 1
         * @maximum 1000
         */
        top?: number;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph events results. */
        events: Array<{
          /**
           * Event ID. calendarView expands recurring meetings, so each occurrence has its own ID.
           * @minLength 1
           */
          id?: string;
          /** Event ID shared by every calendar holding the event. It differs for each occurrence of a recurring series. */
          iCalUId?: string;
          /** Event subject. */
          subject?: string | null;
          /** Microsoft Graph dateTimeTimeZone value. */
          start?: {
            /** Date and time, in the timeZone below. */
            dateTime?: string;
            /** Time zone of dateTime; UTC for this provider's calendar reads. */
            timeZone?: string;
            [key: string]: unknown;
          };
          /** Microsoft Graph dateTimeTimeZone value. */
          end?: {
            /** Date and time, in the timeZone below. */
            dateTime?: string;
            /** Time zone of dateTime; UTC for this provider's calendar reads. */
            timeZone?: string;
            [key: string]: unknown;
          };
          /** Whether the event carries online meeting details. */
          isOnlineMeeting?: boolean;
          /** Online meeting details of the event. */
          onlineMeeting?: {
            /** Join URL of the online meeting. */
            joinUrl?: string | null;
            [key: string]: unknown;
          } | null;
          /** Online meeting provider of the event: teamsForBusiness, skypeForBusiness, skypeForConsumer, or unknown. */
          onlineMeetingProvider?: string;
          /** Whether the event has been canceled. */
          isCancelled?: boolean;
          /** Event type: singleInstance, occurrence, exception, or seriesMaster. */
          type?: string;
          /** ID of the series master for an occurrence, or null for a single event. */
          seriesMasterId?: string | null;
          /** Event organizer. */
          organizer?: {
            /** Microsoft Graph email address. */
            emailAddress?: {
              /** Display name. */
              name?: string;
              /** Email address. */
              address?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Event attendees. */
          attendees?: Array<{
            /** required, optional, or resource. */
            type?: string;
            /** Microsoft Graph email address. */
            emailAddress?: {
              /** Display name. */
              name?: string;
              /** Email address. */
              address?: string;
              [key: string]: unknown;
            };
            /** A Microsoft Graph object. */
            status?: Record<string, unknown>;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List channel posts with optionally expanded replies, or continue root-message or reply pagination. */
    "microsoft_teams.list_channel_messages": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Teams channel ID.
         * @minLength 1
         */
        channelId: string;
        /**
         * Maximum root messages to return.
         * @minimum 1
         * @maximum 50
         */
        top?: number;
        /** Whether to expand replies on each root message. */
        includeReplies?: boolean;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph messages results. */
        messages: Array<{
          /**
           * Message ID.
           * @minLength 1
           */
          id?: string;
          /** Parent message ID for a channel reply. */
          replyToId?: string | null;
          /** Message type. */
          messageType?: string;
          /** Creation timestamp. */
          createdDateTime?: string;
          /** Last modification timestamp. */
          lastModifiedDateTime?: string;
          /** Deletion timestamp. */
          deletedDateTime?: string | null;
          /** Channel post subject. */
          subject?: string | null;
          /** Notification summary. */
          summary?: string | null;
          /** Message importance. */
          importance?: string;
          /** Message locale. */
          locale?: string;
          /** Microsoft Teams message URL. */
          webUrl?: string;
          /** A Microsoft Graph object. */
          from?: Record<string, unknown>;
          /** A Microsoft Graph object. */
          body?: Record<string, unknown>;
          /** A Microsoft Graph object. */
          channelIdentity?: Record<string, unknown>;
          /** Chat containing the message. */
          chatId?: string;
          /** Message attachments. */
          attachments?: Array<Record<string, unknown>>;
          /** Message mentions. */
          mentions?: Array<Record<string, unknown>>;
          /** Message reactions. */
          reactions?: Array<Record<string, unknown>>;
          /** Channel replies expanded with the root message. */
          replies?: Array<Record<string, unknown>>;
          /** Next-page URL for additional expanded replies. */
          repliesNextLink?: string | null;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List messages from an existing one-on-one, group, or meeting chat. */
    "microsoft_teams.list_chat_messages": {
      input: {
        /**
         * Microsoft Teams chat ID.
         * @minLength 1
         */
        chatId: string;
        /**
         * Maximum messages to return.
         * @minimum 1
         * @maximum 50
         */
        top?: number;
        /** Supported Microsoft Graph message ordering. */
        orderby?: string;
        /** Supported Microsoft Graph message filter. */
        filter?: string;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph messages results. */
        messages: Array<{
          /**
           * Message ID.
           * @minLength 1
           */
          id?: string;
          /** Parent message ID for a channel reply. */
          replyToId?: string | null;
          /** Message type. */
          messageType?: string;
          /** Creation timestamp. */
          createdDateTime?: string;
          /** Last modification timestamp. */
          lastModifiedDateTime?: string;
          /** Deletion timestamp. */
          deletedDateTime?: string | null;
          /** Channel post subject. */
          subject?: string | null;
          /** Notification summary. */
          summary?: string | null;
          /** Message importance. */
          importance?: string;
          /** Message locale. */
          locale?: string;
          /** Microsoft Teams message URL. */
          webUrl?: string;
          /** A Microsoft Graph object. */
          from?: Record<string, unknown>;
          /** A Microsoft Graph object. */
          body?: Record<string, unknown>;
          /** A Microsoft Graph object. */
          channelIdentity?: Record<string, unknown>;
          /** Chat containing the message. */
          chatId?: string;
          /** Message attachments. */
          attachments?: Array<Record<string, unknown>>;
          /** Message mentions. */
          mentions?: Array<Record<string, unknown>>;
          /** Message reactions. */
          reactions?: Array<Record<string, unknown>>;
          /** Channel replies expanded with the root message. */
          replies?: Array<Record<string, unknown>>;
          /** Next-page URL for additional expanded replies. */
          repliesNextLink?: string | null;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List chats that include the connected account. */
    "microsoft_teams.list_chats": {
      input: {
        /**
         * Maximum chats to return.
         * @minimum 1
         * @maximum 50
         */
        top?: number;
        /** Supported Microsoft Graph chat filter. */
        filter?: string;
        /** Supported Microsoft Graph chat ordering. */
        orderby?: string;
        /** Related chat data to expand. */
        expand?: "members" | "lastMessagePreview" | "members,lastMessagePreview";
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph chats results. */
        chats: Array<{
          /**
           * Chat ID.
           * @minLength 1
           */
          id?: string;
          /** Chat topic. */
          topic?: string | null;
          /** One-on-one, group, or meeting chat type. */
          chatType?: string;
          /** Microsoft Teams chat URL. */
          webUrl?: string;
          /** Microsoft Entra tenant ID. */
          tenantId?: string;
          /** Chat members when expanded. */
          members?: Array<Record<string, unknown>>;
          /** A Microsoft Graph object. */
          lastMessagePreview?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List teams that the connected account has joined. */
    "microsoft_teams.list_joined_teams": {
      input: {
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph teams results. */
        teams: Array<{
          /**
           * Team ID.
           * @minLength 1
           */
          id?: string;
          /**
           * Team display name.
           * @minLength 1
           */
          displayName?: string;
          /** Team description. */
          description?: string | null;
          /** Microsoft Teams web URL. */
          webUrl?: string;
          /** Whether the team is archived. */
          isArchived?: boolean;
          /** Microsoft Entra tenant ID. */
          tenantId?: string;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List the Microsoft 365 Copilot AI insights of one online meeting, each with its meeting notes and action items. Needs tenant administrator consent, and every user of an app that calls this API needs a Microsoft 365 Copilot license. */
    "microsoft_teams.list_meeting_ai_insights": {
      input: {
        /**
         * Microsoft Graph online meeting ID.
         * @minLength 1
         */
        onlineMeetingId: string;
        /**
         * Microsoft Entra object ID of the user whose view of the meeting to read. Defaults to the connected account.
         * @minLength 1
         */
        userId?: string;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph insights results. */
        insights: Array<{
          /**
           * AI insight ID.
           * @minLength 1
           */
          id: string;
          /** ID of the call the insight was generated for. */
          callId: string | null;
          /** ID that correlates the insight with the meeting's recording and transcript. */
          contentCorrelationId: string | null;
          /** Time the insight was created. */
          createdDateTime: string | null;
          /** Time the insight ended. */
          endDateTime: string | null;
          /** AI-generated meeting notes. */
          meetingNotes: Array<{
            /** Note title. */
            title: string | null;
            /** Note text. */
            text: string | null;
            /** Subpoints of the note. */
            subpoints: Array<{
              /** Subpoint title. */
              title: string | null;
              /** Subpoint text. */
              text: string | null;
            }>;
          }>;
          /** AI-generated action items. */
          actionItems: Array<{
            /** Action item title. */
            title: string | null;
            /** Action item text. */
            text: string | null;
            /** Display name of the person the action item is assigned to. */
            ownerDisplayName: string | null;
          }>;
          /** A Microsoft Graph object. */
          viewpoint: Record<string, unknown> | null;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List the transcripts of one online meeting the connected account can read. Needs tenant administrator consent. */
    "microsoft_teams.list_meeting_transcripts": {
      input: {
        /**
         * Microsoft Graph online meeting ID.
         * @minLength 1
         */
        onlineMeetingId: string;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph transcripts results. */
        transcripts: Array<{
          /**
           * Transcript ID.
           * @minLength 1
           */
          id?: string;
          /** Online meeting ID. */
          meetingId?: string;
          /** Time the transcript was created. */
          createdDateTime?: string;
          /** Time the transcript ended. */
          endDateTime?: string | null;
          /** Graph URL of the transcript content. */
          transcriptContentUrl?: string;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** List channels visible to the connected account in a team. */
    "microsoft_teams.list_team_channels": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Graph fields to include in the response.
         * @minItems 1
         */
        select?: Array<string>;
        /** OData filter expression. */
        filter?: string;
        /**
         * Opaque Microsoft Graph pagination URL returned by a previous call.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Microsoft Graph channels results. */
        channels: Array<{
          /**
           * Channel ID.
           * @minLength 1
           */
          id?: string;
          /**
           * Channel display name.
           * @minLength 1
           */
          displayName?: string;
          /** Channel description. */
          description?: string | null;
          /** Standard, private, or shared membership type. */
          membershipType?: string;
          /** Microsoft Teams channel URL. */
          webUrl?: string;
          /** Microsoft Entra tenant ID. */
          tenantId?: string;
          [key: string]: unknown;
        }>;
        /** Next-page URL, or null when no page remains. */
        nextLink: string | null;
      };
    };
    /** Reply to an existing root message in a Microsoft Teams channel. */
    "microsoft_teams.reply_to_channel_message": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Teams channel ID.
         * @minLength 1
         */
        channelId: string;
        /**
         * Microsoft Teams message ID.
         * @minLength 1
         */
        messageId: string;
        /** Teams message body. */
        body: {
          /** Message body content type. */
          contentType: "text" | "html";
          /** Message body content. */
          content: string;
        };
        /** Channel post subject. */
        subject?: string;
        /** Notification summary. */
        summary?: string;
        /** Message importance. */
        importance?: "normal" | "high" | "urgent";
        /** Message locale. */
        locale?: string;
        /** Message attachments. */
        attachments?: Array<{
          /** Attachment ID referenced by the message body. */
          id?: string;
          /**
           * Attachment MIME type or reference type.
           * @minLength 1
           */
          contentType?: string;
          /** URL for a reference attachment. */
          contentUrl?: string | null;
          /** Serialized attachment content. */
          content?: string | null;
          /** Attachment name. */
          name?: string | null;
          /** Attachment thumbnail URL. */
          thumbnailUrl?: string | null;
          [key: string]: unknown;
        }>;
        /** Message mentions matching body markup. */
        mentions?: Array<{
          /**
           * Mention identifier used by the body markup.
           * @minimum 0
           */
          id?: number;
          /**
           * Text displayed for the mention.
           * @minLength 1
           */
          mentionText?: string;
          /** A Microsoft Graph object. */
          mentioned?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Parent message ID for a channel reply. */
        replyToId?: string | null;
        /** Message type. */
        messageType?: string;
        /** Creation timestamp. */
        createdDateTime?: string;
        /** Last modification timestamp. */
        lastModifiedDateTime?: string;
        /** Deletion timestamp. */
        deletedDateTime?: string | null;
        /** Channel post subject. */
        subject?: string | null;
        /** Notification summary. */
        summary?: string | null;
        /** Message importance. */
        importance?: string;
        /** Message locale. */
        locale?: string;
        /** Microsoft Teams message URL. */
        webUrl?: string;
        /** A Microsoft Graph object. */
        from?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        body?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        channelIdentity?: Record<string, unknown>;
        /** Chat containing the message. */
        chatId?: string;
        /** Message attachments. */
        attachments?: Array<Record<string, unknown>>;
        /** Message mentions. */
        mentions?: Array<Record<string, unknown>>;
        /** Message reactions. */
        reactions?: Array<Record<string, unknown>>;
        /** Channel replies expanded with the root message. */
        replies?: Array<Record<string, unknown>>;
        /** Next-page URL for additional expanded replies. */
        repliesNextLink?: string | null;
        [key: string]: unknown;
      };
    };
    /** Send a new root message to a Microsoft Teams channel. */
    "microsoft_teams.send_channel_message": {
      input: {
        /**
         * Microsoft Teams team ID.
         * @minLength 1
         */
        teamId: string;
        /**
         * Microsoft Teams channel ID.
         * @minLength 1
         */
        channelId: string;
        /** Teams message body. */
        body: {
          /** Message body content type. */
          contentType: "text" | "html";
          /** Message body content. */
          content: string;
        };
        /** Channel post subject. */
        subject?: string;
        /** Notification summary. */
        summary?: string;
        /** Message importance. */
        importance?: "normal" | "high" | "urgent";
        /** Message locale. */
        locale?: string;
        /** Message attachments. */
        attachments?: Array<{
          /** Attachment ID referenced by the message body. */
          id?: string;
          /**
           * Attachment MIME type or reference type.
           * @minLength 1
           */
          contentType?: string;
          /** URL for a reference attachment. */
          contentUrl?: string | null;
          /** Serialized attachment content. */
          content?: string | null;
          /** Attachment name. */
          name?: string | null;
          /** Attachment thumbnail URL. */
          thumbnailUrl?: string | null;
          [key: string]: unknown;
        }>;
        /** Message mentions matching body markup. */
        mentions?: Array<{
          /**
           * Mention identifier used by the body markup.
           * @minimum 0
           */
          id?: number;
          /**
           * Text displayed for the mention.
           * @minLength 1
           */
          mentionText?: string;
          /** A Microsoft Graph object. */
          mentioned?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Parent message ID for a channel reply. */
        replyToId?: string | null;
        /** Message type. */
        messageType?: string;
        /** Creation timestamp. */
        createdDateTime?: string;
        /** Last modification timestamp. */
        lastModifiedDateTime?: string;
        /** Deletion timestamp. */
        deletedDateTime?: string | null;
        /** Channel post subject. */
        subject?: string | null;
        /** Notification summary. */
        summary?: string | null;
        /** Message importance. */
        importance?: string;
        /** Message locale. */
        locale?: string;
        /** Microsoft Teams message URL. */
        webUrl?: string;
        /** A Microsoft Graph object. */
        from?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        body?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        channelIdentity?: Record<string, unknown>;
        /** Chat containing the message. */
        chatId?: string;
        /** Message attachments. */
        attachments?: Array<Record<string, unknown>>;
        /** Message mentions. */
        mentions?: Array<Record<string, unknown>>;
        /** Message reactions. */
        reactions?: Array<Record<string, unknown>>;
        /** Channel replies expanded with the root message. */
        replies?: Array<Record<string, unknown>>;
        /** Next-page URL for additional expanded replies. */
        repliesNextLink?: string | null;
        [key: string]: unknown;
      };
    };
    /** Send a message to an existing one-on-one, group, or meeting chat. */
    "microsoft_teams.send_chat_message": {
      input: {
        /**
         * Microsoft Teams chat ID.
         * @minLength 1
         */
        chatId: string;
        /** Teams message body. */
        body: {
          /** Message body content type. */
          contentType: "text" | "html";
          /** Message body content. */
          content: string;
        };
        /** Channel post subject. */
        subject?: string;
        /** Notification summary. */
        summary?: string;
        /** Message importance. */
        importance?: "normal" | "high" | "urgent";
        /** Message locale. */
        locale?: string;
        /** Message attachments. */
        attachments?: Array<{
          /** Attachment ID referenced by the message body. */
          id?: string;
          /**
           * Attachment MIME type or reference type.
           * @minLength 1
           */
          contentType?: string;
          /** URL for a reference attachment. */
          contentUrl?: string | null;
          /** Serialized attachment content. */
          content?: string | null;
          /** Attachment name. */
          name?: string | null;
          /** Attachment thumbnail URL. */
          thumbnailUrl?: string | null;
          [key: string]: unknown;
        }>;
        /** Message mentions matching body markup. */
        mentions?: Array<{
          /**
           * Mention identifier used by the body markup.
           * @minimum 0
           */
          id?: number;
          /**
           * Text displayed for the mention.
           * @minLength 1
           */
          mentionText?: string;
          /** A Microsoft Graph object. */
          mentioned?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
      output: {
        /**
         * Message ID.
         * @minLength 1
         */
        id?: string;
        /** Parent message ID for a channel reply. */
        replyToId?: string | null;
        /** Message type. */
        messageType?: string;
        /** Creation timestamp. */
        createdDateTime?: string;
        /** Last modification timestamp. */
        lastModifiedDateTime?: string;
        /** Deletion timestamp. */
        deletedDateTime?: string | null;
        /** Channel post subject. */
        subject?: string | null;
        /** Notification summary. */
        summary?: string | null;
        /** Message importance. */
        importance?: string;
        /** Message locale. */
        locale?: string;
        /** Microsoft Teams message URL. */
        webUrl?: string;
        /** A Microsoft Graph object. */
        from?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        body?: Record<string, unknown>;
        /** A Microsoft Graph object. */
        channelIdentity?: Record<string, unknown>;
        /** Chat containing the message. */
        chatId?: string;
        /** Message attachments. */
        attachments?: Array<Record<string, unknown>>;
        /** Message mentions. */
        mentions?: Array<Record<string, unknown>>;
        /** Message reactions. */
        reactions?: Array<Record<string, unknown>>;
        /** Channel replies expanded with the root message. */
        replies?: Array<Record<string, unknown>>;
        /** Next-page URL for additional expanded replies. */
        repliesNextLink?: string | null;
        [key: string]: unknown;
      };
    };
  }
}
