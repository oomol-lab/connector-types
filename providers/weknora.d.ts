import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Ask a question in a WeKnora session using knowledge QA (/knowledge-chat) or reasoning agent mode (/agent-chat), consuming the SSE stream and returning the complete answer with references. */
    "weknora.ask_knowledge": {
      input: {
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
        /**
         * The user question to ask.
         * @minLength 1
         * @pattern \S
         */
        query: string;
        /** Knowledge base IDs to ground the answer in. */
        knowledgeBaseIds?: Array<string>;
        /** Specific knowledge document IDs to ground the answer in. */
        knowledgeIds?: Array<string>;
        /** Optional tag IDs to filter retrieval. */
        tagIds?: Array<string>;
        /** Set true to run through WeKnora's autonomous reasoning agent (/agent-chat). */
        agentEnabled?: boolean;
        /**
         * Optional custom or built-in agent ID.
         * @minLength 1
         */
        agentId?: string;
        /**
         * Source workspace ID when targeting a shared agent.
         * @exclusiveMinimum 0
         */
        agentSourceTenantId?: number;
        /** Enable web search when allowed by the selected agent. */
        webSearchEnabled?: boolean;
        /**
         * Optional model ID override for answer generation.
         * @minLength 1
         */
        summaryModelId?: string;
        /** Optional per-turn reasoning effort level. */
        reasoningEffort?: "off" | "auto" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";
        /** Disable automatic session title generation for this turn. */
        disableTitle?: boolean;
        /**
         * Optional source channel identifier.
         * @minLength 1
         */
        channel?: string;
        /** How image and file references in responses are formatted: handle keeps resource:// handles, public rewrites them to temporary direct links when supported. */
        resourceUrls?: "handle" | "public";
      };
      output: {
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
        /** Assistant message ID when emitted by the stream. */
        assistantMessageId?: string;
        /** Complete assembled answer text. */
        answer: string;
        /** Assembled reasoning trace when emitted by the model or agent. */
        thinking?: string;
        /** Knowledge references cited during retrieval. */
        references: Array<{
          /** The matched chunk ID. */
          id?: string;
          /** The matched passage text. */
          content?: string;
          /** The source knowledge ID. */
          knowledge_id?: string;
          /** The source knowledge base ID. */
          knowledge_base_id?: string;
          /** The source document title. */
          knowledge_title?: string;
          /** The chunk type (for example text, image_ocr, or faq). */
          chunk_type?: string;
          /** The relevance or similarity score. */
          score?: number;
          [key: string]: unknown;
        }>;
        /** Token usage metadata when emitted by the completion event. */
        usage?: Record<string, unknown>;
        /** Model finish reason when emitted. */
        finishReason?: string;
        /** True when the answer hit the model output length limit. */
        truncated?: boolean;
      };
    };
    /** Create a single FAQ entry in a WeKnora FAQ knowledge base. */
    "weknora.create_faq_entry": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The standard question.
         * @minLength 1
         * @pattern \S
         */
        standardQuestion: string;
        /** Alternative phrasings of the question. */
        similarQuestions?: Array<string>;
        /** Negative example questions that should not match. */
        negativeQuestions?: Array<string>;
        /**
         * Candidate answers for this question.
         * @minItems 1
         */
        answers: Array<string>;
        /** How answers are returned when multiple exist. */
        answerStrategy?: "all" | "random";
        /** Optional integer tag seq_id. */
        tagId?: number;
        /**
         * Optional tag name.
         * @minLength 1
         */
        tagName?: string;
        /** Whether the entry is enabled. */
        isEnabled?: boolean;
        /** Whether the entry is marked as recommended. */
        isRecommended?: boolean;
      };
      output: {
        /** A WeKnora FAQ entry. */
        entry?: {
          /** The FAQ entry sequence ID. */
          id?: number;
          /** The canonical question. */
          standard_question?: string;
          /** Alternative phrasings of the question. */
          similar_questions?: Array<string>;
          /** Negative example questions. */
          negative_questions?: Array<string>;
          /** Configured answers for this FAQ entry. */
          answers?: Array<string>;
          /** Answer selection strategy: all or random. */
          answer_strategy?: string;
          /** Whether the FAQ entry is enabled. */
          is_enabled?: boolean;
          /** Whether the FAQ entry is marked as recommended. */
          is_recommended?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Create a new document, FAQ, or wiki knowledge base in WeKnora. */
    "weknora.create_knowledge_base": {
      input: {
        /**
         * Display name for the new knowledge base.
         * @minLength 1
         * @pattern \S
         */
        name: string;
        /** Optional description of the knowledge base. */
        description?: string;
        /** Knowledge base type. Defaults to document. */
        type?: "document" | "faq" | "wiki";
        /**
         * Optional embedding model ID configured in WeKnora.
         * @minLength 1
         */
        embeddingModelId?: string;
        /**
         * Optional summary model ID configured in WeKnora.
         * @minLength 1
         */
        summaryModelId?: string;
        /**
         * Optional vector store ID to bind at creation time.
         * @minLength 1
         */
        vectorStoreId?: string;
        /** Optional chunking_config settings object. */
        chunkingConfig?: Record<string, unknown>;
        /** Optional indexing_strategy settings object. */
        indexingStrategy?: Record<string, unknown>;
        /** Optional vlm_config object for multimodal image understanding. */
        vlmConfig?: Record<string, unknown>;
        /** Optional image_processing_config settings object. */
        imageProcessingConfig?: Record<string, unknown>;
        /** Optional faq_config settings object for FAQ knowledge bases. */
        faqConfig?: Record<string, unknown>;
        /** Optional wiki_config settings object for wiki knowledge bases. */
        wikiConfig?: Record<string, unknown>;
        /** Optional extract_config settings object for knowledge graph extraction. */
        extractConfig?: Record<string, unknown>;
        /** Optional auto_tag_config settings object. */
        autoTagConfig?: Record<string, unknown>;
        /** Optional profile_config settings object for AI knowledge base profiles. */
        profileConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge base resource. */
        knowledgeBase?: {
          /** The unique knowledge base ID. */
          id?: string;
          /** The knowledge base display name. */
          name?: string;
          /** The knowledge base type: document, faq, or wiki. */
          type?: string;
          /** The knowledge base description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** The bound embedding model ID. */
          embedding_model_id?: string;
          /** The bound summary model ID. */
          summary_model_id?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a manual Markdown knowledge document in a WeKnora knowledge base. */
    "weknora.create_knowledge_from_manual": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Document title.
         * @minLength 1
         * @pattern \S
         */
        title: string;
        /**
         * Markdown document content.
         * @minLength 1
         */
        content: string;
        /** Publication state: publish indexes the document, draft keeps it out of search. */
        status?: "draft" | "publish";
        /** Optional tag IDs to associate with the document. */
        tagIds?: Array<string>;
        /**
         * Optional ingestion channel identifier.
         * @minLength 1
         */
        channel?: string;
        /** Optional KnowledgeProcessOverrides object. */
        processConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Import a web page or remote file URL into a WeKnora knowledge base for asynchronous ingestion. */
    "weknora.create_knowledge_from_url": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The HTTP or HTTPS URL for WeKnora to fetch and ingest.
         * @format uri
         */
        url: string;
        /**
         * Optional title override.
         * @minLength 1
         */
        title?: string;
        /**
         * Optional file name override (triggers file-download mode when given an extension).
         * @minLength 1
         */
        fileName?: string;
        /**
         * Optional file type override.
         * @minLength 1
         */
        fileType?: string;
        /** Whether to enable multimodal parsing for this import. */
        enableMultimodel?: boolean;
        /** Optional tag IDs to associate with the document. */
        tagIds?: Array<string>;
        /**
         * Optional ingestion channel identifier.
         * @minLength 1
         */
        channel?: string;
        /** Optional KnowledgeProcessOverrides object. */
        processConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a new conversation session in WeKnora for knowledge QA or agent chat. */
    "weknora.create_session": {
      input: {
        /** Optional session title. */
        title?: string;
        /** Optional session description. */
        description?: string;
      };
      output: {
        /** A WeKnora conversation session. */
        session?: {
          /** The unique session ID. */
          id?: string;
          /** The session title. */
          title?: string;
          /** The session description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** Whether the session is pinned. */
          is_pinned?: boolean;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a new tag in a WeKnora knowledge base. */
    "weknora.create_tag": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Unique tag name within the knowledge base.
         * @minLength 1
         * @pattern \S
         */
        name: string;
        /**
         * Optional display color.
         * @minLength 1
         */
        color?: string;
        /** Optional display sort order. */
        sortOrder?: number;
      };
      output: {
        /** A WeKnora knowledge base tag. */
        tag?: {
          /** The tag UUID. */
          id?: string;
          /** The integer tag sequence ID. */
          seq_id?: number;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The tag name. */
          name?: string;
          /** The display color. */
          color?: string;
          /** The display sort order. */
          sort_order?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Create a wiki page in a WeKnora wiki-enabled knowledge base. */
    "weknora.create_wiki_page": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Wiki page title.
         * @minLength 1
         * @pattern \S
         */
        title: string;
        /** Markdown body of the wiki page. */
        content?: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug?: string;
        /**
         * Optional target wiki folder ID.
         * @minLength 1
         */
        folderId?: string;
        /**
         * Optional page type (for example summary, entity, concept, index).
         * @minLength 1
         */
        pageType?: string;
      };
      output: {
        /** A WeKnora wiki page. */
        page?: {
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The unique page slug within the knowledge base. */
          slug?: string;
          /** The page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The wiki page status. */
          status?: string;
          /** The Markdown body of the wiki page. */
          content?: string;
          /** The one-line summary. */
          summary?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Delete a single chunk from a WeKnora knowledge entry. */
    "weknora.delete_chunk": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * The WeKnora chunk ID.
         * @minLength 1
         */
        chunkId: string;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted: true;
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * The WeKnora chunk ID.
         * @minLength 1
         */
        chunkId: string;
        /** Optional status message returned by WeKnora. */
        message?: string;
      };
    };
    /** Batch delete one or more FAQ entries from a WeKnora FAQ knowledge base. */
    "weknora.delete_faq_entries": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Positive integer FAQ entry IDs to delete.
         * @minItems 1
         */
        ids: Array<number>;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted?: true;
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId?: string;
        /** Deleted FAQ entry IDs. */
        ids?: Array<number>;
      };
    };
    /** Submit an asynchronous deletion task for a WeKnora knowledge entry and its chunks. */
    "weknora.delete_knowledge": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
      };
      output: {
        /** Always true when deletion is accepted. */
        deleted: true;
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /** Background task ID when returned by WeKnora. */
        taskId?: string;
        /** Optional status message returned by WeKnora. */
        message?: string;
      };
    };
    /** Permanently delete a WeKnora knowledge base and its indexed contents. */
    "weknora.delete_knowledge_base": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted: true;
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /** Optional status message returned by WeKnora. */
        message?: string;
      };
    };
    /** Delete a WeKnora conversation session and its message history. */
    "weknora.delete_session": {
      input: {
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted: true;
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
        /** Optional status message returned by WeKnora. */
        message?: string;
      };
    };
    /** Delete a tag from a WeKnora knowledge base. */
    "weknora.delete_tag": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The WeKnora tag ID (UUID or integer seq_id).
         * @minLength 1
         */
        tagId: string;
        /** Set true to delete the tag together with documents or FAQ entries still referencing it. */
        force?: boolean;
        /** Set true to delete tagged contents while keeping the tag itself. */
        contentOnly?: boolean;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted?: true;
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId?: string;
        /**
         * The WeKnora tag ID (UUID or integer seq_id).
         * @minLength 1
         */
        tagId?: string;
      };
    };
    /** Delete a wiki page by slug from a WeKnora wiki-enabled knowledge base. */
    "weknora.delete_wiki_page": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug: string;
      };
      output: {
        /** Always true when deletion succeeds. */
        deleted?: true;
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId?: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug?: string;
      };
    };
    /** Fetch a single WeKnora chunk by chunk ID. */
    "weknora.get_chunk": {
      input: {
        /**
         * The WeKnora chunk ID.
         * @minLength 1
         */
        chunkId: string;
      };
      output: {
        /** A WeKnora document chunk. */
        chunk?: {
          /** The unique chunk ID. */
          id?: string;
          /** The owning knowledge ID. */
          knowledge_id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The chunk text content. */
          content?: string;
          /** The zero-based position of the chunk within the document. */
          chunk_index?: number;
          /** The chunk type. */
          chunk_type?: string;
          /** Whether the chunk is enabled for retrieval. */
          is_enabled?: boolean;
          /** The optimistic concurrency revision of the chunk content. */
          content_revision?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Get detailed metadata and parsing status for a single WeKnora knowledge entry. */
    "weknora.get_knowledge": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Fetch detailed configuration and metadata for a single WeKnora knowledge base. */
    "weknora.get_knowledge_base": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Optional shared agent ID granting read access to the knowledge base.
         * @minLength 1
         */
        agentId?: string;
      };
      output: {
        /** A WeKnora knowledge base resource. */
        knowledgeBase?: {
          /** The unique knowledge base ID. */
          id?: string;
          /** The knowledge base display name. */
          name?: string;
          /** The knowledge base type: document, faq, or wiki. */
          type?: string;
          /** The knowledge base description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** The bound embedding model ID. */
          embedding_model_id?: string;
          /** The bound summary model ID. */
          summary_model_id?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Fetch metadata for a single WeKnora conversation session. */
    "weknora.get_session": {
      input: {
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
      };
      output: {
        /** A WeKnora conversation session. */
        session?: {
          /** The unique session ID. */
          id?: string;
          /** The session title. */
          title?: string;
          /** The session description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** Whether the session is pinned. */
          is_pinned?: boolean;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Fetch a single wiki page by slug from a WeKnora wiki-enabled knowledge base. */
    "weknora.get_wiki_page": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug: string;
      };
      output: {
        /** A WeKnora wiki page. */
        page?: {
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The unique page slug within the knowledge base. */
          slug?: string;
          /** The page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The wiki page status. */
          status?: string;
          /** The Markdown body of the wiki page. */
          content?: string;
          /** The one-line summary. */
          summary?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Query a graph-enabled WeKnora knowledge base by entity name substring and return matched entities, one-hop relationships, and verified source chunks. */
    "weknora.graph_search": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Case-sensitive entity name substring (1 to 512 characters).
         * @minLength 1
         * @maxLength 512
         * @pattern \S
         */
        query: string;
        /**
         * Maximum entities to return (0 uses default 50, max 100).
         * @minimum 0
         * @maximum 100
         */
        maxNodes?: number;
        /**
         * Maximum relationships to return (0 uses default 100, max 200).
         * @minimum 0
         * @maximum 200
         */
        maxRelations?: number;
        /**
         * Maximum deduplicated source chunks (0 uses default 20, max 50).
         * @minimum 0
         * @maximum 50
         */
        maxSourceChunks?: number;
      };
      output: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId?: string;
        /** Normalized query string. */
        query?: string;
        /** Matched entities and one-hop neighbors. */
        entities?: Array<Record<string, unknown>>;
        /** Directed relationships between returned entities. */
        relationships?: Array<Record<string, unknown>>;
        /** Verified source chunks supporting the returned entities. */
        sourceChunks?: Array<Record<string, unknown>>;
        /** Truncation flags and effective limits. */
        meta?: Record<string, unknown>;
      };
    };
    /** Run low-level hybrid (vector + keyword) recall on a WeKnora knowledge base, with optional precomputed query embedding and optional reranking. */
    "weknora.hybrid_search": {
      input: Record<string, unknown>;
      output: {
        /** Matched recall results. */
        results: Array<{
          /** The matched chunk ID. */
          id?: string;
          /** The matched passage text. */
          content?: string;
          /** The source knowledge ID. */
          knowledge_id?: string;
          /** The source knowledge base ID. */
          knowledge_base_id?: string;
          /** The source document title. */
          knowledge_title?: string;
          /** The chunk type (for example text, image_ocr, or faq). */
          chunk_type?: string;
          /** The relevance or similarity score. */
          score?: number;
          [key: string]: unknown;
        }>;
        /** Rerank diagnostics from meta.rerank when rerank was requested. */
        rerank?: Record<string, unknown>;
      };
    };
    /** List built-in and custom agents available in the connected WeKnora workspace. */
    "weknora.list_agents": {
      input: Record<string, never>;
      output: {
        /** Available WeKnora agents. */
        agents?: Array<{
          /** The agent ID. */
          id?: string;
          /** The agent name. */
          name?: string;
          /** The agent description. */
          description?: string;
          /** Whether the agent is built in. */
          is_builtin?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** List indexed chunks belonging to a WeKnora knowledge document. */
    "weknora.list_chunks": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /** Optional chunk types to filter by (for example text, image_ocr, image_caption). */
        chunkTypes?: Array<string>;
      };
      output: {
        /** Chunks on the requested page. */
        chunks?: Array<{
          /** The unique chunk ID. */
          id?: string;
          /** The owning knowledge ID. */
          knowledge_id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The chunk text content. */
          content?: string;
          /** The zero-based position of the chunk within the document. */
          chunk_index?: number;
          /** The chunk type. */
          chunk_type?: string;
          /** Whether the chunk is enabled for retrieval. */
          is_enabled?: boolean;
          /** The optimistic concurrency revision of the chunk content. */
          content_revision?: number;
          [key: string]: unknown;
        }>;
        /**
         * Total number of matching chunks.
         * @minimum 0
         */
        total?: number;
        /**
         * Current page number.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page.
         * @exclusiveMinimum 0
         */
        pageSize?: number;
      };
    };
    /** List FAQ entries in a WeKnora FAQ knowledge base. */
    "weknora.list_faq_entries": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /** Filter by tag UUIDs. */
        tagIds?: Array<string>;
        /** Legacy single integer tag seq_id filter. */
        tagId?: number;
        /**
         * Keyword search filter.
         * @minLength 1
         */
        keyword?: string;
        /** Field to search when keyword is set. */
        searchField?: "standard_question" | "similar_questions" | "answers";
        /** Sort order by update time. */
        sortOrder?: "asc" | "desc";
        /** Filter by enabled state. */
        isEnabled?: boolean;
      };
      output: {
        /** FAQ entries on the requested page. */
        entries: Array<{
          /** The FAQ entry sequence ID. */
          id?: number;
          /** The canonical question. */
          standard_question?: string;
          /** Alternative phrasings of the question. */
          similar_questions?: Array<string>;
          /** Negative example questions. */
          negative_questions?: Array<string>;
          /** Configured answers for this FAQ entry. */
          answers?: Array<string>;
          /** Answer selection strategy: all or random. */
          answer_strategy?: string;
          /** Whether the FAQ entry is enabled. */
          is_enabled?: boolean;
          /** Whether the FAQ entry is marked as recommended. */
          is_recommended?: boolean;
          [key: string]: unknown;
        }>;
        /** Total matching FAQ entries. */
        total?: number | null;
        /** Current page number. */
        page?: number | null;
        /** Number of items per page. */
        pageSize?: number | null;
      };
    };
    /** List documents and knowledge entries in a WeKnora knowledge base with filtering and pagination. */
    "weknora.list_knowledge": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /** Filter by tag IDs (OR semantics). */
        tagIds?: Array<string>;
        /**
         * Keyword substring filter.
         * @minLength 1
         */
        keyword?: string;
        /**
         * Filter by file extension or type (for example pdf or md).
         * @minLength 1
         */
        fileType?: string;
        /** Filter by parsing status, including finalizing, cancelled, and deleting entries. */
        parseStatus?: "pending" | "processing" | "finalizing" | "completed" | "failed" | "cancelled" | "deleting";
        /**
         * Filter by ingestion source or channel (for example manual or url).
         * @minLength 1
         */
        source?: string;
        /**
         * RFC 3339 lower bound on updated_at.
         * @format date-time
         */
        startTime?: string;
        /**
         * RFC 3339 upper bound on updated_at.
         * @format date-time
         */
        endTime?: string;
        /** Filter by folder path relative to the knowledge base root. Empty string targets root. */
        folderPath?: string;
        /** When used with folderPath, include documents in nested subfolders. */
        folderRecursive?: boolean;
        /** Sort field. */
        sortBy?: "created_at" | "updated_at" | "file_name";
        /** Sort direction. */
        sortOrder?: "asc" | "desc";
      };
      output: {
        /** Knowledge entries on the requested page. */
        items?: Array<{
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /**
         * Total matching knowledge entries.
         * @minimum 0
         */
        total?: number;
        /**
         * Current page number.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page.
         * @exclusiveMinimum 0
         */
        pageSize?: number;
      };
    };
    /** List knowledge bases accessible to the connected WeKnora API key. */
    "weknora.list_knowledge_bases": {
      input: {
        /**
         * Filter to knowledge bases visible to a specific shared agent.
         * @minLength 1
         */
        agentId?: string;
        /**
         * Source workspace ID when disambiguating a shared agent.
         * @exclusiveMinimum 0
         */
        agentSourceTenantId?: number;
        /** Filter knowledge bases by creator relative to the caller. */
        creator?: "mine" | "others";
      };
      output: {
        /** Matching knowledge bases. */
        knowledgeBases: Array<{
          /** The unique knowledge base ID. */
          id?: string;
          /** The knowledge base display name. */
          name?: string;
          /** The knowledge base type: document, faq, or wiki. */
          type?: string;
          /** The knowledge base description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** The bound embedding model ID. */
          embedding_model_id?: string;
          /** The bound summary model ID. */
          summary_model_id?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Total count when provided by WeKnora. */
        total?: number | null;
        /** Current page number when provided by WeKnora. */
        page?: number | null;
        /** Page size when provided by WeKnora. */
        pageSize?: number | null;
      };
    };
    /** List conversation sessions owned by the connected WeKnora principal. */
    "weknora.list_sessions": {
      input: {
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /**
         * Fuzzy title filter.
         * @minLength 1
         */
        keyword?: string;
        /**
         * Optional source filter (for example web, api, embed, or im).
         * @minLength 1
         */
        source?: string;
        /**
         * Optional agent ID filter.
         * @minLength 1
         */
        agentId?: string;
      };
      output: {
        /** Chat sessions on the requested page. */
        sessions: Array<{
          /** The unique session ID. */
          id?: string;
          /** The session title. */
          title?: string;
          /** The session description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** Whether the session is pinned. */
          is_pinned?: boolean;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Total number of matching sessions. */
        total?: number | null;
        /** Current page number. */
        page?: number | null;
        /** Page size. */
        pageSize?: number | null;
      };
    };
    /** List classification tags defined in a WeKnora knowledge base. */
    "weknora.list_tags": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /**
         * Optional tag name search filter.
         * @minLength 1
         */
        keyword?: string;
      };
      output: {
        /** Matching tags. */
        tags: Array<{
          /** The tag UUID. */
          id?: string;
          /** The integer tag sequence ID. */
          seq_id?: number;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The tag name. */
          name?: string;
          /** The display color. */
          color?: string;
          /** The display sort order. */
          sort_order?: number;
          [key: string]: unknown;
        }>;
        /** Total tag count when returned by WeKnora. */
        total?: number | null;
        /** Current page number when returned by WeKnora. */
        page?: number | null;
        /** Page size when returned by WeKnora. */
        pageSize?: number | null;
      };
    };
    /** List wiki pages inside a WeKnora wiki-enabled knowledge base. */
    "weknora.list_wiki_pages": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Page number (1-indexed). Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * Number of items per page (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        pageSize?: number;
        /**
         * Full-text search filter.
         * @minLength 1
         */
        query?: string;
        /**
         * Comma-separated page types (for example entity,concept).
         * @minLength 1
         */
        pageType?: string;
        /**
         * Page status filter (for example draft, published, archived).
         * @minLength 1
         */
        status?: string;
        /**
         * Slash-delimited category path filter.
         * @minLength 1
         */
        categoryPath?: string;
        /** Exact folder ID filter; empty string selects the root folder. */
        folderId?: string;
        /** Sort field. */
        sortBy?: "title" | "created_at" | "updated_at" | "page_type" | "wiki_path" | "sort_order" | "depth";
        /** Sort direction. */
        sortOrder?: "asc" | "desc";
      };
      output: {
        /** Wiki pages on the requested page. */
        pages: Array<{
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The unique page slug within the knowledge base. */
          slug?: string;
          /** The page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The wiki page status. */
          status?: string;
          /** The Markdown body of the wiki page. */
          content?: string;
          /** The one-line summary. */
          summary?: string;
          [key: string]: unknown;
        }>;
        /** Total number of matching wiki pages. */
        total?: number | null;
        /** Current page number. */
        page?: number | null;
        /** Page size. */
        pageSize?: number | null;
      };
    };
    /** Load message history for a WeKnora conversation session with cursor pagination. */
    "weknora.load_session_messages": {
      input: {
        /**
         * The WeKnora chat session ID.
         * @minLength 1
         */
        sessionId: string;
        /**
         * Maximum number of messages to load (1 to 100).
         * @maximum 100
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * RFC 3339 cursor timestamp to load older messages before.
         * @format date-time
         */
        beforeTime?: string;
        /** How image and file references in responses are formatted: handle keeps resource:// handles, public rewrites them to temporary direct links when supported. */
        resourceUrls?: "handle" | "public";
      };
      output: {
        /** Conversation messages. */
        messages?: Array<{
          /** The message ID. */
          id?: string;
          /** The owning session ID. */
          session_id?: string;
          /** The speaker role (for example user or assistant). */
          role?: string;
          /** The message text content. */
          content?: string;
          /** Whether generation finished for this message. */
          is_completed?: boolean;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Move a wiki page to a folder in the same knowledge base without changing its content. */
    "weknora.move_wiki_page": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug: string;
        /** Target folder ID; empty string moves the page to the root. */
        folderId: string;
      };
      output: {
        /** A WeKnora wiki page. */
        page: {
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The unique page slug within the knowledge base. */
          slug?: string;
          /** The page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The wiki page status. */
          status?: string;
          /** The Markdown body of the wiki page. */
          content?: string;
          /** The one-line summary. */
          summary?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Queue a WeKnora knowledge document for reparsing and re-indexing. */
    "weknora.reparse_knowledge": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /** Optional KnowledgeProcessOverrides object for this reparse. */
        processConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
        /** Optional status message returned by WeKnora. */
        message?: string;
      };
    };
    /** Run semantic FAQ search against a WeKnora FAQ knowledge base. */
    "weknora.search_faq": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Question or query text to match against FAQ entries.
         * @minLength 1
         * @pattern \S
         */
        queryText: string;
        /** Minimum vector similarity threshold (defaults to 0.7). */
        vectorThreshold?: number;
        /**
         * Maximum number of matches to return (1 to 50).
         * @maximum 50
         * @exclusiveMinimum 0
         */
        matchCount?: number;
        /** First-priority tag seq_ids. */
        firstPriorityTagIds?: Array<number>;
        /** Second-priority tag seq_ids. */
        secondPriorityTagIds?: Array<number>;
        /** Restrict matches to recommended entries. */
        onlyRecommended?: boolean;
      };
      output: {
        /** Matched FAQ entries. */
        entries?: Array<{
          /** The FAQ entry sequence ID. */
          id?: number;
          /** The canonical question. */
          standard_question?: string;
          /** Alternative phrasings of the question. */
          similar_questions?: Array<string>;
          /** Negative example questions. */
          negative_questions?: Array<string>;
          /** Configured answers for this FAQ entry. */
          answers?: Array<string>;
          /** Answer selection strategy: all or random. */
          answer_strategy?: string;
          /** Whether the FAQ entry is enabled. */
          is_enabled?: boolean;
          /** Whether the FAQ entry is marked as recommended. */
          is_recommended?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** Search across one or more WeKnora knowledge bases or documents using WeKnora's full RAG retrieval pipeline (recall, rerank, merge, and truncation). */
    "weknora.search_knowledge": {
      input: Record<string, unknown>;
      output: {
        /** Matched passages ordered by relevance. */
        results: Array<{
          /** The matched chunk ID. */
          id?: string;
          /** The matched passage text. */
          content?: string;
          /** The source knowledge ID. */
          knowledge_id?: string;
          /** The source knowledge base ID. */
          knowledge_base_id?: string;
          /** The source document title. */
          knowledge_title?: string;
          /** The chunk type (for example text, image_ocr, or faq). */
          chunk_type?: string;
          /** The relevance or similarity score. */
          score?: number;
          [key: string]: unknown;
        }>;
        /** Rerank diagnostics from meta.rerank when returned by WeKnora. */
        rerank?: Record<string, unknown>;
      };
    };
    /** Search knowledge files across accessible knowledge bases by filename/title keyword or recent activity. */
    "weknora.search_knowledge_files": {
      input: Record<string, unknown> | {
        /** Require recent activity. */
        recent: true;
        [key: string]: unknown;
      };
      output: {
        /** Matched knowledge entries. */
        items?: Array<{
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /**
         * Total matching entries.
         * @minimum 0
         */
        total?: number;
        /** Whether additional results exist beyond this page. */
        hasMore?: boolean;
      };
    };
    /** Search wiki pages across one or more WeKnora wiki-enabled knowledge bases. */
    "weknora.search_wiki": {
      input: {
        /**
         * Search query (case-insensitive POSIX regex on PostgreSQL or literal substring on SQLite/Lite).
         * @minLength 1
         * @pattern \S
         */
        query: string;
        /**
         * One to 32 target wiki-enabled knowledge base IDs.
         * @minItems 1
         * @maxItems 32
         */
        knowledgeBaseIds: Array<string>;
        /**
         * Maximum number of hits to return (1 to 50).
         * @maximum 50
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Wiki search hits with navigation metadata and match snippets. */
        hits?: Array<{
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The wiki page slug. */
          slug?: string;
          /** The wiki page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The page summary. */
          summary?: string;
          /** A short snippet around the first body match, when matched in content. */
          match_snippet?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Edit a chunk's text content or enabled state with optional optimistic revision checking. */
    "weknora.update_chunk": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * The WeKnora chunk ID.
         * @minLength 1
         */
        chunkId: string;
        /**
         * Replacement text content for the chunk.
         * @minLength 1
         * @pattern \S
         */
        content?: string;
        /** Whether the chunk should be enabled for retrieval. */
        isEnabled?: boolean;
        /**
         * Expected content_revision for optimistic concurrency control; mismatches fail with HTTP 409.
         * @minimum 0
         */
        expectedRevision?: number;
      };
      output: {
        /** A WeKnora document chunk. */
        chunk: {
          /** The unique chunk ID. */
          id?: string;
          /** The owning knowledge ID. */
          knowledge_id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The chunk text content. */
          content?: string;
          /** The zero-based position of the chunk within the document. */
          chunk_index?: number;
          /** The chunk type. */
          chunk_type?: string;
          /** Whether the chunk is enabled for retrieval. */
          is_enabled?: boolean;
          /** The optimistic concurrency revision of the chunk content. */
          content_revision?: number;
          [key: string]: unknown;
        };
        /** Document summary refresh status when returned. */
        summaryStatus?: string;
        /** Updated document summary when returned. */
        description?: string;
      };
    };
    /** Replace an existing FAQ entry. Send all content, question lists, answer strategy, and tag ID; empty lists and tagId 0 explicitly clear those fields. */
    "weknora.update_faq_entry": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The integer FAQ entry seq_id.
         * @exclusiveMinimum 0
         */
        entryId: number;
        /**
         * The updated standard question.
         * @minLength 1
         * @pattern \S
         */
        standardQuestion: string;
        /** Updated alternative phrasings. */
        similarQuestions: Array<string>;
        /** Updated negative example questions. */
        negativeQuestions: Array<string>;
        /**
         * Replacement candidate answers.
         * @minItems 1
         */
        answers: Array<string>;
        /** How answers are returned when multiple exist. */
        answerStrategy: "all" | "random";
        /**
         * Replacement tag seq_id; 0 removes the tag.
         * @minimum 0
         */
        tagId: number;
        /** Whether the entry is enabled. */
        isEnabled?: boolean;
        /** Whether the entry is marked as recommended. */
        isRecommended?: boolean;
      };
      output: {
        /** A WeKnora FAQ entry. */
        entry?: {
          /** The FAQ entry sequence ID. */
          id?: number;
          /** The canonical question. */
          standard_question?: string;
          /** Alternative phrasings of the question. */
          similar_questions?: Array<string>;
          /** Negative example questions. */
          negative_questions?: Array<string>;
          /** Configured answers for this FAQ entry. */
          answers?: Array<string>;
          /** Answer selection strategy: all or random. */
          answer_strategy?: string;
          /** Whether the FAQ entry is enabled. */
          is_enabled?: boolean;
          /** Whether the FAQ entry is marked as recommended. */
          is_recommended?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Update metadata such as title, summary description, or custom metadata on a WeKnora knowledge entry. */
    "weknora.update_knowledge": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * Updated document title.
         * @minLength 1
         */
        title?: string;
        /** Updated manual summary. Pass an empty string to clear it. */
        description?: string;
        /** Replacement custom metadata object (up to 20 keys of string, number, boolean, or null values). */
        customMetadata?: Record<string, string | number | boolean | null>;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Partially update a WeKnora knowledge base using PATCH semantics so omitted settings stay unchanged. */
    "weknora.update_knowledge_base": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * Updated knowledge base name.
         * @minLength 1
         * @pattern \S
         */
        name?: string;
        /** Updated description. Pass an empty string to clear it. */
        description?: string;
        /**
         * Embedding model ID (cannot be changed after documents exist).
         * @minLength 1
         */
        embeddingModelId?: string;
        /**
         * Summary model ID.
         * @minLength 1
         */
        summaryModelId?: string;
        /**
         * Storage backend instance ID.
         * @minLength 1
         */
        storageBackendId?: string;
        /** Partial chunking_config fields to update. */
        chunkingConfig?: Record<string, unknown>;
        /** Partial indexing_strategy switches to update. */
        indexingStrategy?: Record<string, unknown>;
        /** Partial vlm_config fields to update. */
        vlmConfig?: Record<string, unknown>;
        /** Partial image_processing_config fields to update. */
        imageProcessingConfig?: Record<string, unknown>;
        /** Partial faq_config fields to update. */
        faqConfig?: Record<string, unknown>;
        /** Partial wiki_config fields to update. */
        wikiConfig?: Record<string, unknown>;
        /** Partial auto_tag_config fields to update. */
        autoTagConfig?: Record<string, unknown>;
        /** Partial profile_config fields to update. */
        profileConfig?: Record<string, unknown>;
        /** Partial extract_config fields to update. */
        extractConfig?: Record<string, unknown>;
        /** Partial question_generation_config fields to update. */
        questionGenerationConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge base resource. */
        knowledgeBase?: {
          /** The unique knowledge base ID. */
          id?: string;
          /** The knowledge base display name. */
          name?: string;
          /** The knowledge base type: document, faq, or wiki. */
          type?: string;
          /** The knowledge base description. */
          description?: string;
          /** The owning workspace ID. */
          tenant_id?: number;
          /** The bound embedding model ID. */
          embedding_model_id?: string;
          /** The bound summary model ID. */
          summary_model_id?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the Markdown content and publish state of a manual WeKnora knowledge document. */
    "weknora.update_manual_knowledge": {
      input: {
        /**
         * The WeKnora knowledge (document) ID.
         * @minLength 1
         */
        knowledgeId: string;
        /**
         * Optional updated title.
         * @minLength 1
         */
        title?: string;
        /**
         * Complete replacement Markdown content.
         * @minLength 1
         */
        content: string;
        /** Publication state: publish indexes changes, draft keeps them unindexed. */
        status: "draft" | "publish";
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Update a tag's name, color, or sort order in a WeKnora knowledge base. */
    "weknora.update_tag": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The WeKnora tag ID (UUID or integer seq_id).
         * @minLength 1
         */
        tagId: string;
        /**
         * Updated tag name.
         * @minLength 1
         * @pattern \S
         */
        name?: string;
        /**
         * Updated tag color.
         * @minLength 1
         */
        color?: string;
        /** Updated sort order. */
        sortOrder?: number;
      };
      output: {
        /** A WeKnora knowledge base tag. */
        tag?: {
          /** The tag UUID. */
          id?: string;
          /** The integer tag sequence ID. */
          seq_id?: number;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The tag name. */
          name?: string;
          /** The display color. */
          color?: string;
          /** The display sort order. */
          sort_order?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Update an existing wiki page in a WeKnora wiki-enabled knowledge base (automatically snapshots a revision). */
    "weknora.update_wiki_page": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * The wiki page slug path relative to the knowledge base, for example overview or entity/acme-corp.
         * @minLength 1
         */
        slug: string;
        /**
         * Updated page title.
         * @minLength 1
         * @pattern \S
         */
        title?: string;
        /** Updated Markdown body. */
        content?: string;
        /**
         * Updated page type.
         * @minLength 1
         */
        pageType?: string;
      };
      output: {
        /** A WeKnora wiki page. */
        page?: {
          /** The wiki page UUID. */
          id?: string;
          /** The owning knowledge base ID. */
          knowledge_base_id?: string;
          /** The unique page slug within the knowledge base. */
          slug?: string;
          /** The page title. */
          title?: string;
          /** The wiki page type. */
          page_type?: string;
          /** The wiki page status. */
          status?: string;
          /** The Markdown body of the wiki page. */
          content?: string;
          /** The one-line summary. */
          summary?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Upload a file from a public HTTP/HTTPS URL into a WeKnora knowledge base for parsing and indexing. */
    "weknora.upload_knowledge_file": {
      input: {
        /**
         * The WeKnora knowledge base ID.
         * @minLength 1
         */
        knowledgeBaseId: string;
        /**
         * A public HTTP/HTTPS URL to download and upload to WeKnora (up to 20 MiB).
         * @format uri
         */
        fileUrl: string;
        /**
         * Optional custom file name or relative folder path inside the knowledge base, for example docs/spec/design.md.
         * @minLength 1
         */
        fileName?: string;
        /** Optional string-valued metadata stored with the knowledge entry. */
        metadata?: Record<string, string>;
        /** Whether to enable multimodal processing for this file. */
        enableMultimodel?: boolean;
        /** Optional tag IDs to associate with the uploaded document. */
        tagIds?: Array<string>;
        /**
         * Optional ingestion channel identifier.
         * @minLength 1
         */
        channel?: string;
        /** Optional KnowledgeProcessOverrides object. */
        processConfig?: Record<string, unknown>;
      };
      output: {
        /** A WeKnora knowledge (document) entry. */
        knowledge?: {
          /** The unique knowledge ID. */
          id?: string;
          /** The parent knowledge base ID. */
          knowledge_base_id?: string;
          /** The document title. */
          title?: string;
          /** The document summary or description. */
          description?: string;
          /** The ingestion source type (for example file, url, or manual). */
          type?: string;
          /** The stored file name. */
          file_name?: string;
          /** The detected file extension or type. */
          file_type?: string;
          /** The relative folder path inside the knowledge base. */
          folder_path?: string;
          /** The parsing status: pending, processing, completed, or failed. */
          parse_status?: string;
          /**
           * Creation timestamp.
           * @format date-time
           */
          created_at?: string;
          /**
           * Last update timestamp.
           * @format date-time
           */
          updated_at?: string;
          [key: string]: unknown;
        };
      };
    };
  }
}
