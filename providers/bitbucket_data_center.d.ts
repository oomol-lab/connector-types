import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add findings to a Code Insights report, shown on changed lines in pull requests. Publish the report first. Bitbucket does not remove duplicates. */
    "bitbucket_data_center.add_insight_annotations": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Commit ID. Branch and tag names are not accepted.
         * @minLength 1
         * @pattern \S
         */
        commitId: string;
        /**
         * Key of a report the connected account published.
         * @minLength 1
         * @pattern \S
         */
        reportKey: string;
        /**
         * Findings to add. A report holds 1000 by default.
         * @minItems 1
         */
        annotations: Array<{
          /**
           * What was found.
           * @minLength 1
           * @maxLength 2000
           * @pattern \S
           */
          message: string;
          /** Severity. */
          severity: "LOW" | "MEDIUM" | "HIGH";
          /**
           * File path. Leave out for a finding about the whole change.
           * @minLength 1
           */
          path?: string;
          /**
           * Line number. Leave out to show the finding at the top of the file.
           * @minimum 0
           */
          line?: number;
          /** Kind of finding. */
          type?: "VULNERABILITY" | "CODE_SMELL" | "BUG";
          /**
           * Link to more detail.
           * @format uri
           */
          link?: string;
          /**
           * Your own ID for the finding.
           * @minLength 1
           * @maxLength 450
           */
          externalId?: string;
        }>;
      };
      output: {
        /** Always true when Bitbucket accepted the request. */
        ok: boolean;
      };
    };
    /** Check whether an open pull request can be merged, and which conflicts or merge checks block it. */
    "bitbucket_data_center.check_pull_request_merge": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
      };
      output: {
        /** Whether the pull request has conflicts. */
        conflicted?: boolean;
        /** CLEAN, CONFLICTED, or UNKNOWN. */
        outcome?: string;
        /** Merge checks that block the merge. */
        vetoes?: Array<{
          /** Short reason. */
          summaryMessage?: string;
          /** Full reason. */
          detailedMessage?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Compare two refs: list the commits or the changed files that are in one but not the other. Useful for release notes. */
    "bitbucket_data_center.compare_refs": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Branch, tag, or commit with the newer changes, such as a release branch.
         * @minLength 1
         * @pattern \S
         */
        from: string;
        /**
         * Branch, tag, or commit to compare against, such as the previous release tag.
         * @minLength 1
         * @pattern \S
         */
        to: string;
        /** What to list. */
        result: "commits" | "changes";
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Commits in from but not in to. Present when result is commits. */
        commits?: Array<{
          /** Full commit ID. */
          id?: string;
          /** Abbreviated commit ID. */
          displayId?: string;
          /** Commit message. */
          message?: string;
          /** A commit author or committer. */
          author?: {
            /** Name. */
            name?: string;
            /** Email address. */
            emailAddress?: string;
            [key: string]: unknown;
          };
          /** When the commit was authored. Unix time in milliseconds. */
          authorTimestamp?: number;
          /** A commit author or committer. */
          committer?: {
            /** Name. */
            name?: string;
            /** Email address. */
            emailAddress?: string;
            [key: string]: unknown;
          };
          /** When the commit was committed. Unix time in milliseconds. */
          committerTimestamp?: number;
          /** Parent commits. */
          parents?: Array<{
            /** Full commit ID. */
            id?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Files changed in from but not in to. Present when result is changes. */
        changes?: Array<{
          /** Change type: ADD, COPY, DELETE, MODIFY, MOVE, or UNKNOWN. */
          type?: string;
          /** Node type: FILE, DIRECTORY, or SUBMODULE. */
          nodeType?: string;
          /** File path after the change. */
          path?: Record<string, unknown>;
          /** File path before a copy or move. */
          srcPath?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** Create a branch. */
    "bitbucket_data_center.create_branch": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Name of the new branch, such as feature/login.
         * @minLength 1
         * @pattern \S
         */
        name: string;
        /**
         * Branch, tag, or commit ID to start from.
         * @minLength 1
         * @pattern \S
         */
        startPoint: string;
      };
      output: {
        /** Full ref name, such as refs/heads/main. */
        id?: string;
        /** Short branch name. */
        displayId?: string;
        /** Commit ID at the branch tip. */
        latestCommit?: string;
        /** Whether this is the default branch. */
        default?: boolean;
        [key: string]: unknown;
      };
    };
    /** Open a pull request into a repository from one of its branches or from a fork. */
    "bitbucket_data_center.create_pull_request": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Title.
         * @minLength 1
         * @pattern \S
         */
        title: string;
        /** Description. */
        description?: string;
        /**
         * Branch to merge from. For a tag, use its full name, such as refs/tags/v1.
         * @minLength 1
         * @pattern \S
         */
        sourceBranch: string;
        /**
         * Branch to merge into.
         * @minLength 1
         * @pattern \S
         */
        targetBranch: string;
        /**
         * Project key of the fork that holds sourceBranch.
         * @minLength 1
         * @pattern \S
         */
        sourceProjectKey?: string;
        /**
         * Repository slug of the fork that holds sourceBranch.
         * @minLength 1
         * @pattern \S
         */
        sourceRepositorySlug?: string;
        /** Usernames of the reviewers. */
        reviewers?: Array<string>;
        /** Open the pull request as a draft, on Bitbucket versions that support drafts. */
        draft?: boolean;
      };
      output: {
        /** Pull request ID within the repository. */
        id?: number;
        /** Current version, required to update, merge, or decline the pull request. */
        version?: number;
        /** Title. */
        title?: string;
        /** Description. */
        description?: string;
        /** State: OPEN, MERGED, or DECLINED. */
        state?: string;
        /** Whether the pull request is a draft. */
        draft?: boolean;
        /** When the pull request was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the pull request was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** When the pull request was closed. Unix time in milliseconds. */
        closedDate?: number;
        /** One side of a pull request. */
        fromRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** One side of a pull request. */
        toRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** A pull request participant. */
        author?: {
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        };
        /** Reviewers. */
        reviewers?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        /** Other participants. */
        participants?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Comment on a pull request, a file, or a line, or reply to a comment. Set severity to BLOCKER to create a task. */
    "bitbucket_data_center.create_pull_request_comment": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /**
         * Comment text. Markdown is supported.
         * @minLength 1
         * @pattern \S
         */
        text: string;
        /** NORMAL for a comment, BLOCKER for a task. */
        severity?: "NORMAL" | "BLOCKER";
        /**
         * ID of the comment to reply to. Leave out path and line for a reply.
         * @exclusiveMinimum 0
         */
        parentCommentId?: number;
        /**
         * File to comment on.
         * @minLength 1
         */
        path?: string;
        /**
         * Previous path of the file, required if it was copied or moved.
         * @minLength 1
         */
        srcPath?: string;
        /**
         * Line to comment on, as numbered in the file selected by fileType.
         * @exclusiveMinimum 0
         */
        line?: number;
        /** Whether the line is added, removed, or unchanged in the diff. */
        lineType?: "ADDED" | "REMOVED" | "CONTEXT";
        /** FROM for the old file (removed lines), TO for the new file (added lines). */
        fileType?: "FROM" | "TO";
      };
      output: {
        /** Comment ID. */
        id?: number;
        /** Current version, required to update the comment. */
        version?: number;
        /** Comment text. */
        text?: string;
        /** A Bitbucket user. */
        author?: {
          /** Numeric user ID. */
          id?: number;
          /** Username. Use it to name reviewers. */
          name?: string;
          /** User slug used in URLs. */
          slug?: string;
          /** Display name. */
          displayName?: string;
          /** Email address when visible. */
          emailAddress?: string | null;
          /** Whether the account is active. */
          active?: boolean;
          /** Account type, NORMAL or SERVICE. */
          type?: string;
          [key: string]: unknown;
        };
        /** NORMAL for a comment, BLOCKER for a task. */
        severity?: string;
        /** State, such as OPEN, PENDING, or RESOLVED. */
        state?: string;
        /** When the comment was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the comment was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** Replies. */
        comments?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Decline a pull request, closing it without merging. */
    "bitbucket_data_center.decline_pull_request": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /**
         * Current pull request version from get_pull_request. Bitbucket rejects the call with a 409 if it is out of date.
         * @minimum 0
         */
        version: number;
        /**
         * Comment explaining why.
         * @minLength 1
         * @pattern \S
         */
        comment?: string;
      };
      output: {
        /** Pull request ID within the repository. */
        id?: number;
        /** Current version, required to update, merge, or decline the pull request. */
        version?: number;
        /** Title. */
        title?: string;
        /** Description. */
        description?: string;
        /** State: OPEN, MERGED, or DECLINED. */
        state?: string;
        /** Whether the pull request is a draft. */
        draft?: boolean;
        /** When the pull request was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the pull request was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** When the pull request was closed. Unix time in milliseconds. */
        closedDate?: number;
        /** One side of a pull request. */
        fromRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** One side of a pull request. */
        toRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** A pull request participant. */
        author?: {
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        };
        /** Reviewers. */
        reviewers?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        /** Other participants. */
        participants?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Count a commit's successful, failed, in-progress, cancelled, and unknown builds. */
    "bitbucket_data_center.get_build_summary": {
      input: {
        /**
         * Full commit ID.
         * @minLength 1
         * @pattern \S
         */
        commitId: string;
      };
      output: {
        /** Successful builds. */
        successful?: number;
        /** Failed builds. */
        failed?: number;
        /** Builds in progress. */
        inProgress?: number;
        /** Cancelled builds. */
        cancelled?: number;
        /** Builds in an unknown state. */
        unknown?: number;
        [key: string]: unknown;
      };
    };
    /** Get a commit by its ID. */
    "bitbucket_data_center.get_commit": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Commit ID. Branch and tag names are not accepted.
         * @minLength 1
         * @pattern \S
         */
        commitId: string;
      };
      output: {
        /** Full commit ID. */
        id?: string;
        /** Abbreviated commit ID. */
        displayId?: string;
        /** Commit message. */
        message?: string;
        /** A commit author or committer. */
        author?: {
          /** Name. */
          name?: string;
          /** Email address. */
          emailAddress?: string;
          [key: string]: unknown;
        };
        /** When the commit was authored. Unix time in milliseconds. */
        authorTimestamp?: number;
        /** A commit author or committer. */
        committer?: {
          /** Name. */
          name?: string;
          /** Email address. */
          emailAddress?: string;
          [key: string]: unknown;
        };
        /** When the commit was committed. Unix time in milliseconds. */
        committerTimestamp?: number;
        /** Parent commits. */
        parents?: Array<{
          /** Full commit ID. */
          id?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Read one file from a repository, up to 1 MiB. */
    "bitbucket_data_center.get_file_content": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * File path.
         * @minLength 1
         */
        path: string;
        /**
         * Branch, tag, or commit ID to read. Defaults to the default branch.
         * @minLength 1
         * @pattern \S
         */
        at?: string;
      };
      output: {
        /** File content, encoded as described by encoding. */
        content: string;
        /** utf-8 for text, base64 for a binary file. */
        encoding: "utf-8" | "base64";
        /** File size in bytes. */
        sizeBytes: number;
      };
    };
    /** Get a pull request, including the version and latest commit that updating, approving, and merging need. */
    "bitbucket_data_center.get_pull_request": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
      };
      output: {
        /** Pull request ID within the repository. */
        id?: number;
        /** Current version, required to update, merge, or decline the pull request. */
        version?: number;
        /** Title. */
        title?: string;
        /** Description. */
        description?: string;
        /** State: OPEN, MERGED, or DECLINED. */
        state?: string;
        /** Whether the pull request is a draft. */
        draft?: boolean;
        /** When the pull request was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the pull request was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** When the pull request was closed. Unix time in milliseconds. */
        closedDate?: number;
        /** One side of a pull request. */
        fromRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** One side of a pull request. */
        toRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** A pull request participant. */
        author?: {
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        };
        /** Reviewers. */
        reviewers?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        /** Other participants. */
        participants?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get a pull request's diff as text, up to 1 MiB. For a larger pull request, pass path to read one file at a time. */
    "bitbucket_data_center.get_pull_request_diff": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /**
         * Only return the diff of this file.
         * @minLength 1
         */
        path?: string;
        /**
         * Previous path of the file, required if it was copied, moved, or renamed.
         * @minLength 1
         */
        srcPath?: string;
        /**
         * Unchanged lines to show around each change.
         * @minimum 0
         */
        contextLines?: number;
        /** Ignore whitespace changes. */
        ignoreWhitespace?: boolean;
      };
      output: {
        /** Diff text. */
        diff: string;
      };
    };
    /** Get a repository. */
    "bitbucket_data_center.get_repository": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
      };
      output: {
        /** Numeric repository ID. */
        id?: number;
        /** Repository slug. */
        slug?: string;
        /** Repository name. */
        name?: string;
        /** Repository description. */
        description?: string;
        /** Repository state, such as AVAILABLE. */
        state?: string;
        /** Whether the repository is archived. */
        archived?: boolean;
        /** Whether the repository is public. */
        public?: boolean;
        /** Whether the repository can be forked. */
        forkable?: boolean;
        /** A Bitbucket project. */
        project?: {
          /** Numeric project ID. */
          id?: number;
          /** Project key. */
          key?: string;
          /** Project name. */
          name?: string;
          /** Project description. */
          description?: string;
          /** Whether the project is public. */
          public?: boolean;
          /** Project type, NORMAL or PERSONAL. */
          type?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List or search the branches in a repository. */
    "bitbucket_data_center.list_branches": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Only return branches matching this text.
         * @minLength 1
         */
        filterText?: string;
        /** Sort by name or by last change. */
        orderBy?: "ALPHABETICAL" | "MODIFICATION";
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching branches. */
        branches: Array<{
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short branch name. */
          displayId?: string;
          /** Commit ID at the branch tip. */
          latestCommit?: string;
          /** Whether this is the default branch. */
          default?: boolean;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List commits in a repository, optionally between two refs or for one path. */
    "bitbucket_data_center.list_commits": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Newest commit or ref to include. Defaults to the tip of the default branch.
         * @minLength 1
         */
        until?: string;
        /**
         * Commit or ref to stop at. It is not included.
         * @minLength 1
         */
        since?: string;
        /**
         * Only return commits that change this path.
         * @minLength 1
         */
        path?: string;
        /** Follow the history of path past renames. Only valid when path is a single file. */
        followRenames?: boolean;
        /** How to treat merge commits. */
        merges?: "exclude" | "include" | "only";
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching commits, newest first. */
        commits: Array<{
          /** Full commit ID. */
          id?: string;
          /** Abbreviated commit ID. */
          displayId?: string;
          /** Commit message. */
          message?: string;
          /** A commit author or committer. */
          author?: {
            /** Name. */
            name?: string;
            /** Email address. */
            emailAddress?: string;
            [key: string]: unknown;
          };
          /** When the commit was authored. Unix time in milliseconds. */
          authorTimestamp?: number;
          /** A commit author or committer. */
          committer?: {
            /** Name. */
            name?: string;
            /** Email address. */
            emailAddress?: string;
            [key: string]: unknown;
          };
          /** When the commit was committed. Unix time in milliseconds. */
          committerTimestamp?: number;
          /** Parent commits. */
          parents?: Array<{
            /** Full commit ID. */
            id?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List file paths under a directory, including all its subdirectories. */
    "bitbucket_data_center.list_files": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Directory to list. Defaults to the repository root.
         * @minLength 1
         */
        path?: string;
        /**
         * Branch, tag, or commit ID to read. Defaults to the default branch.
         * @minLength 1
         * @pattern \S
         */
        at?: string;
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** File paths relative to the directory. */
        files: Array<string>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List pull requests across all repositories that the connected account wrote, reviews, or takes part in. */
    "bitbucket_data_center.list_my_pull_requests": {
      input: {
        /** Only return pull requests where the account has this role. */
        role?: "REVIEWER" | "AUTHOR" | "PARTICIPANT";
        /** Only return pull requests in this state. Defaults to any state. */
        state?: "OPEN" | "DECLINED" | "MERGED";
        /**
         * Only return pull requests where the account has one of these review statuses.
         * @minItems 1
         */
        participantStatus?: Array<"UNAPPROVED" | "NEEDS_WORK" | "APPROVED">;
        /**
         * Only return pull requests closed within this many seconds.
         * @exclusiveMinimum 0
         */
        closedSince?: number;
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching pull requests. */
        pullRequests: Array<{
          /** Pull request ID within the repository. */
          id?: number;
          /** Current version, required to update, merge, or decline the pull request. */
          version?: number;
          /** Title. */
          title?: string;
          /** Description. */
          description?: string;
          /** State: OPEN, MERGED, or DECLINED. */
          state?: string;
          /** Whether the pull request is a draft. */
          draft?: boolean;
          /** When the pull request was created. Unix time in milliseconds. */
          createdDate?: number;
          /** When the pull request was last updated. Unix time in milliseconds. */
          updatedDate?: number;
          /** When the pull request was closed. Unix time in milliseconds. */
          closedDate?: number;
          /** One side of a pull request. */
          fromRef?: {
            /** Full ref name, such as refs/heads/main. */
            id?: string;
            /** Short ref name. */
            displayId?: string;
            /** Commit ID at the tip of the ref. */
            latestCommit?: string;
            /** A Bitbucket repository. */
            repository?: {
              /** Numeric repository ID. */
              id?: number;
              /** Repository slug. */
              slug?: string;
              /** Repository name. */
              name?: string;
              /** Repository description. */
              description?: string;
              /** Repository state, such as AVAILABLE. */
              state?: string;
              /** Whether the repository is archived. */
              archived?: boolean;
              /** Whether the repository is public. */
              public?: boolean;
              /** Whether the repository can be forked. */
              forkable?: boolean;
              /** A Bitbucket project. */
              project?: {
                /** Numeric project ID. */
                id?: number;
                /** Project key. */
                key?: string;
                /** Project name. */
                name?: string;
                /** Project description. */
                description?: string;
                /** Whether the project is public. */
                public?: boolean;
                /** Project type, NORMAL or PERSONAL. */
                type?: string;
                [key: string]: unknown;
              };
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** One side of a pull request. */
          toRef?: {
            /** Full ref name, such as refs/heads/main. */
            id?: string;
            /** Short ref name. */
            displayId?: string;
            /** Commit ID at the tip of the ref. */
            latestCommit?: string;
            /** A Bitbucket repository. */
            repository?: {
              /** Numeric repository ID. */
              id?: number;
              /** Repository slug. */
              slug?: string;
              /** Repository name. */
              name?: string;
              /** Repository description. */
              description?: string;
              /** Repository state, such as AVAILABLE. */
              state?: string;
              /** Whether the repository is archived. */
              archived?: boolean;
              /** Whether the repository is public. */
              public?: boolean;
              /** Whether the repository can be forked. */
              forkable?: boolean;
              /** A Bitbucket project. */
              project?: {
                /** Numeric project ID. */
                id?: number;
                /** Project key. */
                key?: string;
                /** Project name. */
                name?: string;
                /** Project description. */
                description?: string;
                /** Whether the project is public. */
                public?: boolean;
                /** Project type, NORMAL or PERSONAL. */
                type?: string;
                [key: string]: unknown;
              };
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** A pull request participant. */
          author?: {
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          };
          /** Reviewers. */
          reviewers?: Array<{
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          }>;
          /** Other participants. */
          participants?: Array<{
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List the Bitbucket projects the connected account can view. */
    "bitbucket_data_center.list_projects": {
      input: {
        /**
         * Only return projects matching this name.
         * @minLength 1
         */
        name?: string;
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching projects. */
        projects: Array<{
          /** Numeric project ID. */
          id?: number;
          /** Project key. */
          key?: string;
          /** Project name. */
          name?: string;
          /** Project description. */
          description?: string;
          /** Whether the project is public. */
          public?: boolean;
          /** Project type, NORMAL or PERSONAL. */
          type?: string;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List everything that happened on a pull request: comments, tasks, reviews, new commits, and merges. */
    "bitbucket_data_center.list_pull_request_activities": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Pull request activities. */
        activities: Array<{
          /** Activity ID. */
          id?: number;
          /** What happened, such as COMMENTED, APPROVED, RESCOPED, or MERGED. */
          action?: string;
          /** When it happened. Unix time in milliseconds. */
          createdDate?: number;
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** A pull request comment or task. */
          comment?: {
            /** Comment ID. */
            id?: number;
            /** Current version, required to update the comment. */
            version?: number;
            /** Comment text. */
            text?: string;
            /** A Bitbucket user. */
            author?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** NORMAL for a comment, BLOCKER for a task. */
            severity?: string;
            /** State, such as OPEN, PENDING, or RESOLVED. */
            state?: string;
            /** When the comment was created. Unix time in milliseconds. */
            createdDate?: number;
            /** When the comment was last updated. Unix time in milliseconds. */
            updatedDate?: number;
            /** Replies. */
            comments?: Array<Record<string, unknown>>;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** List the files changed in a pull request. Bitbucket returns one page only. */
    "bitbucket_data_center.list_pull_request_changes": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /** UNREVIEWED returns only changes since the connected account's last review. */
        changeScope?: "ALL" | "UNREVIEWED";
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Changed files. */
        changes: Array<{
          /** Change type: ADD, COPY, DELETE, MODIFY, MOVE, or UNKNOWN. */
          type?: string;
          /** Node type: FILE, DIRECTORY, or SUBMODULE. */
          nodeType?: string;
          /** File path after the change. */
          path?: Record<string, unknown>;
          /** File path before a copy or move. */
          srcPath?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Whether Bitbucket left out files. Raise limit to see more. */
        truncated: boolean;
      };
    };
    /** List the Jira issues mentioned in a pull request's commits. */
    "bitbucket_data_center.list_pull_request_jira_issues": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
      };
      output: {
        /** Jira issues. */
        issues: Array<{
          /** Issue key. */
          key?: string;
          /** Link to the issue. */
          url?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List pull requests into or out of a repository. */
    "bitbucket_data_center.list_pull_requests": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /** State to return. Bitbucket defaults to OPEN. */
        state?: "OPEN" | "DECLINED" | "MERGED" | "ALL";
        /** INCOMING targets this repository, OUTGOING comes from it. Defaults to INCOMING. */
        direction?: "INCOMING" | "OUTGOING";
        /**
         * Only return pull requests to or from this branch.
         * @minLength 1
         * @pattern \S
         */
        branch?: string;
        /**
         * Only return pull requests with this text in the title or description.
         * @minLength 1
         */
        filterText?: string;
        /** Only return drafts (true) or non-drafts (false). */
        draft?: boolean;
        /** Sort order. Bitbucket defaults to NEWEST. */
        order?: "NEWEST" | "OLDEST";
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching pull requests. */
        pullRequests: Array<{
          /** Pull request ID within the repository. */
          id?: number;
          /** Current version, required to update, merge, or decline the pull request. */
          version?: number;
          /** Title. */
          title?: string;
          /** Description. */
          description?: string;
          /** State: OPEN, MERGED, or DECLINED. */
          state?: string;
          /** Whether the pull request is a draft. */
          draft?: boolean;
          /** When the pull request was created. Unix time in milliseconds. */
          createdDate?: number;
          /** When the pull request was last updated. Unix time in milliseconds. */
          updatedDate?: number;
          /** When the pull request was closed. Unix time in milliseconds. */
          closedDate?: number;
          /** One side of a pull request. */
          fromRef?: {
            /** Full ref name, such as refs/heads/main. */
            id?: string;
            /** Short ref name. */
            displayId?: string;
            /** Commit ID at the tip of the ref. */
            latestCommit?: string;
            /** A Bitbucket repository. */
            repository?: {
              /** Numeric repository ID. */
              id?: number;
              /** Repository slug. */
              slug?: string;
              /** Repository name. */
              name?: string;
              /** Repository description. */
              description?: string;
              /** Repository state, such as AVAILABLE. */
              state?: string;
              /** Whether the repository is archived. */
              archived?: boolean;
              /** Whether the repository is public. */
              public?: boolean;
              /** Whether the repository can be forked. */
              forkable?: boolean;
              /** A Bitbucket project. */
              project?: {
                /** Numeric project ID. */
                id?: number;
                /** Project key. */
                key?: string;
                /** Project name. */
                name?: string;
                /** Project description. */
                description?: string;
                /** Whether the project is public. */
                public?: boolean;
                /** Project type, NORMAL or PERSONAL. */
                type?: string;
                [key: string]: unknown;
              };
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** One side of a pull request. */
          toRef?: {
            /** Full ref name, such as refs/heads/main. */
            id?: string;
            /** Short ref name. */
            displayId?: string;
            /** Commit ID at the tip of the ref. */
            latestCommit?: string;
            /** A Bitbucket repository. */
            repository?: {
              /** Numeric repository ID. */
              id?: number;
              /** Repository slug. */
              slug?: string;
              /** Repository name. */
              name?: string;
              /** Repository description. */
              description?: string;
              /** Repository state, such as AVAILABLE. */
              state?: string;
              /** Whether the repository is archived. */
              archived?: boolean;
              /** Whether the repository is public. */
              public?: boolean;
              /** Whether the repository can be forked. */
              forkable?: boolean;
              /** A Bitbucket project. */
              project?: {
                /** Numeric project ID. */
                id?: number;
                /** Project key. */
                key?: string;
                /** Project name. */
                name?: string;
                /** Project description. */
                description?: string;
                /** Whether the project is public. */
                public?: boolean;
                /** Project type, NORMAL or PERSONAL. */
                type?: string;
                [key: string]: unknown;
              };
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** A pull request participant. */
          author?: {
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          };
          /** Reviewers. */
          reviewers?: Array<{
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          }>;
          /** Other participants. */
          participants?: Array<{
            /** A Bitbucket user. */
            user?: {
              /** Numeric user ID. */
              id?: number;
              /** Username. Use it to name reviewers. */
              name?: string;
              /** User slug used in URLs. */
              slug?: string;
              /** Display name. */
              displayName?: string;
              /** Email address when visible. */
              emailAddress?: string | null;
              /** Whether the account is active. */
              active?: boolean;
              /** Account type, NORMAL or SERVICE. */
              type?: string;
              [key: string]: unknown;
            };
            /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
            role?: string;
            /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
            status?: string;
            /** Whether the participant approved the pull request. */
            approved?: boolean;
            /** Last commit the participant reviewed. */
            lastReviewedCommit?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** Merge a pull request. Atlassian documents that HTTP access tokens cannot merge, so this may need a connection that uses a username and password. */
    "bitbucket_data_center.merge_pull_request": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /**
         * Current pull request version from get_pull_request. Bitbucket rejects the call with a 409 if it is out of date.
         * @minimum 0
         */
        version: number;
        /**
         * Message for the merge commit.
         * @minLength 1
         * @pattern \S
         */
        message?: string;
        /**
         * Merge strategy enabled on the repository, such as squash.
         * @minLength 1
         * @pattern \S
         */
        strategyId?: string;
      };
      output: {
        /** Pull request ID within the repository. */
        id?: number;
        /** Current version, required to update, merge, or decline the pull request. */
        version?: number;
        /** Title. */
        title?: string;
        /** Description. */
        description?: string;
        /** State: OPEN, MERGED, or DECLINED. */
        state?: string;
        /** Whether the pull request is a draft. */
        draft?: boolean;
        /** When the pull request was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the pull request was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** When the pull request was closed. Unix time in milliseconds. */
        closedDate?: number;
        /** One side of a pull request. */
        fromRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** One side of a pull request. */
        toRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** A pull request participant. */
        author?: {
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        };
        /** Reviewers. */
        reviewers?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        /** Other participants. */
        participants?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Publish a Code Insights report on a commit, such as a security scan or coverage result, so it shows on its pull requests. Replaces an earlier report with the same key. */
    "bitbucket_data_center.publish_insight_report": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Commit ID. Branch and tag names are not accepted.
         * @minLength 1
         * @pattern \S
         */
        commitId: string;
        /**
         * Unique report key, ideally in reverse DNS form, such as com.example.scanner.
         * @minLength 1
         * @pattern \S
         */
        reportKey: string;
        /**
         * Report title.
         * @minLength 1
         * @maxLength 450
         * @pattern \S
         */
        title: string;
        /**
         * What the report covers.
         * @minLength 1
         * @maxLength 2000
         */
        details?: string;
        /** Overall result. */
        result?: "PASS" | "FAIL";
        /**
         * Tool or company that created the report.
         * @minLength 1
         * @maxLength 450
         */
        reporter?: string;
        /**
         * Link to the full results.
         * @format uri
         */
        link?: string;
        /**
         * Link to a logo.
         * @format uri
         */
        logoUrl?: string;
        /**
         * Values to show on the report.
         * @maxItems 6
         */
        data?: Array<{
          /**
           * Label.
           * @minLength 1
           */
          title: string;
          /** How to show the value. Bitbucket detects it if left out. */
          type?: "BOOLEAN" | "DATE" | "DURATION" | "LINK" | "NUMBER" | "PERCENTAGE" | "TEXT";
          /** Value. DATE and DURATION use milliseconds, PERCENTAGE uses 0 to 100, and LINK uses an object. */
          value: string | number | boolean | {
            /** Link text. */
            linktext: string;
            /**
             * Link target.
             * @format uri
             */
            href: string;
          };
        }>;
      };
      output: {
        /** Report key. */
        key?: string;
        /** Report title. */
        title?: string;
        /** PASS or FAIL. */
        result?: string;
        /** When the report was created. Unix time in milliseconds. */
        createdDate?: number;
        [key: string]: unknown;
      };
    };
    /** Search repositories across all projects by name, project, permission, visibility, or archive state. */
    "bitbucket_data_center.search_repositories": {
      input: {
        /**
         * Only return repositories matching this name.
         * @minLength 1
         */
        name?: string;
        /**
         * Only return repositories in the project with this key. Needs Bitbucket 8.0+.
         * @minLength 1
         */
        projectKey?: string;
        /**
         * Only return repositories whose project matches this name.
         * @minLength 1
         */
        projectName?: string;
        /** Only return repositories where the connected account has this permission. */
        permission?: "REPO_READ" | "REPO_WRITE" | "REPO_ADMIN";
        /** Only return public or private repositories. */
        visibility?: "public" | "private";
        /** Archive filter. Bitbucket defaults to ACTIVE. Needs Bitbucket 8.0+. */
        archived?: "ACTIVE" | "ARCHIVED" | "ALL";
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching repositories. */
        repositories: Array<{
          /** Numeric repository ID. */
          id?: number;
          /** Repository slug. */
          slug?: string;
          /** Repository name. */
          name?: string;
          /** Repository description. */
          description?: string;
          /** Repository state, such as AVAILABLE. */
          state?: string;
          /** Whether the repository is archived. */
          archived?: boolean;
          /** Whether the repository is public. */
          public?: boolean;
          /** Whether the repository can be forked. */
          forkable?: boolean;
          /** A Bitbucket project. */
          project?: {
            /** Numeric project ID. */
            id?: number;
            /** Project key. */
            key?: string;
            /** Project name. */
            name?: string;
            /** Project description. */
            description?: string;
            /** Whether the project is public. */
            public?: boolean;
            /** Project type, NORMAL or PERSONAL. */
            type?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** Find users by username, name, or email address. Give a repository to return only users who can read it, such as possible reviewers. */
    "bitbucket_data_center.search_users": {
      input: {
        /**
         * Text contained in the username, display name, or email address.
         * @minLength 1
         */
        filter?: string;
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey?: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug?: string;
        /**
         * Where the page starts. Pass pagination.nextPageStart from the previous page unchanged.
         * @minimum 0
         */
        start?: number;
        /**
         * Maximum number of results. Bitbucket defaults to 25 and caps large values.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching users. */
        users: Array<{
          /** Numeric user ID. */
          id?: number;
          /** Username. Use it to name reviewers. */
          name?: string;
          /** User slug used in URLs. */
          slug?: string;
          /** Display name. */
          displayName?: string;
          /** Email address when visible. */
          emailAddress?: string | null;
          /** Whether the account is active. */
          active?: boolean;
          /** Account type, NORMAL or SERVICE. */
          type?: string;
          [key: string]: unknown;
        }>;
        /** Paging state. */
        pagination: {
          /** Whether this is the last page. */
          isLastPage: boolean;
          /** Value to pass as start for the next page, or null on the last page. */
          nextPageStart: number | null;
        };
      };
    };
    /** Report a build result on a commit, so it shows on the commit and its pull requests. */
    "bitbucket_data_center.set_build_status": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Commit ID. Branch and tag names are not accepted.
         * @minLength 1
         * @pattern \S
         */
        commitId: string;
        /**
         * Key that identifies the build. Reusing it replaces the earlier result.
         * @minLength 1
         * @maxLength 255
         * @pattern \S
         */
        key: string;
        /** Build state. */
        state: "SUCCESSFUL" | "FAILED" | "INPROGRESS" | "CANCELLED" | "UNKNOWN";
        /**
         * Link to the build.
         * @maxLength 450
         * @format uri
         */
        url: string;
        /**
         * Display name.
         * @minLength 1
         * @maxLength 255
         */
        name?: string;
        /**
         * Short summary of the result.
         * @minLength 1
         */
        description?: string;
        /**
         * Full name of the ref that was built, such as refs/heads/main.
         * @maxLength 1024
         * @pattern ^refs/
         */
        ref?: string;
        /**
         * Key of the plan or job the build belongs to.
         * @minLength 1
         * @maxLength 1024
         */
        parent?: string;
        /**
         * Build number.
         * @minLength 1
         * @maxLength 255
         */
        buildNumber?: string;
        /**
         * How long the build took, in milliseconds.
         * @minimum 0
         */
        durationMs?: number;
        /** Test counts. */
        testResults?: {
          /**
           * Passed tests.
           * @minimum 0
           */
          successful: number;
          /**
           * Failed tests.
           * @minimum 0
           */
          failed: number;
          /**
           * Skipped tests.
           * @minimum 0
           */
          skipped: number;
        };
      };
      output: {
        /** Always true when Bitbucket accepted the request. */
        ok: boolean;
      };
    };
    /** Approve a pull request, request changes, or withdraw a review as the connected account. The pull request's author cannot do this. */
    "bitbucket_data_center.set_pull_request_review_status": {
      input: {
        /**
         * Project key, such as PRJ. For a personal repository, use a tilde followed by the owner's user slug, such as ~jcitizen.
         * @minLength 1
         * @pattern \S
         */
        projectKey: string;
        /**
         * Repository slug, as it appears in the repository URL.
         * @minLength 1
         * @pattern \S
         */
        repositorySlug: string;
        /**
         * Pull request ID within the repository.
         * @exclusiveMinimum 0
         */
        pullRequestId: number;
        /** NEEDS_WORK requests changes. UNAPPROVED withdraws the review. */
        status: "APPROVED" | "NEEDS_WORK" | "UNAPPROVED";
        /**
         * Commit that was reviewed, from fromRef.latestCommit. Bitbucket rejects the review with a 409 if newer commits were pushed.
         * @minLength 1
         * @pattern \S
         */
        lastReviewedCommit: string;
        /**
         * Slug of the connected account. Only needed if Bitbucket did not identify it when connecting.
         * @minLength 1
         * @pattern \S
         */
        userSlug?: string;
      };
      output: {
        /** A Bitbucket user. */
        user?: {
          /** Numeric user ID. */
          id?: number;
          /** Username. Use it to name reviewers. */
          name?: string;
          /** User slug used in URLs. */
          slug?: string;
          /** Display name. */
          displayName?: string;
          /** Email address when visible. */
          emailAddress?: string | null;
          /** Whether the account is active. */
          active?: boolean;
          /** Account type, NORMAL or SERVICE. */
          type?: string;
          [key: string]: unknown;
        };
        /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
        role?: string;
        /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
        status?: string;
        /** Whether the participant approved the pull request. */
        approved?: boolean;
        /** Last commit the participant reviewed. */
        lastReviewedCommit?: string;
        [key: string]: unknown;
      };
    };
    /** Change a pull request's title, description, reviewers, target branch, or draft state. */
    "bitbucket_data_center.update_pull_request": {
      input: Record<string, unknown>;
      output: {
        /** Pull request ID within the repository. */
        id?: number;
        /** Current version, required to update, merge, or decline the pull request. */
        version?: number;
        /** Title. */
        title?: string;
        /** Description. */
        description?: string;
        /** State: OPEN, MERGED, or DECLINED. */
        state?: string;
        /** Whether the pull request is a draft. */
        draft?: boolean;
        /** When the pull request was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the pull request was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** When the pull request was closed. Unix time in milliseconds. */
        closedDate?: number;
        /** One side of a pull request. */
        fromRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** One side of a pull request. */
        toRef?: {
          /** Full ref name, such as refs/heads/main. */
          id?: string;
          /** Short ref name. */
          displayId?: string;
          /** Commit ID at the tip of the ref. */
          latestCommit?: string;
          /** A Bitbucket repository. */
          repository?: {
            /** Numeric repository ID. */
            id?: number;
            /** Repository slug. */
            slug?: string;
            /** Repository name. */
            name?: string;
            /** Repository description. */
            description?: string;
            /** Repository state, such as AVAILABLE. */
            state?: string;
            /** Whether the repository is archived. */
            archived?: boolean;
            /** Whether the repository is public. */
            public?: boolean;
            /** Whether the repository can be forked. */
            forkable?: boolean;
            /** A Bitbucket project. */
            project?: {
              /** Numeric project ID. */
              id?: number;
              /** Project key. */
              key?: string;
              /** Project name. */
              name?: string;
              /** Project description. */
              description?: string;
              /** Whether the project is public. */
              public?: boolean;
              /** Project type, NORMAL or PERSONAL. */
              type?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** A pull request participant. */
        author?: {
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        };
        /** Reviewers. */
        reviewers?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        /** Other participants. */
        participants?: Array<{
          /** A Bitbucket user. */
          user?: {
            /** Numeric user ID. */
            id?: number;
            /** Username. Use it to name reviewers. */
            name?: string;
            /** User slug used in URLs. */
            slug?: string;
            /** Display name. */
            displayName?: string;
            /** Email address when visible. */
            emailAddress?: string | null;
            /** Whether the account is active. */
            active?: boolean;
            /** Account type, NORMAL or SERVICE. */
            type?: string;
            [key: string]: unknown;
          };
          /** Role: AUTHOR, REVIEWER, PARTICIPANT, or CREATOR. */
          role?: string;
          /** Review status: UNAPPROVED, NEEDS_WORK, or APPROVED. */
          status?: string;
          /** Whether the participant approved the pull request. */
          approved?: boolean;
          /** Last commit the participant reviewed. */
          lastReviewedCommit?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Edit a pull request comment, resolve or reopen a task, or turn a comment into a task and back. */
    "bitbucket_data_center.update_pull_request_comment": {
      input: Record<string, unknown>;
      output: {
        /** Comment ID. */
        id?: number;
        /** Current version, required to update the comment. */
        version?: number;
        /** Comment text. */
        text?: string;
        /** A Bitbucket user. */
        author?: {
          /** Numeric user ID. */
          id?: number;
          /** Username. Use it to name reviewers. */
          name?: string;
          /** User slug used in URLs. */
          slug?: string;
          /** Display name. */
          displayName?: string;
          /** Email address when visible. */
          emailAddress?: string | null;
          /** Whether the account is active. */
          active?: boolean;
          /** Account type, NORMAL or SERVICE. */
          type?: string;
          [key: string]: unknown;
        };
        /** NORMAL for a comment, BLOCKER for a task. */
        severity?: string;
        /** State, such as OPEN, PENDING, or RESOLVED. */
        state?: string;
        /** When the comment was created. Unix time in milliseconds. */
        createdDate?: number;
        /** When the comment was last updated. Unix time in milliseconds. */
        updatedDate?: number;
        /** Replies. */
        comments?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
  }
}
