import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the credits left on the TranscriptFetch account the connected API key belongs to. Free to call. */
    "transcriptfetch.get_credits": {
      input: Record<string, never>;
      output: {
        /** The credits the account can still spend, or null for an unlimited account. */
        creditsRemaining?: number | null;
        /** The identifier of the account the API key belongs to. */
        userId?: string | null;
        /** Request details TranscriptFetch returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking TranscriptFetch for support.
           * @minLength 1
           */
          requestId?: string;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsSpent?: number;
          /** The credits left on the account after this request, or null when unlimited. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Get the transcript of a video from a YouTube, TikTok or Instagram link, a YouTube video id or a direct media file link. Reads the caption track when there is one; otherwise it can transcribe the audio, which costs more credits and may take a while for long media. */
    "transcriptfetch.get_transcript": {
      input: {
        /**
         * The video link, the 11-character YouTube video id, or a direct media file link (mp4, mp3, wav and similar).
         * @minLength 1
         * @maxLength 2000
         * @pattern \S
         */
        video: string;
        /**
         * YouTube only. "original" for the language spoken in the video (never a dub or a translation), or a language code such as es, ja or pt-BR for that caption track. Omit it for the default track.
         * @minLength 1
         * @maxLength 40
         * @pattern \S
         */
        language?: string;
        /** Where the text may come from. auto (default) reads captions and transcribes the audio when there are none, at 1 credit per started 5 minutes of audio. captions never pays for audio and fails when there is no caption track. audio always transcribes the audio. */
        mode?: "auto" | "captions" | "audio";
        /** Whether to return the timed segments as well as the text. Defaults to false here, so the answer holds the text alone and stays small. */
        timestamps?: boolean;
      };
      output: {
        /** The transcript in TranscriptFetch's shared shape. A field the source does not report is null. */
        transcript?: {
          /** Always transcript. */
          kind?: string;
          /**
           * The item's id on its platform, or the address for a direct file.
           * @minLength 1
           */
          video_id: string;
          /** The canonical address of the item. */
          url?: string | null;
          /** Where the item lives: youtube, tiktok, instagram or file. */
          platform: string;
          /** The title, or the caption of a TikTok or Instagram post. */
          title?: string | null;
          /** The creator, as the platform names them. */
          channel?: string | null;
          /** The length in seconds, when the source reports it. */
          duration?: number | null;
          /** The language of the words, as a language code. */
          language?: string | null;
          /** Where the words came from: captions or audio (transcribed from the sound). */
          source: string;
          /** The whole transcript as one string. */
          text?: string | null;
          /** The timed lines of the transcript. Present only when timestamps is true. */
          segments?: Array<{
            /** Where the line starts, in seconds. */
            start: number;
            /** How long the line lasts, in seconds. */
            duration?: number;
            /** The words in this line. */
            text: string;
            [key: string]: unknown;
          }> | null;
          [key: string]: unknown;
        };
        /** Request details TranscriptFetch returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking TranscriptFetch for support.
           * @minLength 1
           */
          requestId?: string;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsSpent?: number;
          /** The credits left on the account after this request, or null when unlimited. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** List the videos a channel or creator has published, newest first, one page at a time. Works for a YouTube channel, a TikTok profile and an Instagram profile. */
    "transcriptfetch.list_channel_videos": {
      input: {
        /**
         * YouTube: an @handle, a /channel/UC... link or a UC... id. TikTok: a profile link such as tiktok.com/@user. Instagram: a profile link such as instagram.com/user/.
         * @minLength 1
         * @maxLength 2000
         * @pattern \S
         */
        channel: string;
        /**
         * How many videos to return on one page, 1 to 50. Defaults to 5.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * The cursor returned by the previous page. Omit it for the first page. Send the same other options with it.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The platform the videos come from: youtube, tiktok or instagram. */
        platform?: string | null;
        /** The videos on this page. */
        videos?: Array<{
          /**
           * The platform's own identifier for the video.
           * @minLength 1
           */
          videoId: string;
          /**
           * The address of the video.
           * @format uri
           */
          url: string;
          /** The video title. */
          title?: string;
          /** The length in seconds, when the source reports it. */
          duration?: number | null;
          /** The name of the channel or creator. */
          channel?: string | null;
          /** When the video was uploaded. Exact on TikTok and Instagram, approximate on YouTube listings. */
          publishedAt?: string | null;
          /** Engagement counts where the source exposes them, such as plays. */
          stats?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page, or null when there is none. */
        cursor?: string | null;
        /** Whether another page can be read with the cursor. */
        hasMore?: boolean;
        /** A caveat about the listing, such as a note that a channel has no such tab. */
        notice?: string | null;
        /** Request details TranscriptFetch returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking TranscriptFetch for support.
           * @minLength 1
           */
          requestId?: string;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsSpent?: number;
          /** The credits left on the account after this request, or null when unlimited. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** List the videos in a YouTube or TikTok playlist, one page at a time. */
    "transcriptfetch.list_playlist_videos": {
      input: {
        /**
         * YouTube: a playlist link or a PL... id. TikTok: a playlist link such as tiktok.com/@user/playlist/name-id.
         * @minLength 1
         * @maxLength 2000
         * @pattern \S
         */
        playlist: string;
        /**
         * How many videos to return on one page, 1 to 50. Defaults to 5.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * The cursor returned by the previous page. Omit it for the first page. Send the same other options with it.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The platform the videos come from: youtube, tiktok or instagram. */
        platform?: string | null;
        /** The videos on this page. */
        videos?: Array<{
          /**
           * The platform's own identifier for the video.
           * @minLength 1
           */
          videoId: string;
          /**
           * The address of the video.
           * @format uri
           */
          url: string;
          /** The video title. */
          title?: string;
          /** The length in seconds, when the source reports it. */
          duration?: number | null;
          /** The name of the channel or creator. */
          channel?: string | null;
          /** When the video was uploaded. Exact on TikTok and Instagram, approximate on YouTube listings. */
          publishedAt?: string | null;
          /** Engagement counts where the source exposes them, such as plays. */
          stats?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page, or null when there is none. */
        cursor?: string | null;
        /** Whether another page can be read with the cursor. */
        hasMore?: boolean;
        /** A caveat about the listing, such as a note that a channel has no such tab. */
        notice?: string | null;
        /** Request details TranscriptFetch returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking TranscriptFetch for support.
           * @minLength 1
           */
          requestId?: string;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsSpent?: number;
          /** The credits left on the account after this request, or null when unlimited. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Search for videos by keyword on YouTube, TikTok or Instagram. Each result's url can be passed to get_transcript. Read one page at a time and pass the returned cursor for the next. */
    "transcriptfetch.search_videos": {
      input: {
        /**
         * The keywords to search for.
         * @minLength 1
         * @maxLength 2000
         * @pattern \S
         */
        query: string;
        /** Where to search. Defaults to youtube. */
        platform?: "youtube" | "tiktok" | "instagram";
        /** YouTube only. Keep videos uploaded within this period. */
        upload_date?: "hour" | "today" | "week" | "month" | "year";
        /** YouTube only. Keep short (under 4 minutes), medium (4 to 20 minutes) or long (over 20 minutes) videos. */
        duration?: "short" | "medium" | "long";
        /**
         * How many videos to return on one page, 1 to 50. Defaults to 5.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * The cursor returned by the previous page. Omit it for the first page. Send the same other options with it.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The platform the videos come from: youtube, tiktok or instagram. */
        platform?: string | null;
        /** The videos on this page. */
        videos?: Array<{
          /**
           * The platform's own identifier for the video.
           * @minLength 1
           */
          videoId: string;
          /**
           * The address of the video.
           * @format uri
           */
          url: string;
          /** The video title. */
          title?: string;
          /** The length in seconds, when the source reports it. */
          duration?: number | null;
          /** The name of the channel or creator. */
          channel?: string | null;
          /** When the video was uploaded. Exact on TikTok and Instagram, approximate on YouTube listings. */
          publishedAt?: string | null;
          /** Engagement counts where the source exposes them, such as plays. */
          stats?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page, or null when there is none. */
        cursor?: string | null;
        /** Whether another page can be read with the cursor. */
        hasMore?: boolean;
        /** A caveat about the listing, such as a note that a channel has no such tab. */
        notice?: string | null;
        /** Request details TranscriptFetch returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking TranscriptFetch for support.
           * @minLength 1
           */
          requestId?: string;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsSpent?: number;
          /** The credits left on the account after this request, or null when unlimited. */
          creditsRemaining?: number | null;
        };
      };
    };
  }
}
