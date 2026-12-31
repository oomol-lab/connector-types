import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Download one Nextcloud file into the temporary file storage for the caller to retrieve. */
    "nextcloud.download_file": {
      input: {
        /**
         * A decoded path relative to the authenticated Nextcloud user's files root. Pass literal filenames, not URL-encoded paths.
         * @minLength 1
         * @pattern \S
         */
        path: string;
      };
      output: {
        /** A file stored in the temporary file storage. */
        file: {
          /** The downloaded filename. */
          name: string;
          /** The downloaded MIME type. */
          mimeType: string;
          /**
           * The downloaded file size in bytes.
           * @minimum 0
           */
          sizeBytes: number;
          /**
           * A temporary URL for retrieving the downloaded file.
           * @format uri
           */
          transitUrl: string;
        };
      };
    };
    /** Get the authenticated Nextcloud user's account details. */
    "nextcloud.get_current_user": {
      input: Record<string, never>;
      output: {
        /** The authenticated Nextcloud user. */
        user: {
          /** The Nextcloud user ID. */
          id: string;
          /** The user's display name. */
          displayName: string;
          /** The user's email address, when available. */
          email?: string | null;
          /** Whether the user account is enabled, when reported. */
          enabled?: boolean | null;
          /** The user's storage location, when reported. */
          storageLocation?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Get metadata for one Nextcloud file or directory without downloading its contents. */
    "nextcloud.get_file_info": {
      input: {
        /**
         * A decoded path relative to the authenticated Nextcloud user's files root. Pass literal filenames, not URL-encoded paths.
         * @minLength 1
         * @pattern \S
         */
        path: string;
      };
      output: {
        /** A Nextcloud file or directory entry. */
        entry: {
          /** The decoded path relative to the authenticated user's files root. */
          path: string;
          /** The entry display name. */
          name: string;
          /** The entry type. */
          type: "file" | "directory" | "unknown";
          /** The WebDAV resource URL path returned by Nextcloud. */
          href: string;
          /** The MIME type reported by Nextcloud, when available. */
          contentType?: string | null;
          /** The content length in bytes, when available. */
          sizeBytes?: number | null;
          /** Server file ID used in Nextcloud file links. */
          fileId?: string | null;
          /** The server upload time in ISO 8601 format, when available. */
          uploadedAt?: string | null;
          /** The file creation time in ISO 8601 format, when supplied by Nextcloud. */
          createdAt?: string | null;
          /** The server's last-modified timestamp, when available. */
          lastModified?: string | null;
          /** The entity tag, when available. */
          etag?: string | null;
          /** The Nextcloud permissions string, when available. */
          permissions?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** List files and subdirectories in path order. Follow nextCursor until null to read the whole directory. Entries added before the cursor are found on the next scan. */
    "nextcloud.list_directory": {
      input: {
        /**
         * A decoded path relative to the authenticated Nextcloud user's files root. Pass literal filenames, not URL-encoded paths.
         * @minLength 1
         * @pattern \S
         */
        path?: string;
        /**
         * The maximum number of entries to return.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * The nextCursor from the previous page of this directory; omit for the first page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
      };
      output: {
        /** The requested directory path. */
        path: string;
        /** The files and subdirectories in the requested directory. */
        entries: Array<{
          /** The decoded path relative to the authenticated user's files root. */
          path: string;
          /** The entry display name. */
          name: string;
          /** The entry type. */
          type: "file" | "directory" | "unknown";
          /** The WebDAV resource URL path returned by Nextcloud. */
          href: string;
          /** The MIME type reported by Nextcloud, when available. */
          contentType?: string | null;
          /** The content length in bytes, when available. */
          sizeBytes?: number | null;
          /** Server file ID used in Nextcloud file links. */
          fileId?: string | null;
          /** The server upload time in ISO 8601 format, when available. */
          uploadedAt?: string | null;
          /** The file creation time in ISO 8601 format, when supplied by Nextcloud. */
          createdAt?: string | null;
          /** The server's last-modified timestamp, when available. */
          lastModified?: string | null;
          /** The entity tag, when available. */
          etag?: string | null;
          /** The Nextcloud permissions string, when available. */
          permissions?: string | null;
          [key: string]: unknown;
        }>;
        /** Pass as cursor for the next page of this directory, or null when complete. */
        nextCursor: string | null;
      };
    };
    /** Search the authenticated Nextcloud user's files by display name using WebDAV basicsearch. */
    "nextcloud.search_files": {
      input: {
        /**
         * Text to match in file and directory display names.
         * @minLength 1
         * @pattern \S
         */
        query: string;
        /**
         * A decoded path relative to the authenticated Nextcloud user's files root. Pass literal filenames, not URL-encoded paths.
         * @minLength 1
         * @pattern \S
         */
        path?: string;
        /**
         * The maximum number of entries to return.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
      };
      output: {
        /** The search query. */
        query: string;
        /** The search scope path. */
        path: string;
        /** The matching files and directories. */
        entries: Array<{
          /** The decoded path relative to the authenticated user's files root. */
          path: string;
          /** The entry display name. */
          name: string;
          /** The entry type. */
          type: "file" | "directory" | "unknown";
          /** The WebDAV resource URL path returned by Nextcloud. */
          href: string;
          /** The MIME type reported by Nextcloud, when available. */
          contentType?: string | null;
          /** The content length in bytes, when available. */
          sizeBytes?: number | null;
          /** Server file ID used in Nextcloud file links. */
          fileId?: string | null;
          /** The server upload time in ISO 8601 format, when available. */
          uploadedAt?: string | null;
          /** The file creation time in ISO 8601 format, when supplied by Nextcloud. */
          createdAt?: string | null;
          /** The server's last-modified timestamp, when available. */
          lastModified?: string | null;
          /** The entity tag, when available. */
          etag?: string | null;
          /** The Nextcloud permissions string, when available. */
          permissions?: string | null;
          [key: string]: unknown;
        }>;
      };
    };
  }
}
