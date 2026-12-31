import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add rows to the end of an Excel table in a document library workbook. Existing rows are kept. Read the table's header with get_worksheet_used_range first to learn the column order. Send all rows in one call. After a timeout, read the table before repeating the call, because the rows may have been added. A read can miss new rows for a few seconds. Fails when someone else has locked the workbook; do not repeat the call until they have released it. For cells that are not in a table, use update_range on the first empty row. */
    "sharepoint.add_table_rows": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
        /**
         * Table ID or name returned by list_workbook_tables.
         * @minLength 1
         */
        table: string;
        /**
         * Rows to add, each with one value for every table column in table order. null sets nothing in that cell. Send numbers as numbers and dates as YYYY-MM-DD. Excel may read text that starts with =, + or - as a formula; put an apostrophe in front to keep it as text.
         * @minItems 1
         */
        rows: Array<Array<string | number | boolean | null>>;
      };
      output: {
        /** Row index in the table, when Microsoft Graph returns it. */
        index?: number | null;
        /** Cell values of the added rows. */
        values?: Array<Array<unknown>>;
        [key: string]: unknown;
      };
    };
    /** Create a folder in a document library. */
    "sharepoint.create_folder": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * Folder name.
         * @minLength 1
         */
        name: string;
        /**
         * Parent folder ID. Omit it and parentPath to use the library root.
         * @minLength 1
         */
        parentItemId?: string;
        /**
         * Path of the parent folder from the library root, such as /Plans/2026.
         * @minLength 1
         */
        parentPath?: string;
        /**
         * What to do when a folder with the same name exists: stop with an error, or save under a new name.
         * @default "fail"
         */
        conflictBehavior?: "fail" | "rename";
      };
      output: {
        /**
         * File or folder ID.
         * @minLength 1
         */
        id?: string;
        /** File or folder name. */
        name?: string;
        /** Size in bytes. */
        size?: number;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when replacing a file. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Who changed the item last. */
        lastModifiedBy?: Record<string, unknown>;
        /** Location of the item, including its driveId and path. */
        parentReference?: Record<string, unknown>;
        /** Present when the item is a file. */
        file?: Record<string, unknown>;
        /** Present when the item is a folder. */
        folder?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create a list in a SharePoint site. */
    "sharepoint.create_list": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List title.
         * @minLength 1
         */
        displayName: string;
        /**
         * List description.
         * @minLength 1
         */
        description?: string;
        /**
         * SharePoint list template, such as genericList, documentLibrary, survey, announcements or contacts. Defaults to genericList, which already has a Title column.
         * @minLength 1
         */
        template?: string;
        /**
         * Columns to add to those of the template.
         * @minItems 1
         */
        columns?: Array<{
          /**
           * Internal column name used in fields and filters. Put spaces and other characters in displayName.
           * @pattern ^[A-Za-z_][A-Za-z0-9_]*$
           */
          name: string;
          /**
           * Column title shown in SharePoint. Defaults to name.
           * @minLength 1
           */
          displayName?: string;
          /** Type of the column values. */
          type: "text" | "number" | "choice" | "dateTime" | "boolean" | "personOrGroup";
          /**
           * Allowed values. Required for a choice column and refused for other types.
           * @minItems 1
           */
          choices?: Array<string>;
          /** Whether every item needs a value. */
          required?: boolean;
        }>;
      };
      output: {
        /**
         * List ID.
         * @minLength 1
         */
        id?: string;
        /** List name. */
        name?: string;
        /** List title. */
        displayName?: string;
        /** List description. */
        description?: string;
        /** URL that opens the list. */
        webUrl?: string;
        /** List settings such as its template. */
        list?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Add an item to a SharePoint list. */
    "sharepoint.create_list_item": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List ID or list title returned by list_lists.
         * @minLength 1
         */
        listId: string;
        /** Column values by internal column name, such as Title. */
        fields: Record<string, unknown>;
      };
      output: {
        /**
         * List item ID.
         * @minLength 1
         */
        id?: string;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when updating. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Column values by internal column name. */
        fields?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create or reuse a sharing link for a file or folder. For scope=users, grant access to recipients separately. */
    "sharepoint.create_sharing_link": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
        /** Whether people with the link can only read or also edit. */
        type: "view" | "edit";
        /** Use organization for signed-in members, users for specific people, or anonymous only when the user requests a public link. This action does not add recipients when scope=users. */
        scope: "organization" | "users" | "anonymous";
        /**
         * When the link stops working.
         * @format date-time
         */
        expirationDateTime?: string;
      };
      output: {
        /**
         * Permission ID.
         * @minLength 1
         */
        id?: string;
        /** Roles the link grants, such as read or write. */
        roles?: Array<string>;
        /** Sharing link. */
        link?: {
          /** Link type. */
          type?: string;
          /** Who can use the link. */
          scope?: string;
          /** The sharing link. */
          webUrl?: string;
          [key: string]: unknown;
        };
        /** When the link stops working, when it expires. */
        expirationDateTime?: string;
        [key: string]: unknown;
      };
    };
    /** Download a document library file into temporary storage, optionally converted to PDF. The result must not exceed 2 GiB. */
    "sharepoint.download_file": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId?: string;
        /**
         * Path of the file from the library root, such as /Plans/2026.
         * @minLength 1
         */
        itemPath?: string;
        /** Convert an Office or similar document to PDF. */
        format?: "pdf";
      };
      output: {
        /**
         * SharePoint file ID.
         * @minLength 1
         */
        fileId: string;
        /**
         * File name.
         * @minLength 1
         */
        name: string;
        /**
         * File MIME type.
         * @minLength 1
         */
        mimeType: string;
        /**
         * File size in bytes.
         * @minimum 0
         */
        sizeBytes: number;
        /**
         * URL for downloading the file.
         * @format uri
         */
        downloadUrl: string;
      };
    };
    /** Get the signed-in Microsoft account. */
    "sharepoint.get_current_user": {
      input: Record<string, never>;
      output: {
        /**
         * User ID.
         * @minLength 1
         */
        id: string;
        /** Display name. */
        displayName: string | null;
        /** Email address, or null when the account has none. */
        mail: string | null;
        /** Sign-in name. */
        userPrincipalName: string | null;
      };
    };
    /** Get a file or folder by library and ID, by library and path, or by a sharepoint.com link to it. */
    "sharepoint.get_item": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId?: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId?: string;
        /**
         * Path of the file or folder from the library root, such as /Plans/2026.
         * @minLength 1
         */
        itemPath?: string;
        /**
         * sharepoint.com link to the file or folder, used instead of the other inputs. Microsoft Graph requires the write permission to resolve links.
         * @minLength 1
         */
        sharingUrl?: string;
      };
      output: {
        /**
         * File or folder ID.
         * @minLength 1
         */
        id?: string;
        /** File or folder name. */
        name?: string;
        /** Size in bytes. */
        size?: number;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when replacing a file. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Who changed the item last. */
        lastModifiedBy?: Record<string, unknown>;
        /** Location of the item, including its driveId and path. */
        parentReference?: Record<string, unknown>;
        /** Present when the item is a file. */
        file?: Record<string, unknown>;
        /** Present when the item is a folder. */
        folder?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get one SharePoint list item with its column values. */
    "sharepoint.get_list_item": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List ID or list title returned by list_lists.
         * @minLength 1
         */
        listId: string;
        /**
         * List item ID returned by list_list_items.
         * @minLength 1
         */
        itemId: string;
        /**
         * Internal names of the columns to return. Omit it to return every column.
         * @minItems 1
         */
        fields?: Array<string>;
      };
      output: {
        /**
         * List item ID.
         * @minLength 1
         */
        id?: string;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when updating. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Column values by internal column name. */
        fields?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get one SharePoint site by its ID or by a URL copied from the browser. */
    "sharepoint.get_site": {
      input: Record<string, unknown>;
      output: {
        /**
         * Site ID.
         * @minLength 1
         */
        id?: string;
        /** Site name used in its URL. */
        name?: string;
        /** Site title. */
        displayName?: string;
        /** Site description. */
        description?: string;
        /** URL that opens the site. */
        webUrl?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        [key: string]: unknown;
      };
    };
    /** Read the used cell range of an Excel worksheet in a document library workbook. */
    "sharepoint.get_worksheet_used_range": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
        /**
         * Worksheet ID or name returned by list_workbook_worksheets.
         * @minLength 1
         */
        worksheet: string;
        /** Ignore cells that only have formatting. Defaults to true. */
        valuesOnly?: boolean;
      };
      output: {
        /** Address of the range. */
        address?: string;
        /** Number of rows. */
        rowCount?: number;
        /** Number of columns. */
        columnCount?: number;
        /** Cell values by row. */
        values?: Array<Array<unknown>>;
        /** Cell formulas by row. */
        formulas?: Array<Array<unknown>>;
        [key: string]: unknown;
      };
    };
    /** List the document libraries of a SharePoint site. */
    "sharepoint.list_document_libraries": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * Maximum number of entries to return per page.
         * @minimum 1
         * @maximum 200
         */
        top?: number;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Document libraries. */
        libraries: Array<{
          /**
           * Document library ID, used as driveId.
           * @minLength 1
           */
          id?: string;
          /** Library name. */
          name?: string;
          /** Drive type; documentLibrary for a SharePoint library. */
          driveType?: string;
          /** URL that opens the library. */
          webUrl?: string;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the files and folders in a document library folder. */
    "sharepoint.list_folder_children": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * Folder ID. Omit it and folderPath to list the library root.
         * @minLength 1
         */
        folderItemId?: string;
        /**
         * Path of the folder from the library root, such as /Plans/2026.
         * @minLength 1
         */
        folderPath?: string;
        /**
         * Maximum number of entries to return per page.
         * @minimum 1
         * @maximum 200
         */
        top?: number;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Files and folders. */
        items: Array<{
          /**
           * File or folder ID.
           * @minLength 1
           */
          id?: string;
          /** File or folder name. */
          name?: string;
          /** Size in bytes. */
          size?: number;
          /** URL that opens the item. */
          webUrl?: string;
          /** Version tag that can be passed as ifMatch when replacing a file. */
          eTag?: string;
          /** Last modification time. */
          lastModifiedDateTime?: string;
          /** Who changed the item last. */
          lastModifiedBy?: Record<string, unknown>;
          /** Location of the item, including its driveId and path. */
          parentReference?: Record<string, unknown>;
          /** Present when the item is a file. */
          file?: Record<string, unknown>;
          /** Present when the item is a folder. */
          folder?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the SharePoint sites the user follows. Microsoft refuses this for an account whose OneDrive has never been opened. */
    "sharepoint.list_followed_sites": {
      input: {
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Followed sites. */
        sites: Array<{
          /**
           * Site ID.
           * @minLength 1
           */
          id?: string;
          /** Site name used in its URL. */
          name?: string;
          /** Site title. */
          displayName?: string;
          /** Site description. */
          description?: string;
          /** URL that opens the site. */
          webUrl?: string;
          /** Last modification time. */
          lastModifiedDateTime?: string;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the columns of a SharePoint list with their internal names and types. */
    "sharepoint.list_list_columns": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List ID or list title returned by list_lists.
         * @minLength 1
         */
        listId: string;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Columns. */
        columns: Array<{
          /** Column ID. */
          id?: string;
          /**
           * Internal column name, used in fields and filters.
           * @minLength 1
           */
          name?: string;
          /** Column title shown in SharePoint. */
          displayName?: string;
          /** Whether the column cannot be written. */
          readOnly?: boolean;
          /** Whether a value is required. */
          required?: boolean;
          /** Whether the column can be filtered reliably. */
          indexed?: boolean;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List or filter the items of a SharePoint list with their column values. */
    "sharepoint.list_list_items": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List ID or list title returned by list_lists.
         * @minLength 1
         */
        listId: string;
        /**
         * Internal names of the columns to return. Omit it to return every column.
         * @minItems 1
         */
        fields?: Array<string>;
        /**
         * OData filter on column values, such as fields/Status eq 'Open'. Supports eq, ne, lt, gt, le, ge and startswith.
         * @minLength 1
         */
        filter?: string;
        /** Allow filtering by a column that is not indexed. SharePoint may refuse this on large lists. */
        allowUnindexedFilter?: boolean;
        /**
         * Maximum number of entries to return per page.
         * @minimum 1
         * @maximum 200
         */
        top?: number;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** List items. */
        items: Array<{
          /**
           * List item ID.
           * @minLength 1
           */
          id?: string;
          /** URL that opens the item. */
          webUrl?: string;
          /** Version tag that can be passed as ifMatch when updating. */
          eTag?: string;
          /** Last modification time. */
          lastModifiedDateTime?: string;
          /** Column values by internal column name. */
          fields?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** List the lists of a SharePoint site. */
    "sharepoint.list_lists": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * Maximum number of entries to return per page.
         * @minimum 1
         * @maximum 200
         */
        top?: number;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Lists. */
        lists: Array<{
          /**
           * List ID.
           * @minLength 1
           */
          id?: string;
          /** List name. */
          name?: string;
          /** List title. */
          displayName?: string;
          /** List description. */
          description?: string;
          /** URL that opens the list. */
          webUrl?: string;
          /** List settings such as its template. */
          list?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** Read the rows of an Excel table in a document library workbook. */
    "sharepoint.list_table_rows": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
        /**
         * Table ID or name returned by list_workbook_tables.
         * @minLength 1
         */
        table: string;
        /**
         * Number of rows to read.
         * @minimum 1
         * @maximum 1000
         * @default 100
         */
        top?: number;
        /**
         * Number of rows to skip.
         * @minimum 0
         */
        skip?: number;
      };
      output: {
        /** Rows, without the header. */
        rows: Array<{
          /** Row index in the table. */
          index?: number;
          /** Cell values of the row. */
          values?: Array<Array<unknown>>;
          [key: string]: unknown;
        }>;
        /** skip value for the next call, or null when there are no more rows. */
        nextSkip: number | null;
      };
    };
    /** List the tables of an Excel workbook in a document library. */
    "sharepoint.list_workbook_tables": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
      };
      output: {
        /** Tables. */
        tables: Array<{
          /**
           * Table ID.
           * @minLength 1
           */
          id?: string;
          /** Table name. */
          name?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the worksheets of an Excel workbook in a document library. */
    "sharepoint.list_workbook_worksheets": {
      input: {
        /**
         * Document library ID returned as a drive ID by list_document_libraries.
         * @minLength 1
         */
        driveId: string;
        /**
         * File or folder ID in the document library.
         * @minLength 1
         */
        itemId: string;
      };
      output: {
        /** Worksheets in workbook order. */
        worksheets: Array<{
          /**
           * Worksheet ID.
           * @minLength 1
           */
          id?: string;
          /** Worksheet name. */
          name?: string;
          /** Visible, Hidden or VeryHidden. */
          visibility?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Overwrite an existing document library file with new content. The file keeps its ID and name. The earlier content can only be restored when the library keeps version history. Fails when the file does not exist. */
    "sharepoint.replace_file": {
      input: Record<string, unknown>;
      output: {
        /**
         * File or folder ID.
         * @minLength 1
         */
        id?: string;
        /** File or folder name. */
        name?: string;
        /** Size in bytes. */
        size?: number;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when replacing a file. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Who changed the item last. */
        lastModifiedBy?: Record<string, unknown>;
        /** Location of the item, including its driveId and path. */
        parentReference?: Record<string, unknown>;
        /** Present when the item is a file. */
        file?: Record<string, unknown>;
        /** Present when the item is a folder. */
        folder?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Search files and folders by name and content, in one document library or across all SharePoint and OneDrive content the user can open. */
    "sharepoint.search_files": {
      input: {
        /**
         * Search text. Without driveId it may use Keyword Query Language, such as filetype:docx budget.
         * @minLength 1
         */
        query: string;
        /**
         * Document library to search. Omit it to search everything.
         * @minLength 1
         */
        driveId?: string;
        /**
         * Maximum number of entries to return per page.
         * @minimum 1
         * @maximum 200
         */
        top?: number;
        /**
         * nextOffset of the previous call. Only used without driveId.
         * @minimum 0
         */
        offset?: number;
        /**
         * nextLink of the previous call. Only used with driveId.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Matching items. A search without driveId adds a summary with the matching text. */
        items: Array<{
          /**
           * File or folder ID.
           * @minLength 1
           */
          id?: string;
          /** File or folder name. */
          name?: string;
          /** Size in bytes. */
          size?: number;
          /** URL that opens the item. */
          webUrl?: string;
          /** Version tag that can be passed as ifMatch when replacing a file. */
          eTag?: string;
          /** Last modification time. */
          lastModifiedDateTime?: string;
          /** Who changed the item last. */
          lastModifiedBy?: Record<string, unknown>;
          /** Location of the item, including its driveId and path. */
          parentReference?: Record<string, unknown>;
          /** Present when the item is a file. */
          file?: Record<string, unknown>;
          /** Present when the item is a folder. */
          folder?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Next page of a search in one library, or null. */
        nextLink: string | null;
        /** Next page of a search across everything, or null. */
        nextOffset: number | null;
      };
    };
    /** Find SharePoint sites by keyword. */
    "sharepoint.search_sites": {
      input: {
        /**
         * Keywords in the site's title, URL or content.
         * @minLength 1
         */
        query: string;
        /**
         * nextLink returned by the previous call. Repeat the other inputs unchanged.
         * @format uri
         */
        nextLink?: string;
      };
      output: {
        /** Matching sites the user can open. */
        sites: Array<{
          /**
           * Site ID.
           * @minLength 1
           */
          id?: string;
          /** Site name used in its URL. */
          name?: string;
          /** Site title. */
          displayName?: string;
          /** Site description. */
          description?: string;
          /** URL that opens the site. */
          webUrl?: string;
          /** Last modification time. */
          lastModifiedDateTime?: string;
          [key: string]: unknown;
        }>;
        /** Link for the next page, or null on the last page. */
        nextLink: string | null;
      };
    };
    /** Change column values of a SharePoint list item. Other columns are kept. */
    "sharepoint.update_list_item": {
      input: {
        /**
         * Site ID returned by search_sites or get_site, such as contoso.sharepoint.com,<guid>,<guid>. Use root for the organization's root site.
         * @minLength 1
         */
        siteId: string;
        /**
         * List ID or list title returned by list_lists.
         * @minLength 1
         */
        listId: string;
        /**
         * List item ID returned by list_list_items.
         * @minLength 1
         */
        itemId: string;
        /** Column values to change, by internal column name. */
        fields: Record<string, unknown>;
        /**
         * eTag of the item as last read. The update fails if the item changed since.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /**
         * List item ID returned by list_list_items.
         * @minLength 1
         */
        itemId: string;
        /** Column values after the update. */
        fields: Record<string, unknown>;
      };
    };
    /** Overwrite cells of an Excel worksheet in a document library workbook with values or formulas. Read the cells with get_worksheet_used_range first: the change is saved at once and there is no check for edits made since. Cells outside the range keep their content, but formulas that depend on the changed cells recalculate. The answer holds the new cells; a separate read can show the old ones for a few seconds. Fails when someone else has locked the workbook; do not repeat the call until they have released it. */
    "sharepoint.update_range": {
      input: Record<string, unknown>;
      output: {
        /** Address of the range. */
        address?: string;
        /** Number of rows. */
        rowCount?: number;
        /** Number of columns. */
        columnCount?: number;
        /** Cell values by row. */
        values?: Array<Array<unknown>>;
        /** Cell formulas by row. */
        formulas?: Array<Array<unknown>>;
        [key: string]: unknown;
      };
    };
    /** Upload a new file to a document library. It never replaces a file. */
    "sharepoint.upload_file": {
      input: Record<string, unknown>;
      output: {
        /**
         * File or folder ID.
         * @minLength 1
         */
        id?: string;
        /** File or folder name. */
        name?: string;
        /** Size in bytes. */
        size?: number;
        /** URL that opens the item. */
        webUrl?: string;
        /** Version tag that can be passed as ifMatch when replacing a file. */
        eTag?: string;
        /** Last modification time. */
        lastModifiedDateTime?: string;
        /** Who changed the item last. */
        lastModifiedBy?: Record<string, unknown>;
        /** Location of the item, including its driveId and path. */
        parentReference?: Record<string, unknown>;
        /** Present when the item is a file. */
        file?: Record<string, unknown>;
        /** Present when the item is a folder. */
        folder?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
