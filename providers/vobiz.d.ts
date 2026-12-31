import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Place an outbound Vobiz call to a phone number or SIP URI. When the call is answered, Vobiz fetches call instructions (VobizXML) from answerUrl. */
    "vobiz.create_call": {
      input: {
        /**
         * The phone number in E.164 format or SIP URI to call. Separate several destinations with < to call them all.
         * @minLength 1
         */
        to: string;
        /**
         * A phone number on the account to use as caller ID.
         * @minLength 1
         */
        from: string;
        /**
         * The URL that returns VobizXML instructions when the call is answered.
         * @format uri
         */
        answerUrl: string;
        /** The HTTP method Vobiz should use for the URL. */
        answerMethod?: "GET" | "POST";
        /**
         * The URL Vobiz notifies when the call ends.
         * @format uri
         */
        hangupUrl?: string;
        /** The HTTP method Vobiz should use for the URL. */
        hangupMethod?: "GET" | "POST";
        /**
         * The URL Vobiz notifies when the call starts ringing.
         * @format uri
         */
        ringUrl?: string;
        /**
         * The URL Vobiz requests when answerUrl fails.
         * @format uri
         */
        fallbackUrl?: string;
        /**
         * The caller name to show, up to 50 characters.
         * @maxLength 50
         */
        callerName?: string;
        /**
         * Seconds to ring before giving up.
         * @minimum 1
         */
        ringTimeout?: number;
        /**
         * The maximum call length in seconds after it is answered.
         * @minimum 1
         */
        timeLimit?: number;
        /** Detect answering machines: true reports it, hangup ends the call. */
        machineDetection?: "true" | "hangup";
      };
      output: {
        /** The request UUID of the queued call. Use it to match the call in answer and hangup callbacks. */
        requestUuid: string;
        /** The Vobiz API request ID. */
        apiId: string | null;
        /** The status message from Vobiz. */
        message: string | null;
      };
    };
    /** Fetch the profile and call limits of the connected Vobiz account. */
    "vobiz.get_account": {
      input: Record<string, never>;
      output: {
        /** The Vobiz account Auth ID. */
        authId: string;
        /** The account holder name. */
        name: string | null;
        /** The account email address. */
        email: string | null;
        /** The company name on the account. */
        company: string | null;
        /** The Vobiz account type. */
        accountType: string | null;
        /** Whether the account is billed postpaid. */
        postpaid: boolean | null;
        /** Whether the account is enabled. */
        enabled: boolean | null;
        /** The account country code. */
        country: string | null;
        /** The account timezone. */
        timezone: string | null;
        /** The maximum number of calls the account may start per second. */
        cpsLimit: number | null;
        /** The maximum number of simultaneous calls on the account. */
        concurrentCallsLimit: number | null;
      };
    };
    /** Fetch the current balance of the connected Vobiz account in one currency. */
    "vobiz.get_balance": {
      input: {
        /**
         * The ISO currency code of the balance, such as INR or USD.
         * @minLength 1
         * @default "INR"
         */
        currency?: string;
      };
      output: {
        /** The currency of the balance. */
        currency: string;
        /** The account balance. */
        balance: number | null;
        /** The balance available for new calls after reserved funds. */
        availableBalance: number | null;
        /** Funds held for calls in progress. */
        reservedFunds: number | null;
        /** Promotional credit on the account. */
        promotionalBalance: number | null;
        /** The credit limit for postpaid accounts. */
        creditLimit: number | null;
        /** Whether the account is billed postpaid. */
        isPostpaid: boolean | null;
        /** The status of the balance wallet. */
        status: string | null;
      };
    };
    /** Fetch the call detail record of one completed Vobiz call. */
    "vobiz.get_call": {
      input: {
        /**
         * The UUID of the completed call to fetch.
         * @minLength 1
         */
        callUuid: string;
      };
      output: {
        /** The Vobiz call UUID. */
        callUuid?: string;
        /** The call direction, inbound or outbound. */
        direction?: string | null;
        /** The caller phone number. */
        from?: string | null;
        /** The called phone number. */
        to?: string | null;
        /** The caller name, when one was sent. */
        callerName?: string | null;
        /** The telephony hangup cause, such as NORMAL_CLEARING or NO_ANSWER. */
        hangupCause?: string | null;
        /** A readable name for the hangup cause. */
        hangupCauseName?: string | null;
        /** Which side ended the call. */
        hangupSource?: string | null;
        /** The total call duration in seconds. */
        duration?: number | null;
        /** The billed duration in seconds. */
        billSeconds?: number | null;
        /** How long the call rang, in seconds. */
        ringTime?: number | null;
        /** The total cost of the call. */
        cost?: number | null;
        /** The currency of the call cost. */
        currency?: string | null;
        /** When the call started. */
        startTime?: string | null;
        /** When the call was answered, if it was. */
        answerTime?: string | null;
        /** When the call ended. */
        endTime?: string | null;
        /** Why the call failed, if it did. */
        failureReason?: string | null;
        /** The SIP Call-ID of the call. */
        sipCallId?: string | null;
        /** The product the call went through, such as voice-api or sip-trunking. */
        context?: string | null;
      };
    };
    /** End a Vobiz call that is in progress. */
    "vobiz.hangup_call": {
      input: {
        /**
         * The UUID of the live call to end.
         * @minLength 1
         */
        callUuid: string;
      };
      output: {
        /** The UUID of the call that was ended. */
        callUuid: string;
        /** Whether Vobiz accepted the hangup request. */
        hungUp: boolean;
      };
    };
    /** List completed Vobiz calls (call detail records) with optional number, date, direction, and pagination filters. */
    "vobiz.list_calls": {
      input: {
        /** Only include calls from this phone number. */
        fromNumber?: string;
        /** Only include calls to this phone number. */
        toNumber?: string;
        /**
         * Only include calls on or after this date (YYYY-MM-DD). Send together with endDate.
         * @format date
         */
        startDate?: string;
        /**
         * Only include calls on or before this date (YYYY-MM-DD). Send together with startDate.
         * @format date
         */
        endDate?: string;
        /** Only include calls in this direction. */
        direction?: "inbound" | "outbound";
        /**
         * Only include calls lasting at least this many seconds.
         * @minimum 0
         */
        minDuration?: number;
        /** Only include calls with this hangup cause, such as NORMAL_CLEARING. */
        hangupCause?: string;
        /**
         * The page number to return, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * The maximum number of calls to return in one page.
         * @minimum 1
         * @maximum 100
         */
        perPage?: number;
      };
      output: {
        /** The normalized call detail records. */
        calls: Array<{
          /** The Vobiz call UUID. */
          callUuid?: string;
          /** The call direction, inbound or outbound. */
          direction?: string | null;
          /** The caller phone number. */
          from?: string | null;
          /** The called phone number. */
          to?: string | null;
          /** The caller name, when one was sent. */
          callerName?: string | null;
          /** The telephony hangup cause, such as NORMAL_CLEARING or NO_ANSWER. */
          hangupCause?: string | null;
          /** A readable name for the hangup cause. */
          hangupCauseName?: string | null;
          /** Which side ended the call. */
          hangupSource?: string | null;
          /** The total call duration in seconds. */
          duration?: number | null;
          /** The billed duration in seconds. */
          billSeconds?: number | null;
          /** How long the call rang, in seconds. */
          ringTime?: number | null;
          /** The total cost of the call. */
          cost?: number | null;
          /** The currency of the call cost. */
          currency?: string | null;
          /** When the call started. */
          startTime?: string | null;
          /** When the call was answered, if it was. */
          answerTime?: string | null;
          /** When the call ended. */
          endTime?: string | null;
          /** Why the call failed, if it did. */
          failureReason?: string | null;
          /** The SIP Call-ID of the call. */
          sipCallId?: string | null;
          /** The product the call went through, such as voice-api or sip-trunking. */
          context?: string | null;
        }>;
        /** The current page number. */
        page: number | null;
        /** The page size for this result. */
        perPage: number | null;
        /** The total number of calls matching the filters. */
        total: number | null;
        /** The total number of pages. */
        pages: number | null;
        /** Whether another page of calls exists. */
        hasNext: boolean | null;
      };
    };
    /** List the phone numbers rented by the connected Vobiz account. */
    "vobiz.list_phone_numbers": {
      input: {
        /** Only include numbers matching this phone number, including the country code. */
        search?: string;
        /**
         * The page number to return, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * The maximum number of phone numbers to return in one page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The phone numbers on the account. */
        phoneNumbers: Array<{
          /** The phone number in E.164 format. */
          e164?: string;
          /** The ISO country code of the number. */
          country?: string | null;
          /** The region or city of the number. */
          region?: string | null;
          /** The status of the number. */
          status?: string | null;
          /** Whether the number can make and receive voice calls. */
          voiceEnabled?: boolean | null;
          /** The Vobiz application that answers calls to this number, if any. */
          applicationId?: string | null;
          /** The monthly rental fee of the number. */
          monthlyFee?: number | null;
          /** The currency of the rental fee. */
          currency?: string | null;
          /** When the number was rented. */
          purchasedAt?: string | null;
        }>;
        /** The current page number. */
        page: number | null;
        /** The page size for this result. */
        perPage: number | null;
        /** The total number of phone numbers on the account. */
        total: number | null;
      };
    };
    /** List call and conference recordings on the connected Vobiz account, newest first. */
    "vobiz.list_recordings": {
      input: {
        /**
         * The maximum number of recordings to return.
         * @minimum 1
         */
        limit?: number;
        /**
         * The number of recordings to skip.
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** The normalized recordings. */
        recordings: Array<{
          /** The Vobiz recording ID. */
          recordingId?: string;
          /** The UUID of the recorded call. */
          callUuid?: string | null;
          /** The conference that was recorded, if any. */
          conferenceName?: string | null;
          /** The caller phone number. */
          from?: string | null;
          /** The called phone number. */
          to?: string | null;
          /** The URL of the recording file. */
          recordingUrl?: string | null;
          /** The audio format of the recording. */
          recordingFormat?: string | null;
          /** The recording length in milliseconds. */
          durationMs?: number | null;
          /** When the recording was created. */
          addTime?: string | null;
        }>;
        /** The page size for this result. */
        limit: number | null;
        /** The offset of the first recording in this result. */
        offset: number | null;
        /** The total number of recordings on the account. */
        totalCount: number | null;
        /** Whether more recordings exist after this page. */
        hasNext: boolean;
      };
    };
  }
}
