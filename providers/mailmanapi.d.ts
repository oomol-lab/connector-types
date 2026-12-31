import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Cancel a draft, or an approved piece within 30 minutes of its approval. A piece canceled in time costs nothing. */
    "mailmanapi.cancel_mail": {
      input: {
        /**
         * The mailpiece ID, which starts with mp_.
         * @minLength 1
         * @pattern \S
         */
        id: string;
      };
      output: {
        /** The mailpiece ID, which starts with mp_. */
        id: string;
        /** Whether a test or a live key made the piece. */
        mode?: "test" | "live";
        /** Where the piece is: draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded. */
        state: string;
        /** The kind of mail. */
        product?: "letter" | "postcard";
        /** The USPS service. */
        service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
        /** The number of letter pages. */
        pages?: number | null;
        /** The full price in US cents, with printing and postage. */
        total_cents: number;
        /** The page where a person reviews a draft and pays for it. */
        approval_url?: string | null;
        /** The private page with the piece's status and history. */
        mail_url: string;
        /** The PDF that is printed. */
        preview_url?: string;
        /** The USPS tracking number, for services that have one. */
        tracking_number?: string | null;
        /** The signed return receipt as a PDF, for certified_err after delivery. */
        receipt_url?: string | null;
        /** The time until which an approved piece can still be canceled. */
        cancel_until?: string | null;
        /** What to do next with this piece. */
        next_step: string;
        /**
         * When the piece was made.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the piece last changed.
         * @format date-time
         */
        updated_at?: string;
        [key: string]: unknown;
      };
    };
    /** Print and mail a physical letter in the US by USPS First-Class, Certified Mail, Priority Mail or Priority Mail Express. Without send it makes a free draft with a page where a person reviews it and pays. */
    "mailmanapi.create_letter": {
      input: Record<string, unknown>;
      output: {
        /** The mailpiece ID, which starts with mp_. */
        id: string;
        /** Whether a test or a live key made the piece. */
        mode?: "test" | "live";
        /** Where the piece is: draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded. */
        state: string;
        /** The kind of mail. */
        product?: "letter" | "postcard";
        /** The USPS service. */
        service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
        /** The number of letter pages. */
        pages?: number | null;
        /** The full price in US cents, with printing and postage. */
        total_cents: number;
        /** The page where a person reviews a draft and pays for it. */
        approval_url?: string | null;
        /** The private page with the piece's status and history. */
        mail_url: string;
        /** The PDF that is printed. */
        preview_url?: string;
        /** The USPS tracking number, for services that have one. */
        tracking_number?: string | null;
        /** The signed return receipt as a PDF, for certified_err after delivery. */
        receipt_url?: string | null;
        /** The time until which an approved piece can still be canceled. */
        cancel_until?: string | null;
        /** What to do next with this piece. */
        next_step: string;
        /**
         * When the piece was made.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the piece last changed.
         * @format date-time
         */
        updated_at?: string;
        [key: string]: unknown;
      };
    };
    /** Print and mail a physical postcard in the US, in color on both sides. Without send it makes a free draft with a page where a person reviews it and pays. */
    "mailmanapi.create_postcard": {
      input: {
        /**
         * A key of your own for this one piece, such as invoice-1042-reminder. A retry with the same key and content returns the same piece and never mails or charges twice.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9._:-]+$
         */
        idempotency_key: string;
        /** The US address the piece is mailed to. */
        to: Record<string, unknown>;
        /** The US return address of the sender. */
        from: Record<string, unknown>;
        /**
         * Your own reference, such as an invoice or claim number. It is never printed.
         * @minLength 1
         * @maxLength 40
         * @pattern \S
         */
        reference?: string;
        /** Set to true to print and mail the piece now, paid from the account's prepaid balance. The key's owner has to turn on sending without human approval first. Leave it out to get a free draft that a person reviews and pays for at approval_url. */
        send?: boolean;
        /**
         * Only with send. The most to pay for this piece, in US cents. A piece that costs more stays a draft.
         * @minimum 1
         */
        max_total_cents?: number;
        /** Only with send. Keep the piece as a draft when the address could not be confirmed or a blank such as [Your Name] is still in the text. */
        hold_on_warning?: boolean;
        /** The size in inches. */
        size: "4x6" | "6x9" | "6x11";
        /**
         * A public https link to the front: a PNG, a JPEG or a one-page PDF.
         * @format uri
         */
        front_url: string;
        /**
         * The message printed on the back.
         * @minLength 1
         * @pattern \S
         */
        back_text: string;
      };
      output: {
        /** The mailpiece ID, which starts with mp_. */
        id: string;
        /** Whether a test or a live key made the piece. */
        mode?: "test" | "live";
        /** Where the piece is: draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded. */
        state: string;
        /** The kind of mail. */
        product?: "letter" | "postcard";
        /** The USPS service. */
        service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
        /** The number of letter pages. */
        pages?: number | null;
        /** The full price in US cents, with printing and postage. */
        total_cents: number;
        /** The page where a person reviews a draft and pays for it. */
        approval_url?: string | null;
        /** The private page with the piece's status and history. */
        mail_url: string;
        /** The PDF that is printed. */
        preview_url?: string;
        /** The USPS tracking number, for services that have one. */
        tracking_number?: string | null;
        /** The signed return receipt as a PDF, for certified_err after delivery. */
        receipt_url?: string | null;
        /** The time until which an approved piece can still be canceled. */
        cancel_until?: string | null;
        /** What to do next with this piece. */
        next_step: string;
        /**
         * When the piece was made.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the piece last changed.
         * @format date-time
         */
        updated_at?: string;
        [key: string]: unknown;
      };
    };
    /** Get the prepaid balance that pays for mail sent without a person approving it. */
    "mailmanapi.get_balance": {
      input: Record<string, never>;
      output: {
        /** Whether the key is a test or a live key. */
        mode?: "test" | "live";
        /** The balance in US cents. */
        balance_cents: number;
        /** The currency, which is usd. */
        currency: string;
        [key: string]: unknown;
      };
    };
    /** Get one letter or postcard with its status, USPS tracking number and, for certified_err, the signed return receipt. */
    "mailmanapi.get_mail": {
      input: {
        /**
         * The mailpiece ID, which starts with mp_.
         * @minLength 1
         * @pattern \S
         */
        id: string;
      };
      output: {
        /** The mailpiece ID, which starts with mp_. */
        id: string;
        /** Whether a test or a live key made the piece. */
        mode?: "test" | "live";
        /** Where the piece is: draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded. */
        state: string;
        /** The kind of mail. */
        product?: "letter" | "postcard";
        /** The USPS service. */
        service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
        /** The number of letter pages. */
        pages?: number | null;
        /** The full price in US cents, with printing and postage. */
        total_cents: number;
        /** The page where a person reviews a draft and pays for it. */
        approval_url?: string | null;
        /** The private page with the piece's status and history. */
        mail_url: string;
        /** The PDF that is printed. */
        preview_url?: string;
        /** The USPS tracking number, for services that have one. */
        tracking_number?: string | null;
        /** The signed return receipt as a PDF, for certified_err after delivery. */
        receipt_url?: string | null;
        /** The time until which an approved piece can still be canceled. */
        cancel_until?: string | null;
        /** What to do next with this piece. */
        next_step: string;
        /**
         * When the piece was made.
         * @format date-time
         */
        created_at?: string;
        /**
         * When the piece last changed.
         * @format date-time
         */
        updated_at?: string;
        [key: string]: unknown;
      };
    };
    /** List the letters and postcards made with this API key, newest first. */
    "mailmanapi.list_mail": {
      input: {
        /**
         * The number of pieces to return.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * The next_cursor of the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
        /**
         * Only pieces that changed at or after this time.
         * @format date-time
         */
        updated_since?: string;
      };
      output: {
        /** The letters and postcards. */
        mail?: Array<{
          /** The mailpiece ID, which starts with mp_. */
          id: string;
          /** Whether a test or a live key made the piece. */
          mode?: "test" | "live";
          /** Where the piece is: draft, paid, screening, review, submitted, printed, mailed, in_transit, delivered, receipt_ready, canceled, failed, returned or refunded. */
          state: string;
          /** The kind of mail. */
          product?: "letter" | "postcard";
          /** The USPS service. */
          service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
          /** The number of letter pages. */
          pages?: number | null;
          /** The full price in US cents, with printing and postage. */
          total_cents: number;
          /** The page where a person reviews a draft and pays for it. */
          approval_url?: string | null;
          /** The private page with the piece's status and history. */
          mail_url: string;
          /** The PDF that is printed. */
          preview_url?: string;
          /** The USPS tracking number, for services that have one. */
          tracking_number?: string | null;
          /** The signed return receipt as a PDF, for certified_err after delivery. */
          receipt_url?: string | null;
          /** The time until which an approved piece can still be canceled. */
          cancel_until?: string | null;
          /** What to do next with this piece. */
          next_step: string;
          /**
           * When the piece was made.
           * @format date-time
           */
          created_at?: string;
          /**
           * When the piece last changed.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** The cursor of the next page, or null on the last page. */
        next_cursor?: string | null;
      };
    };
    /** Get the full price of a letter or postcard, with printing and postage, before making it. */
    "mailmanapi.quote_mail": {
      input: {
        product?: "letter";
        [key: string]: unknown;
      } | {
        product?: "postcard";
        service?: "first_class";
        [key: string]: unknown;
      };
      output: {
        /** The kind of mail. */
        product?: "letter" | "postcard";
        /** The USPS service. */
        service?: "first_class" | "certified" | "certified_err" | "priority" | "priority_express";
        /** The number of letter pages. */
        pages?: number | null;
        /** What the price is made of. */
        line_items?: Array<Record<string, unknown>>;
        /** The full price in US cents. */
        total_cents: number;
        /** The currency, which is usd. */
        currency: string;
        [key: string]: unknown;
      };
    };
    /** Check whether USPS can deliver mail to a US postal address, and get the corrected address. */
    "mailmanapi.verify_address": {
      input: {
        /** The US address to check. */
        address: {
          /**
           * The person's name, up to 40 characters.
           * @minLength 1
           * @maxLength 40
           * @pattern \S
           */
          name?: string;
          /**
           * The company or organization name.
           * @minLength 1
           * @pattern \S
           */
          organization?: string;
          /**
           * The street address or PO Box.
           * @minLength 1
           * @maxLength 64
           * @pattern \S
           */
          line1: string;
          /**
           * The apartment, suite or unit.
           * @minLength 1
           * @maxLength 64
           * @pattern \S
           */
          line2?: string;
          /**
           * The city name.
           * @minLength 1
           * @pattern \S
           */
          city: string;
          /**
           * The two-letter USPS state code, such as GA.
           * @pattern ^[A-Z]{2}$
           */
          state: string;
          /**
           * The 5-digit ZIP Code or ZIP+4.
           * @pattern ^\d{5}(-\d{4})?$
           */
          zip: string;
        };
      };
      output: {
        /** Whether mail can be delivered there. */
        status: "deliverable" | "corrected" | "unconfirmed" | "undeliverable";
        /** The address as USPS writes it. */
        address?: Record<string, unknown>;
        /** The result in one sentence. */
        message: string;
        [key: string]: unknown;
      };
    };
  }
}
