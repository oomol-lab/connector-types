import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Generate a PDF or PNG from a pdf noodle template. Returns a signed URL, or requestId after the upstream 30-second timeout; then use get_pdf_status. Custom S3 destinations may replace an existing file. */
    "pdfnoodle.generate_pdf": {
      input: {
        /**
         * Template identifier returned by list_templates.
         * @minLength 1
         */
        templateId: string;
        /** Template variables, including nested objects and arrays. */
        data: Record<string, unknown>;
        /** Return a PNG instead of a PDF; defaults to false. */
        convertToImage?: boolean;
        /** Embedded PDF metadata. */
        metadata?: {
          /** Document title; defaults to the template name. */
          title?: string;
          /** Document author; defaults to pdfnoodle. */
          author?: string;
          /** Document subject. */
          subject?: string;
          /** Document keywords. */
          keywords?: Array<string>;
          /** Original content creation software; defaults to pdfnoodle. */
          creator?: string;
        };
        /** ID of a configured S3 connection; requires the high plan. */
        s3_bucket?: string;
        /** Destination path and filename without extension in the configured S3 connection. */
        s3_key?: string;
        /** Signed download URL lifetime in seconds; defaults to 3600. */
        signedUrlExpiresIn?: number;
        /** Customer UUID for an embedded white-label customized template. */
        externalId?: string;
        /** Hide the header and footer on the first page; defaults to false. */
        hasCover?: boolean;
        /** Include debugging properties in the response; defaults to false. */
        debug?: boolean;
      };
      output: {
        /** Temporary download URL; empty while processing or after failure. */
        signedUrl?: string;
        /** Request identifier for queued generation. */
        requestId?: string;
        /** Upstream status URL; use get_pdf_status with requestId to query safely. */
        statusUrl?: string;
        /** Upstream generation message. */
        message?: string;
        /** Generation status: ONGOING, SUCCESS or FAILED. */
        renderStatus?: string;
        /** Generation timing, file size and other upstream metadata. */
        metadata?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get pdf noodle generation status and the temporary download URL without resubmitting the generation request. */
    "pdfnoodle.get_pdf_status": {
      input: {
        /**
         * Request identifier from submit_pdf or a queued generate_pdf response.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /** Temporary download URL; empty while processing or after failure. */
        signedUrl?: string;
        /** Request identifier for queued generation. */
        requestId?: string;
        /** Upstream status URL; use get_pdf_status with requestId to query safely. */
        statusUrl?: string;
        /** Upstream generation message. */
        message?: string;
        /** Generation status: ONGOING, SUCCESS or FAILED. */
        renderStatus?: string;
        /** Generation timing, file size and other upstream metadata. */
        metadata?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a pdf noodle template, or its creation status while AI template creation is pending. */
    "pdfnoodle.get_template": {
      input: {
        /**
         * Template identifier returned by list_templates.
         * @minLength 1
         */
        templateId: string;
      };
      output: {
        /** Completed template including structure, components and metadata. */
        template?: Record<string, unknown>;
        /** AI creation status: ONGOING, SUCCESS or FAILED. */
        status?: string;
        /** Template identifier for a creation status response. */
        templateId?: string;
        /** Created HTML, or an empty string while unavailable. */
        templateHtml?: string;
        /** Temporary PDF preview URL on successful AI creation. */
        pdfPreviewUrl?: string;
        /** Creation timing or error details. */
        metadata?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get the nested variable example for a completed pdf noodle template before supplying generation data. */
    "pdfnoodle.get_template_variables": {
      input: {
        /**
         * Template identifier returned by list_templates.
         * @minLength 1
         */
        templateId: string;
      };
      output: {
        /** Original variable object returned by pdf noodle, preserving all template-defined keys. */
        variables: Record<string, unknown>;
      };
    };
    /** List all pdf noodle templates available to the connected company, sorted by display name. */
    "pdfnoodle.list_templates": {
      input: Record<string, never>;
      output: {
        /** Templates sorted by display name. */
        templates: Array<{
          /** Template identifier used in generation requests. */
          id: string;
          /** Human-readable template name. */
          displayName: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Queue PDF or PNG generation from a pdf noodle template. A webhook is required by the official API; the result can also be queried with get_pdf_status. Custom S3 destinations may replace an existing file. */
    "pdfnoodle.submit_pdf": {
      input: {
        /**
         * Template identifier returned by list_templates.
         * @minLength 1
         */
        templateId: string;
        /** Template variables, including nested objects and arrays. */
        data: Record<string, unknown>;
        /** Return a PNG instead of a PDF; defaults to false. */
        convertToImage?: boolean;
        /** Embedded PDF metadata. */
        metadata?: {
          /** Document title; defaults to the template name. */
          title?: string;
          /** Document author; defaults to pdfnoodle. */
          author?: string;
          /** Document subject. */
          subject?: string;
          /** Document keywords. */
          keywords?: Array<string>;
          /** Original content creation software; defaults to pdfnoodle. */
          creator?: string;
        };
        /** ID of a configured S3 connection; requires the high plan. */
        s3_bucket?: string;
        /** Destination path and filename without extension in the configured S3 connection. */
        s3_key?: string;
        /** Signed download URL lifetime in seconds; defaults to 3600. */
        signedUrlExpiresIn?: number;
        /** Customer UUID for an embedded white-label customized template. */
        externalId?: string;
        /** Hide the header and footer on the first page; defaults to false. */
        hasCover?: boolean;
        /** Include debugging properties in the response; defaults to false. */
        debug?: boolean;
        /**
         * Webhook URL to receive completion notifications from pdf noodle.
         * @format uri
         */
        webhook: string;
      };
      output: {
        /** Queued generation request identifier. */
        requestId: string;
        [key: string]: unknown;
      };
    };
  }
}
