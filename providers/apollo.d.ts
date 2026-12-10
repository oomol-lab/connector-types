import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Activate an Apollo sequence and resume scheduled outreach. Credit usage: 0 credits. */
    "apollo.activate_sequence": {
      input: {
        /**
         * Apollo sequence ID.
         * @minLength 1
         */
        sequenceId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Enroll saved contacts in an existing sequence using explicitly selected mailboxes. This can start sending emails. Inspect skippedContactIds; HTTP success does not mean every contact was enrolled. */
    "apollo.add_contacts_to_sequence": {
      input: Record<string, unknown>;
      output: {
        /** Contacts accepted by Apollo. */
        contacts: Array<Record<string, unknown>>;
        /** Contact IDs mapped to Apollo skip reasons. */
        skippedContactIds: Record<string, unknown>;
        /** The complete Apollo response, including skipped records and upstream metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Enrich up to 10 Apollo people IDs, then save matched profiles as workspace contacts. Consumes enrichment credits. Unmatched people are not saved. A failure after enrichment may already have consumed credits; inspect saved contacts before retrying. */
    "apollo.add_people_to_prospects": {
      input: {
        /**
         * Global Apollo people IDs, not saved contact IDs.
         * @minItems 1
         * @maxItems 10
         */
        personIds: Array<string>;
        /** Lists to apply to saved contacts. */
        appendLabelNames?: Array<string>;
        /** Owner user ID for saved contacts. */
        ownerId?: string;
        /** Enable full contact deduplication. Defaults to true for this workflow; existing matches are returned without overwriting them. */
        runDedupe?: boolean;
      };
      output: {
        /** Newly saved contacts. */
        createdContacts: Array<Record<string, unknown>>;
        /** Existing matching contacts. */
        existingContacts: Array<Record<string, unknown>>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Archive a sequence and end enrollment. Credit usage: 0 credits. */
    "apollo.archive_sequence": {
      input: {
        /**
         * Apollo sequence ID.
         * @minLength 1
         */
        sequenceId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create up to 100 accounts. Matching existing accounts are returned without modification. Inspect created and existing records in raw. Credit usage: 0 credits. */
    "apollo.bulk_create_accounts": {
      input: {
        /**
         * Accounts to create, at most 100.
         * @minItems 1
         * @maxItems 100
         */
        accounts: Array<{
          /** Account name. */
          name?: string;
          /** Company domain without www or a URL scheme. */
          domain?: string;
          /** Apollo workspace user ID to assign as owner. */
          ownerId?: string;
          /** Account stage ID from list_account_stages. */
          accountStageId?: string;
          /** Primary company phone number. */
          phone?: string;
          /** Company address or location. */
          rawAddress?: string;
          /** Workspace custom field IDs mapped to their values. */
          typedCustomFields?: Record<string, unknown>;
          /** Phone validation status. */
          phoneStatusCd?: string;
          /** Company LinkedIn URL. */
          linkedinUrl?: string;
          /** Company Facebook URL. */
          facebookUrl?: string;
          /** Company Twitter URL. */
          twitterUrl?: string;
          /** Salesforce account ID used for deduplication. */
          salesforceId?: string;
          /** HubSpot company ID used for deduplication. */
          hubspotId?: string;
          /** Additional CRM identifiers. */
          mergedCrmIds?: Array<string>;
          /** Apollo organization ID. */
          organizationId?: string;
          /** Parent account ID. */
          parentAccountId?: string;
        }>;
        /** List names to add to all accounts. */
        appendLabelNames?: Array<string>;
        /** Enable domain, organization ID and name matching; defaults to false. Existing accounts are never overwritten. */
        runDedupe?: boolean;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Save up to 100 contacts. Existing matches are not overwritten, except email-import placeholders. Inspect raw for created and existing contacts. Credit usage: 0 credits. */
    "apollo.bulk_create_contacts": {
      input: {
        /**
         * Contacts to save.
         * @minItems 1
         * @maxItems 100
         */
        contacts: Array<{
          /** Contact first name. */
          firstName?: string;
          /** Contact last name. */
          lastName?: string;
          /** Contact email address. */
          email?: string;
          /** Current job title. */
          title?: string;
          /** Primary title; takes precedence over title. */
          primaryTitle?: string;
          /** Employer name. */
          organizationName?: string;
          /** Contact phone number. */
          phone?: string;
          /** Contact location. */
          presentRawAddress?: string;
          /** LinkedIn profile URL. */
          linkedinUrl?: string;
          /** Facebook profile URL. */
          facebookUrl?: string;
          /** Twitter profile URL. */
          twitterUrl?: string;
          /** Profile photo URL. */
          photoUrl?: string;
          /** Existing Apollo account ID. */
          accountId?: string;
          /** Apollo organization ID. */
          organizationId?: string;
          /** Contact stage ID. */
          contactStageId?: string;
          /** Salesforce record ID. */
          salesforceId?: string;
          /** HubSpot contact ID. */
          hubspotId?: string;
          /** Salesforce lead ID. */
          salesforceLeadId?: string;
          /** Salesforce contact ID. */
          salesforceContactId?: string;
          /** Salesforce account ID. */
          salesforceAccountId?: string;
          /** Outreach record ID. */
          outreachId?: string;
          /** Salesloft record ID. */
          salesloftId?: string;
          /** Phone validation status. */
          phoneStatusCd?: string;
          /** Workspace custom field IDs mapped to their values. */
          typedCustomFields?: Record<string, unknown>;
          /** Additional emails and their positions. */
          contactEmails?: Array<{
            /** Email address. */
            email?: string;
            /** Email position. */
            position?: number;
          }>;
          /** Phone numbers and their positions. */
          phoneNumbers?: Array<{
            /** Phone number. */
            rawNumber?: string;
            /** Phone position. */
            position?: number;
          }>;
        }>;
        /** Lists to add to every contact. */
        appendLabelNames?: Array<string>;
        /** Owner user ID for the batch. */
        ownerId?: string;
        /** Enable full deduplication; defaults to false. */
        runDedupe?: boolean;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Enrich up to 10 companies by domains or matching details. Details take precedence over domains. Consumes 1 Apollo credit per company. */
    "apollo.bulk_enrich_organizations": {
      input: Record<string, unknown>;
      output: {
        /** Matched companies, including null for unmatched inputs. */
        organizations: Array<Record<string, unknown> | null>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Enrich up to 10 people. Consumes Apollo credits based on requested data and your plan. Phone and waterfall enrichment can be asynchronous; use the exact requestId string with get_enrichment_result. */
    "apollo.bulk_enrich_people": {
      input: {
        /**
         * Up to 10 people to match.
         * @minItems 1
         * @maxItems 10
         */
        details: Array<{
          /** Apollo person ID. */
          id?: string;
          /** Person email address. */
          email?: string;
          /** MD5 or SHA-256 email hash. */
          hashedEmail?: string;
          /** LinkedIn profile URL. */
          linkedinUrl?: string;
          /** Full name. */
          name?: string;
          /** First name. */
          firstName?: string;
          /** Last name. */
          lastName?: string;
          /** Current or former employer name. */
          organizationName?: string;
          /** Employer domain without www or a URL scheme. */
          domain?: string;
        }>;
        /** Reveal personal email data when available; may consume additional credits. */
        revealPersonalEmails?: boolean;
        /** Request phone enrichment; may consume additional credits and complete asynchronously. */
        revealPhoneNumber?: boolean;
        /** Enable asynchronous waterfall email enrichment; consumes credits. */
        runWaterfallEmail?: boolean;
        /** Enable asynchronous waterfall phone enrichment; consumes credits. */
        runWaterfallPhone?: boolean;
        /** Public HTTPS URL where Apollo delivers enrichment results. Omit for polling. */
        webhookUrl?: string;
        /** Retrieve results by polling instead of webhook. Defaults to true for async enrichment without webhookUrl. Cannot be true with webhookUrl. */
        pollOnly?: boolean;
      };
      output: {
        /** Matches, including null for unmatched inputs. */
        matches: Array<Record<string, unknown> | null>;
        /** Exact asynchronous request ID string; use it unchanged. */
        requestId?: string;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update stages, names, owners or custom fields for up to 1000 accounts. Choose common updates or per-account changes. Async mode supports only accountIds. Credit usage: 0 credits. */
    "apollo.bulk_update_account_stage": {
      input: Record<string, unknown>;
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update up to 1000 contacts with common or individual changes. Batches over 100 are asynchronous; success can mean queued. Use update_contact_stage to change stages. Credit usage: 0 credits. */
    "apollo.bulk_update_contacts": {
      input: Record<string, unknown>;
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Test the connected Apollo API key with the official auth health endpoint. Does not test access to every endpoint or plan feature. Credit usage: 0 credits. */
    "apollo.check_api_key_status": {
      input: Record<string, never>;
      output: {
        /** Whether Apollo reports a healthy service. */
        healthy: boolean;
        /** Whether Apollo authenticated this API key. */
        authenticated: boolean;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Mark an Apollo task completed, optionally adding a note. Credit usage: 0 credits. */
    "apollo.complete_task": {
      input: {
        /**
         * Apollo task ID.
         * @minLength 1
         */
        taskId: string;
        /** Task instructions or notes. */
        note?: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        task: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create an Apollo CRM account. Does not enrich company data. Credit usage: 0 credits. */
    "apollo.create_account": {
      input: {
        /** Account name. */
        name?: string;
        /** Company domain without www or a URL scheme. */
        domain?: string;
        /** Apollo workspace user ID to assign as owner. */
        ownerId?: string;
        /** Account stage ID from list_account_stages. */
        accountStageId?: string;
        /** Primary company phone number. */
        phone?: string;
        /** Company address or location. */
        rawAddress?: string;
        /** Workspace custom field IDs mapped to their values. */
        typedCustomFields?: Record<string, unknown>;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        account: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Log an external call in Apollo. Does not place a phone call. Credit usage: 0 credits. */
    "apollo.create_call_record": {
      input: {
        /** Whether the call is logged. */
        logged?: boolean;
        /**
         * Associated user IDs.
         * @minItems 1
         */
        userIds?: Array<string>;
        /** Associated contact ID. */
        contactId?: string;
        /** Associated account ID. */
        accountId?: string;
        /** Called number. */
        toNumber?: string;
        /** Calling number. */
        fromNumber?: string;
        /** Apollo call status. */
        status?: string;
        /** Call start time. */
        startTime?: string;
        /** Call end time. */
        endTime?: string;
        /** Call duration in seconds. */
        duration?: number;
        /** Apollo call purpose ID. */
        phoneCallPurposeId?: string;
        /** Apollo call outcome ID. */
        phoneCallOutcomeId?: string;
        /** Call notes. */
        note?: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Save a contact in your Apollo workspace. Enrichment is separate. Deduplication is off by default; runDedupe=true can overwrite an existing contact. */
    "apollo.create_contact": {
      input: {
        /** Contact first name. */
        firstName?: string;
        /** Contact last name. */
        lastName?: string;
        /** Employer name. */
        organizationName?: string;
        /** Current job title. */
        title?: string;
        /** Existing Apollo account ID. */
        accountId?: string;
        /** Contact email address. */
        email?: string;
        /** Corporate website URL. */
        websiteUrl?: string;
        /** List names to assign to the contact. */
        labelNames?: Array<string>;
        /** Contact stage ID. */
        contactStageId?: string;
        /** Contact location. */
        presentRawAddress?: string;
        /** Primary phone number. */
        directPhone?: string;
        /** Office phone number. */
        corporatePhone?: string;
        /** Mobile phone number. */
        mobilePhone?: string;
        /** Home phone number. */
        homePhone?: string;
        /** Alternative phone number. */
        otherPhone?: string;
        /** Custom field IDs mapped to their values for this workspace. */
        typedCustomFields?: Record<string, unknown>;
        /** Whether to match and update an existing contact. Defaults to false. Supplied fields overwrite matching records; omitted fields remain unchanged. An empty email can clear the existing email. */
        runDedupe?: boolean;
      };
      output: {
        /** The created or matched contact, including its ID. */
        contact: Record<string, unknown>;
        /** The complete Apollo response, including skipped records and upstream metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create an Apollo custom field for contacts, accounts or deals. Credit usage: 0 credits. */
    "apollo.create_custom_field": {
      input: {
        /** Field label. */
        label?: string;
        /** Record type. */
        modality?: "contact" | "account" | "opportunity";
        /** Field value type. */
        type?: "string" | "textarea" | "number" | "date" | "datetime" | "boolean";
        /** Additional field settings. */
        meta?: {
          /** Maximum text length. */
          maxLength?: number;
        };
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create an Apollo deal associated with an optional account. Credit usage: 0 credits. */
    "apollo.create_deal": {
      input: {
        /** Deal name. */
        name: string;
        /** Deal owner user ID. */
        ownerId?: string;
        /** Deal amount in the workspace currency. */
        amount?: number;
        /** Deal stage ID. */
        opportunityStageId?: string;
        /**
         * Expected close date in YYYY-MM-DD format.
         * @format date
         */
        closedDate?: string;
        /** Workspace custom field IDs mapped to their values. */
        typedCustomFields?: Record<string, unknown>;
        /** Associated account ID. */
        accountId?: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        deal: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create an unsent Apollo email draft for a contact or reply to an existing message. Does not send the email. Credit usage: 0 credits. */
    "apollo.create_email_draft": {
      input: Record<string, unknown>;
      output: {
        /** An Apollo record, including additional upstream fields. */
        message: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create a sequence with steps and email variants. Inactive by default. Sending requires approved touches with non-empty bodies. To reassign ownership, call update_sequence after creation. Credit usage: 0 credits. */
    "apollo.create_sequence": {
      input: {
        /** Sequence name. */
        name?: string;
        /** Activate scheduling when true; pause when false. */
        active?: boolean;
        /** Non-empty sending schedule ID from list_email_schedules. */
        emailerScheduleId?: string;
        /** Sequence list names. */
        labelNames?: Array<string>;
        /**
         * Maximum emails per day.
         * @minimum 0
         */
        maxEmailsPerDay?: number;
        /**
         * Days to pause other contacts at the same account after a reply.
         * @minimum 0
         * @maximum 1000
         */
        sameAccountReplyDelayDays?: number;
        /** Sequence folder ID. */
        folderId?: string;
        /** Schedule all steps at exact times instead of relative waits. */
        sequenceByExactDaytime?: boolean;
        /** Finish contacts when they reply. */
        markFinishedIfReply?: boolean;
        /** Finish contacts when they click. */
        markFinishedIfClick?: boolean;
        /** Finish contacts marked interested. */
        markFinishedIfInterested?: boolean;
        /** Pause contacts on out-of-office replies. */
        markPausedIfOoo?: boolean;
        /** Response attribution window in days. */
        daysToWaitBeforeMarkAsResponse?: number;
        /** Create a task after repeated opens. */
        createTaskIfEmailOpen?: boolean;
        /** Open count that triggers task creation. */
        emailOpenTriggerTaskThreshold?: number;
        /**
         * Excluded account stages.
         * @minItems 1
         */
        excludedAccountStageIds?: Array<string>;
        /**
         * Excluded contact stages.
         * @minItems 1
         */
        excludedContactStageIds?: Array<string>;
        /** Ignore Apollo's global bounce list when Apollo permits it. */
        ignoreApolloGlobalEmailBounceList?: boolean;
        /** Sequence ruleset ID. */
        sequenceRulesetId?: string;
        /** Steps in execution order. Use exactDatetime for every step in exact-time mode; otherwise supply waitTime and waitMode. */
        emailerSteps?: Array<{
          /** Apollo step type: auto_email, manual_email, call, action_item or a supported linkedin_step_* task. */
          type?: string;
          /** Wait interval unit. */
          waitMode?: "minute" | "hour" | "day";
          /** Wait interval before this step. */
          waitTime?: number;
          /** Days before skipping an unfinished task. */
          autoSkipInXDays?: number;
          /**
           * Future scheduled time, later than preceding steps.
           * @format date-time
           */
          exactDatetime?: string;
          /** Task priority. */
          priority?: "high" | "medium" | "low";
          /** Step instructions. */
          note?: string;
          /**
           * Daily sending limit for this step.
           * @minimum 0
           */
          maxEmailsPerDay?: number;
          /** Email variants for this step. */
          emailerTouches?: Array<{
            /** Email threading mode. */
            type?: "new_thread" | "reply_to_thread";
            /** Review status; defaults to to_be_reviewed. */
            status?: "approved" | "to_be_reviewed";
            /** Append the sending user's email signature. */
            includeSignature?: boolean;
            /** Template to create or update. */
            emailerTemplate?: {
              /** Existing template ID; supplying it updates that template. */
              id?: string;
              /** Email subject. Supports Apollo template variables. */
              subject?: string;
              /** Email HTML body. Approved touches require a non-empty body. */
              bodyHtml?: string;
            };
            /** Apollo attachment IDs. */
            attachmentIds?: Array<string>;
          }>;
        }>;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Add a step using Apollo's complete-list sequence update API. You must supply every current step and touch to retain in existingSteps; omitted existing steps are removed. Use an empty list only for an empty sequence. Do not use a stale snapshot. Credit usage: 0 credits. */
    "apollo.create_sequence_step": {
      input: {
        /**
         * Sequence ID.
         * @minLength 1
         */
        sequenceId: string;
        /** Complete current step list, including existing step and touch IDs. Order is preserved. */
        existingSteps: Array<{
          /** Existing step ID. Omit to create a new step. */
          id: string;
          /**
           * One-based step position.
           * @minimum 1
           */
          position?: number;
          /** Apollo step type: auto_email, manual_email, call, action_item or a supported linkedin_step_* task. */
          type?: string;
          /** Wait interval unit. */
          waitMode?: "minute" | "hour" | "day";
          /** Wait interval before this step. */
          waitTime?: number;
          /** Days before skipping an unfinished task. */
          autoSkipInXDays?: number;
          /** Email variants to retain, update or add. */
          emailerTouches?: Array<{
            /** Existing touch ID. Omit to create a touch. */
            id?: string;
            /** Review status. */
            status?: "approved" | "to_be_reviewed";
            /** Apollo attachment IDs. */
            attachmentIds?: Array<string>;
            /** Email template content. */
            emailerTemplate?: {
              /** Email subject. Supports Apollo template variables. */
              subject?: string;
              /** Email HTML body. Approved touches require a non-empty body. */
              bodyHtml?: string;
            };
            /** AI email generation instructions. */
            generationOptions?: Array<{
              /** Generation type, for example ai_full_email. */
              type?: string;
              /** Additional generation instructions. */
              additionalPrompt?: string;
              /** Generation signals. */
              signals?: Array<string>;
              /** AI field name. */
              fieldName?: string;
            }>;
            /** AI generation tone. */
            generationTone?: {
              /** Tone name. */
              toneType?: string;
              /** Tone sample text. */
              toneSample?: string;
            };
          }>;
        }>;
        /** New step to append. Do not supply an existing step ID. */
        step: {
          /** Existing step ID. Omit to create a new step. */
          id?: string;
          /**
           * One-based step position.
           * @minimum 1
           */
          position?: number;
          /** Apollo step type: auto_email, manual_email, call, action_item or a supported linkedin_step_* task. */
          type?: string;
          /** Wait interval unit. */
          waitMode?: "minute" | "hour" | "day";
          /** Wait interval before this step. */
          waitTime?: number;
          /** Days before skipping an unfinished task. */
          autoSkipInXDays?: number;
          /** Email variants to retain, update or add. */
          emailerTouches?: Array<{
            /** Existing touch ID. Omit to create a touch. */
            id?: string;
            /** Review status. */
            status?: "approved" | "to_be_reviewed";
            /** Apollo attachment IDs. */
            attachmentIds?: Array<string>;
            /** Email template content. */
            emailerTemplate?: {
              /** Email subject. Supports Apollo template variables. */
              subject?: string;
              /** Email HTML body. Approved touches require a non-empty body. */
              bodyHtml?: string;
            };
            /** AI email generation instructions. */
            generationOptions?: Array<{
              /** Generation type, for example ai_full_email. */
              type?: string;
              /** Additional generation instructions. */
              additionalPrompt?: string;
              /** Generation signals. */
              signals?: Array<string>;
              /** AI field name. */
              fieldName?: string;
            }>;
            /** AI generation tone. */
            generationTone?: {
              /** Tone name. */
              toneType?: string;
              /** Tone sample text. */
              toneSample?: string;
            };
          }>;
        };
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Create an Apollo task for a contact and owner. Credit usage: 0 credits. */
    "apollo.create_task": {
      input: {
        /** Task owner user ID. */
        userId: string;
        /** Contact receiving the task action. */
        contactId: string;
        /** Task type. */
        type: "call" | "outreach_manual_email" | "linkedin_step_connect" | "linkedin_step_message" | "linkedin_step_view_profile" | "linkedin_step_interact_post" | "action_item";
        /** Task priority; Apollo defaults to medium. */
        priority?: "high" | "medium" | "low";
        /** Task status; use scheduled for future tasks. */
        status: string;
        /**
         * Task due time including its timezone.
         * @format date-time
         */
        dueAt: string;
        /** Task title. */
        title?: string;
        /** Task instructions or notes. */
        note?: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        task: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Deactivate an Apollo sequence and stop its scheduled outreach. Credit usage: 0 credits. */
    "apollo.deactivate_sequence": {
      input: {
        /**
         * Apollo sequence ID.
         * @minLength 1
         */
        sequenceId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Enrich an Apollo organization by domain, name, website or LinkedIn URL. Consumes 1 credit per company. */
    "apollo.enrich_organization": {
      input: {
        /**
         * Company domain without www or a URL scheme.
         * @minLength 1
         */
        domain?: string;
        /**
         * Company LinkedIn URL.
         * @minLength 1
         */
        linkedinUrl?: string;
        /**
         * Company name.
         * @minLength 1
         */
        name?: string;
        /**
         * Full company website URL.
         * @minLength 1
         */
        website?: string;
      };
      output: {
        /** The enriched Apollo organization object. */
        organization: Record<string, unknown>;
      };
    };
    /** Enrich a person by matching identifiers. Consumes Apollo credits based on requested data. Phone and waterfall results may be asynchronous; use requestId with get_enrichment_result. */
    "apollo.enrich_person": {
      input: {
        /**
         * The Apollo person identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The person's email address.
         * @format email
         */
        email?: string;
        /**
         * The hashed email used for Apollo person matching.
         * @minLength 1
         */
        hashedEmail?: string;
        /**
         * The LinkedIn profile URL used for Apollo person matching.
         * @minLength 1
         */
        linkedinUrl?: string;
        /**
         * The full name used for Apollo person matching.
         * @minLength 1
         */
        name?: string;
        /**
         * The first name used for Apollo person matching.
         * @minLength 1
         */
        firstName?: string;
        /**
         * The last name used for Apollo person matching.
         * @minLength 1
         */
        lastName?: string;
        /**
         * The organization name paired with name-based person matching.
         * @minLength 1
         */
        organizationName?: string;
        /**
         * The bare organization domain paired with person matching.
         * @minLength 1
         */
        domain?: string;
        /** Reveal personal email data when available; may consume additional credits. */
        revealPersonalEmails?: boolean;
        /** Request phone enrichment; may consume additional credits and complete asynchronously. */
        revealPhoneNumber?: boolean;
        /** Enable asynchronous waterfall email enrichment; consumes credits. */
        runWaterfallEmail?: boolean;
        /** Enable asynchronous waterfall phone enrichment; consumes credits. */
        runWaterfallPhone?: boolean;
        /** Public HTTPS URL where Apollo delivers enrichment results. Omit for polling. */
        webhookUrl?: string;
        /** Retrieve results by polling instead of webhook. Defaults to true for async enrichment without webhookUrl. Cannot be true with webhookUrl. */
        pollOnly?: boolean;
      };
      output: {
        /** The enriched Apollo person object. */
        person: Record<string, unknown>;
        /** Exact asynchronous enrichment request ID string. */
        requestId?: string;
        /** Complete enrichment response, including phone and waterfall metadata. */
        raw?: Record<string, unknown>;
      };
    };
    /** Start a conversation export for a UTC time range and notify a workspace member by email. Retrieve the file URL with get_conversation_export. Credit usage: 1 credit per exported conversation with AI insights, otherwise 0; charges accumulate across conversations. */
    "apollo.export_conversations": {
      input: {
        /**
         * Start time, earlier than endTime.
         * @format date-time
         */
        startTime: string;
        /**
         * End time, later than startTime.
         * @format date-time
         */
        endTime: string;
        /**
         * Workspace member to notify when ready.
         * @format email
         */
        email: string;
      };
      output: {
        /** Export ID used to retrieve the result. */
        exportId: string;
        /** Apollo export URL when supplied. */
        exportUrl?: string;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve a saved Apollo account by ID. Credit usage: 0 credits. */
    "apollo.get_account": {
      input: {
        /**
         * Saved account ID, not a global organization ID.
         * @minLength 1
         */
        accountId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        account: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve Apollo API usage statistics for the current team and key. */
    "apollo.get_api_usage_stats": {
      input: Record<string, never>;
      output: {
        /** The normalized Apollo usage stats payload. */
        usage: {
          /** The Apollo team identifier. */
          teamId?: string;
          /** The normalized Apollo credit usage summary. */
          credits: {
            /** The number of credits already used. */
            used?: number;
            /** The credit limit for the current usage period. */
            limit?: number;
            /** The number of credits remaining in the current usage period. */
            remaining?: number;
          };
          /** The Apollo per-endpoint usage summary. */
          endpoints: Array<Record<string, unknown>>;
          /** The start timestamp of the current usage period. */
          usagePeriodStart?: string;
          /** The end timestamp of the current usage period. */
          usagePeriodEnd?: string;
          /** The raw Apollo usage stats payload. */
          raw: Record<string, unknown>;
        };
      };
    };
    /** Get a saved Apollo contact by ID. Credit usage: 0 credits. */
    "apollo.get_contact": {
      input: {
        /**
         * Saved contact ID.
         * @minLength 1
         */
        contactId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        contact: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Get an Apollo conversation, transcript, participants and recording metadata. Credit usage: 1 credit if the conversation has AI insights, otherwise 0. */
    "apollo.get_conversation": {
      input: {
        /**
         * Conversation ID.
         * @minLength 1
         */
        conversationId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        conversation: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Get the signed download URL for an Apollo conversation export. A 404 means not found or access denied and is not treated as a pending export. Credit usage: 0 credits. */
    "apollo.get_conversation_export": {
      input: {
        /**
         * Export ID returned by export_conversations.
         * @minLength 1
         */
        exportId: string;
      };
      output: {
        /** Signed URL to the exported file. */
        downloadUrl: string;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Get Apollo credit balances and current billing cycle. Credit usage: 0 credits. */
    "apollo.get_credit_usage_stats": {
      input: Record<string, never>;
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        usage: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Get the authenticated Apollo user and optional credit balances. Credit usage: 0 credits. */
    "apollo.get_current_user_profile": {
      input: {
        /** Include credit balances. */
        includeCreditUsage?: boolean;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        user: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve an Apollo deal. Credit usage: 0 credits. */
    "apollo.get_deal": {
      input: {
        /**
         * Apollo deal ID.
         * @minLength 1
         */
        dealId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        deal: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve content and open/click activity for an Apollo outreach email. Credit usage: 0 credits. */
    "apollo.get_email_activities": {
      input: {
        /**
         * Apollo email message ID.
         * @minLength 1
         */
        messageId: string;
      };
      output: {
        /** Email engagement events. */
        activities: Array<Record<string, unknown>>;
        /** An Apollo record, including additional upstream fields. */
        message?: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Get the contents of up to 10 Apollo emails. Credit usage: 0 credits. */
    "apollo.get_email_content": {
      input: {
        /**
         * Email message IDs.
         * @minItems 1
         * @maxItems 10
         */
        messageIds: Array<string>;
        /** Requested body format. */
        bodyFormat?: "plain" | "html";
      };
      output: {
        /** The returned Apollo records. */
        messages: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Check asynchronous email sending status. Credit usage: 0 credits. */
    "apollo.get_email_send_status": {
      input: {
        /**
         * Apollo email message ID.
         * @minLength 1
         */
        messageId: string;
      };
      output: {
        /**
         * Apollo email message ID.
         * @minLength 1
         */
        messageId: string;
        /** Apollo delivery status; completed means delivered and failed means sending failed. */
        status: string;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve asynchronous enrichment results using the exact request ID string. RESULT_PENDING errors or an in_progress webhook status without a result mean processing; unknown or expired IDs remain errors. */
    "apollo.get_enrichment_result": {
      input: {
        /**
         * Exact requestId string from the enrichment response.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /** Normalized processing state. */
        status: "running" | "succeeded";
        /** The complete Apollo response, including partial results and processing metadata. */
        result?: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw?: Record<string, unknown>;
      };
    };
    /** List Apollo lists and their labels. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.get_labels": {
      input: Record<string, never>;
      output: {
        /** All returned lists. */
        labels: Array<Record<string, unknown>>;
      };
    };
    /** Get complete company information by Apollo organization ID. Consumes 1 credit per company. */
    "apollo.get_organization": {
      input: {
        /**
         * Apollo organization ID.
         * @minLength 1
         */
        organizationId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        organization: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List one page of an organization's job postings. Consumes 1 Apollo credit per page. If no pagination metadata is returned, continue with page until an empty page. */
    "apollo.get_organization_job_postings": {
      input: {
        /**
         * Apollo organization ID.
         * @minLength 1
         */
        organizationId: string;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        jobPostings: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve an Apollo task. Credit usage: 0 credits. */
    "apollo.get_task": {
      input: {
        /**
         * Apollo task ID.
         * @minLength 1
         */
        taskId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        task: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List workspace custom field definitions and their types. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.get_typed_custom_fields": {
      input: Record<string, never>;
      output: {
        /** The returned Apollo records. */
        customFields: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Find an Apollo workspace user by ID by paging through the official user list. Credit usage: 0 credits; may issue multiple API calls. */
    "apollo.get_user": {
      input: {
        /**
         * Workspace user ID.
         * @minLength 1
         */
        userId: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        user: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List available Apollo account stages. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.list_account_stages": {
      input: Record<string, never>;
      output: {
        /** The returned Apollo records. */
        accountStages: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List Apollo contact stages. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.list_contact_stages": {
      input: Record<string, never>;
      output: {
        /** The returned Apollo records. */
        contactStages: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo deals and return one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.list_deals": {
      input: {
        /** Keywords matching deal and account names. */
        name?: string;
        /**
         * Account IDs.
         * @minItems 1
         */
        accountIds?: Array<string>;
        /**
         * Deal owner IDs.
         * @minItems 1
         */
        ownerIds?: Array<string>;
        /**
         * Included deal stages.
         * @minItems 1
         */
        stageIds?: Array<string>;
        /**
         * Excluded deal stages.
         * @minItems 1
         */
        excludedStageIds?: Array<string>;
        /**
         * Deal pipeline IDs.
         * @minItems 1
         */
        pipelineIds?: Array<string>;
        /** Filter closed or open deals; omit for both. */
        isClosed?: boolean;
        /** Minimum amount in workspace currency. */
        amountMin?: number;
        /** Maximum amount in workspace currency. */
        amountMax?: number;
        /**
         * Earliest close date.
         * @format date
         */
        closeDateMin?: string;
        /**
         * Latest close date.
         * @format date
         */
        closeDateMax?: string;
        /**
         * Earliest creation date.
         * @format date
         */
        createdDateMin?: string;
        /**
         * Latest creation date.
         * @format date
         */
        createdDateMax?: string;
        /**
         * Earliest update date.
         * @format date
         */
        updatedDateMin?: string;
        /**
         * Latest update date.
         * @format date
         */
        updatedDateMax?: string;
        /** Sort field. */
        sortByField?: "opportunity_created_at" | "opportunity_updated_at" | "opportunity_close_date" | "amount" | "is_closed" | "is_won";
        /** Sort ascending. */
        sortAscending?: boolean;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page, at most 100.
         * @minimum 1
         * @maximum 100
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        deals: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List linked sending mailboxes to select an email account ID for sequence enrollment. This endpoint is not paginated. */
    "apollo.list_email_accounts": {
      input: Record<string, never>;
      output: {
        /** Linked sending mailboxes without credential fields. */
        emailAccounts: Array<{
          /** Apollo email account ID. */
          id: string;
          /** Owning user ID. */
          userId?: string;
          /** Sender email address. */
          email?: string;
          /** Whether the mailbox is active. */
          active?: boolean;
          /** Mailbox provider type. */
          type?: string;
        }>;
      };
    };
    /** List sending schedules for sequence creation and updates. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.list_email_schedules": {
      input: Record<string, never>;
      output: {
        /** The returned Apollo records. */
        emailSchedules: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List Apollo system, custom or CRM-synced fields. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.list_fields": {
      input: {
        /** Field source. */
        source?: "system" | "custom" | "crm_synced";
      };
      output: {
        /** The returned Apollo records. */
        fields: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List Apollo record notes using skip/limit pagination. Credit usage: 0 credits. */
    "apollo.list_notes": {
      input: Record<string, unknown>;
      output: {
        /** The returned Apollo records. */
        notes: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List Apollo deal stages and pipeline identifiers. This endpoint is not paginated. Credit usage: 0 credits. */
    "apollo.list_opportunity_stages": {
      input: Record<string, never>;
      output: {
        /** The returned Apollo records. */
        stages: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** List Apollo workspace users, one page at a time. Credit usage: 0 credits. */
    "apollo.list_users": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        users: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Query Apollo analytics metrics and dimensions. Metric names and smart reference columns must match https://docs.apollo.io/reference/sync-report-metrics. Uses the current workspace's reporting access. Credit usage: 0 credits. */
    "apollo.query_analytics_report": {
      input: {
        /** Metrics to measure; an empty array returns no metric columns. */
        metrics: Array<{
          /** Built-in metric name or custom_metric_{id}. See Apollo's Metrics and Dimensions Reference. */
          value: string;
          /** Metric-specific date column, for example activity_datetime. */
          smartDatetimeReference: string;
          /** Metric-specific user column, for example user_id. */
          smartUserIdReference: string;
          /** Optional output column label. */
          displayName?: string;
        }>;
        /**
         * Row dimension; empty for flat totals.
         * @maxItems 1
         */
        groupBy?: Array<{
          /** Dimension name, for example smart_user_id. */
          name: string;
          /** Maximum number of dimension values. */
          limit?: number;
        }>;
        /**
         * Column dimension for a pivot table.
         * @maxItems 1
         */
        pivotGroupBy?: Array<{
          /** Dimension name, for example smart_user_id. */
          name: string;
          /** Maximum number of dimension values. */
          limit?: number;
        }>;
        /** Sort by metric value; Apollo applies only the first entry. */
        sorts?: Array<{
          /** Sort ascending. */
          asc: boolean;
          /** Metric to sort by. */
          metric?: {
            /** Built-in metric name or custom_metric_{id}. See Apollo's Metrics and Dimensions Reference. */
            value?: string;
            /** Metric-specific date column, for example activity_datetime. */
            smartDatetimeReference?: string;
            /** Metric-specific user column, for example user_id. */
            smartUserIdReference?: string;
          };
        }>;
        /** Apollo dimension-keyed filters. Keys retain official names, for example smart_user_id or smart_datetime_range. */
        filters?: {
          /** User IDs; current means the authenticated user. */
          smart_user_id?: Array<string>;
          /** Subteam IDs. */
          smart_subteam_id?: Array<string>;
          /** Sequence IDs. */
          emailer_campaign_ids?: Array<string>;
          /** Contact stage IDs. */
          contact_stage_ids?: Array<string>;
          /** Account stage IDs. */
          account_stage_ids?: Array<string>;
          /** Deal stage IDs. */
          opportunity_stage_ids?: Array<string>;
          /** Sender mailbox IDs. */
          email_account_ids?: Array<string>;
          /** Required for custom_range date windows. */
          smart_datetime_range?: {
            /**
             * Inclusive start date.
             * @format date
             */
            min: string;
            /**
             * Inclusive end date.
             * @format date
             */
            max: string;
          };
          [key: string]: unknown;
        };
        /** Include an aggregated totals row. */
        groupByTotalsSelected?: boolean;
        /** Include an aggregated totals column. */
        pivotGroupByTotalsSelected?: boolean;
        /**
         * Report time window.
         * @minItems 1
         * @maxItems 1
         */
        dateRanges: Array<{
          /** Preset, or custom_range with filters.smart_datetime_range. */
          modality: "today" | "yesterday" | "current_week" | "current_month" | "current_quarter" | "current_year" | "last_7_days" | "last_2_weeks" | "last_30_days" | "last_3_months" | "last_6_months" | "last_12_months" | "last_4_quarters" | "last_2_years" | "previous_week" | "previous_month" | "previous_quarter" | "previous_year" | "all_time" | "custom_range";
        }>;
        /**
         * Raw dimension keys to exclude from subsequent result sets.
         * @maxItems 500
         */
        skipGroupByValues?: Array<string>;
        /** Minimum denominator for ratio metrics; defaults to 0. */
        minRatioDenominator?: number;
      };
      output: {
        /** Apollo report data, including buckets or totals. */
        report: unknown;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search saved Apollo accounts and return one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.search_accounts": {
      input: {
        /** Company name keywords. */
        organizationName?: string;
        /**
         * Account stages to include.
         * @minItems 1
         */
        accountStageIds?: Array<string>;
        /**
         * Account lists to include.
         * @minItems 1
         */
        accountLabelIds?: Array<string>;
        /** Apollo account sort field. */
        sortByField?: string;
        /** Whether to sort ascending. */
        sortAscending?: boolean;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        accounts: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo call records and return one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.search_calls": {
      input: {
        /** Earliest call date. */
        dateMin?: string;
        /** Latest call date. */
        dateMax?: string;
        /** Minimum call duration in seconds. */
        durationMin?: number;
        /** Maximum call duration in seconds. */
        durationMax?: number;
        /** Call direction: incoming or outgoing. */
        inbound?: "incoming" | "outgoing";
        /**
         * User IDs.
         * @minItems 1
         */
        userIds?: Array<string>;
        /**
         * Contact list IDs.
         * @minItems 1
         */
        contactLabelIds?: Array<string>;
        /**
         * Call purpose IDs.
         * @minItems 1
         */
        phoneCallPurposeIds?: Array<string>;
        /**
         * Call outcome IDs.
         * @minItems 1
         */
        phoneCallOutcomeIds?: Array<string>;
        /** Call search keywords. */
        keywords?: string;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        calls: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search saved workspace contacts, not the global Apollo people database. Returns one page and Apollo pagination metadata. */
    "apollo.search_contacts": {
      input: {
        /** Keywords matching contact names, roles, employers, or emails. */
        keywords?: string;
        /**
         * Contact stage IDs to include.
         * @minItems 1
         */
        contactStageIds?: Array<string>;
        /**
         * Contact label IDs to include.
         * @minItems 1
         */
        contactLabelIds?: Array<string>;
        /** Field used to sort results. */
        sortByField?: "contact_last_activity_date" | "contact_email_last_opened_at" | "contact_email_last_clicked_at" | "contact_created_at" | "contact_updated_at";
        /** Sort ascending when sortByField is supplied. */
        sortAscending?: boolean;
        /**
         * Page number, starting at 1.
         * @minimum 1
         * @maximum 500
         */
        page?: number;
        /**
         * Records per page, up to 100.
         * @minimum 1
         * @maximum 100
         */
        perPage?: number;
      };
      output: {
        /** Matching saved contacts. */
        contacts: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; empty when omitted upstream. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including skipped records and upstream metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo meetings and dialer conversations. Returns one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.search_conversations": {
      input: {
        /**
         * Page number.
         * @minimum 1
         */
        page?: number;
        /**
         * Maximum number of results to fetch.
         * @minimum 1
         */
        numFetchResult?: number;
        /** Conversation type. */
        conversationType?: "video_conference" | "phone_call";
        /** Account ID. */
        accountId?: string;
        /**
         * Contact IDs.
         * @minItems 1
         */
        contactIds?: Array<string>;
        /**
         * Tag IDs.
         * @minItems 1
         */
        tagIds?: Array<string>;
        /**
         * Tracker IDs.
         * @minItems 1
         */
        trackerIds?: Array<string>;
        /**
         * Organization IDs.
         * @minItems 1
         */
        organizationIds?: Array<string>;
        /** UTC date range. */
        dateRange?: {
          /**
           * Start time.
           * @format date-time
           */
          start?: string;
          /**
           * End time.
           * @format date-time
           */
          end?: string;
        };
        /** Scorecard template ID. */
        scorecardTemplateId?: string;
        /** Maximum scorecard rating. */
        scorecardMaxRating?: number;
        /** Apollo conversation sort field. */
        sortByField?: string;
        /** Restrict results to conversations visible to the specified contacts. */
        enforceContactBoundary?: boolean;
      };
      output: {
        /** The returned Apollo records. */
        conversations: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search company news and return one page with pagination metadata. Consumes 1 Apollo credit per page, with up to 25 results per page. */
    "apollo.search_news_articles": {
      input: {
        /**
         * Apollo organizations to search.
         * @minItems 1
         */
        organizationIds: Array<string>;
        /** Apollo news categories. */
        categories?: Array<string>;
        /**
         * Earliest publication date.
         * @format date
         */
        publishedAfter?: string;
        /**
         * Latest publication date.
         * @format date
         */
        publishedBefore?: string;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * News articles per page, at most 25.
         * @minimum 1
         * @maximum 25
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        articles: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo organizations and return one page with pagination metadata. Consumes 1 Apollo credit per page. */
    "apollo.search_organizations": {
      input: {
        /**
         * The 1-based page number to request.
         * @minimum 1
         * @maximum 500
         */
        page?: number;
        /**
         * The number of records to request per page.
         * @minimum 1
         * @maximum 100
         */
        perPage?: number;
        /**
         * Apollo organization IDs used to scope the search.
         * @minItems 1
         */
        organizationIds?: Array<string>;
        /**
         * The organization name query used for partial company-name matching.
         * @minLength 1
         */
        organizationName?: string;
        /**
         * The organization headquarters locations to include in the search.
         * @minItems 1
         */
        organizationLocations?: Array<string>;
        /**
         * The organization headquarters locations to exclude from the search.
         * @minItems 1
         */
        excludedOrganizationLocations?: Array<string>;
        /**
         * The bare company domains used to restrict the organization search.
         * @minItems 1
         */
        organizationDomains?: Array<string>;
        /**
         * The organization industry or specialization keywords used to refine the search.
         * @minItems 1
         */
        organizationKeywordTags?: Array<string>;
        /**
         * The employee-count ranges expressed as Apollo 'min,max' strings.
         * @minItems 1
         */
        organizationEmployeeRanges?: Array<string>;
        /**
         * The minimum annual revenue, in US dollars, used to refine the organization search.
         * @minimum 0
         */
        organizationRevenueMin?: number;
        /**
         * The maximum annual revenue, in US dollars, used to refine the organization search.
         * @minimum 0
         */
        organizationRevenueMax?: number;
      };
      output: {
        /** The matched Apollo organizations. */
        organizations: Array<Record<string, unknown>>;
        /** The Apollo organization-search pagination metadata. */
        pagination?: Record<string, unknown>;
        /** The Apollo organization-search breadcrumb metadata. */
        breadcrumbs?: Array<Record<string, unknown>>;
      };
    };
    /** Search Apollo outreach emails by status, reply sentiment, sequence and dates. Returns one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.search_outreach_emails": {
      input: {
        /** Delivery and engagement statuses, such as delivered, opened or bounced. */
        messageStats?: Array<string>;
        /** Reply sentiment classes, such as willing_to_meet or not_interested. */
        replyClasses?: Array<string>;
        /**
         * Sending user IDs.
         * @minItems 1
         */
        userIds?: Array<string>;
        /** Apollo mailbox and aliases filter. */
        emailAccountIdAndAliases?: string;
        /**
         * Included sequences.
         * @minItems 1
         */
        sequenceIds?: Array<string>;
        /**
         * Excluded sequences.
         * @minItems 1
         */
        excludedSequenceIds?: Array<string>;
        /** Which email date to filter. */
        dateRangeMode?: "due_at" | "completed_at";
        /**
         * Earliest email date.
         * @format date
         */
        dateMin?: string;
        /**
         * Latest email date.
         * @format date
         */
        dateMax?: string;
        /** Apollo reasons for not sending an email. */
        notSentReasonCds?: Array<string>;
        /** Keywords matching email content. */
        keywords?: string;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        messages: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo people without revealing emails or phone numbers. Credit usage: 0 credits. Returns one page and totalEntries when supplied by Apollo. */
    "apollo.search_people": {
      input: {
        /**
         * The 1-based page number to request.
         * @minimum 1
         * @maximum 500
         */
        page?: number;
        /**
         * The number of records to request per page.
         * @minimum 1
         * @maximum 100
         */
        perPage?: number;
        /**
         * The Apollo keywords string used to refine the people search.
         * @minLength 1
         */
        keywords?: string;
        /**
         * The current job titles to include in the people search.
         * @minItems 1
         */
        personTitles?: Array<string>;
        /** Whether Apollo should include titles similar to the supplied person titles. */
        includeSimilarTitles?: boolean;
        /**
         * The Apollo organization IDs used to scope the people search.
         * @minItems 1
         */
        organizationIds?: Array<string>;
        /**
         * The person locations to include in the search.
         * @minItems 1
         */
        personLocations?: Array<string>;
        /**
         * The person seniority values to include in the search.
         * @minItems 1
         */
        personSeniorities?: Array<string>;
        /**
         * The Apollo contact-email-status values to include.
         * @minItems 1
         */
        contactEmailStatus?: Array<string>;
        /**
         * The organization headquarters locations used to refine the people search.
         * @minItems 1
         */
        organizationLocations?: Array<string>;
        /**
         * The organization domains used to refine the people search.
         * @minItems 1
         */
        organizationDomains?: Array<string>;
        /**
         * The employee-count ranges expressed as Apollo 'min,max' strings.
         * @minItems 1
         */
        organizationEmployeeRanges?: Array<string>;
        /**
         * The minimum annual revenue, in US dollars, used to refine the people search.
         * @minimum 0
         */
        organizationRevenueMin?: number;
        /**
         * The maximum annual revenue, in US dollars, used to refine the people search.
         * @minimum 0
         */
        organizationRevenueMax?: number;
      };
      output: {
        /** The matched Apollo people search results. */
        people: Array<Record<string, unknown>>;
        /** Total matching people reported by Apollo; at most 500 pages are accessible. */
        totalEntries?: number;
        /** The Apollo people-search pagination metadata. */
        pagination?: Record<string, unknown>;
      };
    };
    /** Search existing outreach sequences by name. Returns one page; configure sequence steps in Apollo before enrolling contacts. */
    "apollo.search_sequences": {
      input: {
        /** A partial sequence name to search for. */
        name?: string;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** Matching sequences, including their IDs and sharing metadata. */
        sequences: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; empty when omitted upstream. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including skipped records and upstream metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Search Apollo tasks and return one page with pagination metadata. Credit usage: 0 credits. */
    "apollo.search_tasks": {
      input: {
        /** Apollo task sort field. */
        sortByField?: string;
        /** Apollo task search factors. */
        openFactorNames?: Array<string>;
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Number of records per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** The returned Apollo records. */
        tasks: Array<Record<string, unknown>>;
        /** Apollo pagination metadata; use it to request the next page. */
        pagination: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Queue a draft, scheduled or failed email for immediate sending from the authorized user's mailbox. Success means queued, not delivered. Use get_email_send_status; do not retry blindly after timeouts. Credit usage: 0 credits. */
    "apollo.send_email_now": {
      input: {
        /**
         * Apollo email message ID.
         * @minLength 1
         */
        messageId: string;
        /** Apollo surface attributed to the send request. */
        surface?: string;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        message: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update an Apollo account. Omitted fields remain unchanged. Credit usage: 0 credits. */
    "apollo.update_account": {
      input: {
        /**
         * Account ID.
         * @minLength 1
         */
        accountId: string;
        /** Account name. */
        name?: string;
        /** Company domain without www or a URL scheme. */
        domain?: string;
        /** Apollo workspace user ID to assign as owner. */
        ownerId?: string;
        /** Account stage ID from list_account_stages. */
        accountStageId?: string;
        /** Primary company phone number. */
        phone?: string;
        /** Company address or location. */
        rawAddress?: string;
        /** Workspace custom field IDs mapped to their values. */
        typedCustomFields?: Record<string, unknown>;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        account: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Reassign saved Apollo accounts to a workspace user. Credit usage: 0 credits. */
    "apollo.update_account_ownership": {
      input: {
        /**
         * Account IDs.
         * @minItems 1
         */
        accountIds: Array<string>;
        /**
         * New owner user ID.
         * @minLength 1
         */
        ownerId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update a logged Apollo call. Credit usage: 0 credits. */
    "apollo.update_call_record": {
      input: {
        /**
         * Call record ID.
         * @minLength 1
         */
        callId: string;
        /** Whether the call is logged. */
        logged?: boolean;
        /**
         * Associated user IDs.
         * @minItems 1
         */
        userIds?: Array<string>;
        /** Associated contact ID. */
        contactId?: string;
        /** Associated account ID. */
        accountId?: string;
        /** Called number. */
        toNumber?: string;
        /** Calling number. */
        fromNumber?: string;
        /** Apollo call status. */
        status?: string;
        /** Call start time. */
        startTime?: string;
        /** Call end time. */
        endTime?: string;
        /** Call duration in seconds. */
        duration?: number;
        /** Apollo call purpose ID. */
        phoneCallPurposeId?: string;
        /** Apollo call outcome ID. */
        phoneCallOutcomeId?: string;
        /** Call notes. */
        note?: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update saved contact details. Omitted fields remain unchanged. Credit usage: 0 credits. */
    "apollo.update_contact": {
      input: {
        /**
         * Saved contact ID.
         * @minLength 1
         */
        contactId: string;
        /** Contact first name. */
        firstName?: string;
        /** Contact last name. */
        lastName?: string;
        /** Employer name. */
        organizationName?: string;
        /** Current job title. */
        title?: string;
        /** Existing Apollo account ID. */
        accountId?: string;
        /** Contact email address. */
        email?: string;
        /** Corporate website URL. */
        websiteUrl?: string;
        /** List names to assign to the contact. */
        labelNames?: Array<string>;
        /** Contact stage ID. */
        contactStageId?: string;
        /** Contact location. */
        presentRawAddress?: string;
        /** Primary phone number. */
        directPhone?: string;
        /** Office phone number. */
        corporatePhone?: string;
        /** Mobile phone number. */
        mobilePhone?: string;
        /** Home phone number. */
        homePhone?: string;
        /** Alternative phone number. */
        otherPhone?: string;
        /** Custom field IDs mapped to their values for this workspace. */
        typedCustomFields?: Record<string, unknown>;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        contact: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Reassign contacts to an Apollo workspace user. Credit usage: 0 credits. */
    "apollo.update_contact_ownership": {
      input: {
        /**
         * Contact IDs.
         * @minItems 1
         */
        contactIds: Array<string>;
        /**
         * New owner user ID.
         * @minLength 1
         */
        ownerId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Move saved contacts to an Apollo contact stage. Credit usage: 0 credits. */
    "apollo.update_contact_stage": {
      input: {
        /**
         * Contact IDs.
         * @minItems 1
         */
        contactIds: Array<string>;
        /**
         * New contact stage ID.
         * @minLength 1
         */
        contactStageId: string;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Stop, finish, or remove contacts across selected sequences. Does not delete the contact records. */
    "apollo.update_contact_status_in_sequence": {
      input: {
        /**
         * Sequence IDs to update.
         * @minItems 1
         */
        sequenceIds: Array<string>;
        /**
         * Saved contact IDs to update.
         * @minItems 1
         */
        contactIds: Array<string>;
        /** Whether to mark finished, remove enrollment, or stop progress. */
        mode: "mark_as_finished" | "remove" | "stop";
      };
      output: {
        /** The complete Apollo response, including skipped records and upstream metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update an Apollo deal, its stage, owner and custom fields. Credit usage: 0 credits. */
    "apollo.update_deal": {
      input: {
        /**
         * Apollo deal ID.
         * @minLength 1
         */
        dealId: string;
        /** Deal name. */
        name?: string;
        /** Deal owner user ID. */
        ownerId?: string;
        /** Deal amount in the workspace currency. */
        amount?: number;
        /** Deal stage ID. */
        opportunityStageId?: string;
        /**
         * Expected close date in YYYY-MM-DD format.
         * @format date
         */
        closedDate?: string;
        /** Workspace custom field IDs mapped to their values. */
        typedCustomFields?: Record<string, unknown>;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        deal: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Rename an Apollo list or update its Book of Business setting. Credit usage: 0 credits. */
    "apollo.update_list": {
      input: {
        /**
         * List ID.
         * @minLength 1
         */
        listId: string;
        /** List name; required even when changing Book of Business. */
        name: string;
        /** Whether this list is a Book of Business. */
        bookOfBusiness?: boolean;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        label: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update sequence settings, sharing or the complete step list. Omitted steps in emailerSteps are removed; retain every existing step and touch ID you want to keep. active=false pauses outreach. Credit usage: 0 credits. */
    "apollo.update_sequence": {
      input: {
        /**
         * Apollo sequence ID.
         * @minLength 1
         */
        sequenceId: string;
        /** Sequence name. */
        name?: string;
        /** Activate scheduling when true; pause when false. */
        active?: boolean;
        /** Non-empty sending schedule ID from list_email_schedules. */
        emailerScheduleId?: string;
        /** Sequence list names. */
        labelNames?: Array<string>;
        /**
         * Maximum emails per day.
         * @minimum 0
         */
        maxEmailsPerDay?: number;
        /**
         * Days to pause other contacts at the same account after a reply.
         * @minimum 0
         * @maximum 1000
         */
        sameAccountReplyDelayDays?: number;
        /** Sequence creation type. */
        creationType?: "draft" | "new" | "ai_assistant";
        /** New owner user ID. */
        userId?: string;
        /** Comma-separated CC addresses. */
        ccEmails?: string;
        /** Comma-separated BCC addresses. */
        bccEmails?: string;
        /** Sequence sharing. Access changes require a suitable Apollo plan. */
        sharingPermission?: {
          /** Who can see the sequence. */
          visibility?: "restricted" | "everyone";
          /** Granted access. */
          accessType?: "can_view" | "can_edit" | "full_access";
          /** New shares. */
          addedSharingAccesses?: Array<{
            /** Apollo user, team or subteam ID. */
            userOrTeamId?: string;
            /** Granted access. */
            accessType?: "can_view" | "can_edit" | "full_access";
            /** Recipient kind. */
            userOrTeamType?: "user" | "team" | "subteam";
          }>;
          /** Shares to update. */
          updatedSharingAccesses?: Array<{
            /** Apollo user, team or subteam ID. */
            userOrTeamId?: string;
            /** Granted access. */
            accessType?: "can_view" | "can_edit" | "full_access";
          }>;
          /** Shares to remove. */
          deletedSharingAccesses?: Array<{
            /** Apollo user, team or subteam ID. */
            userOrTeamId?: string;
          }>;
        };
        /** Complete ordered step list; omitted existing steps are removed. */
        emailerSteps?: Array<{
          /** Existing step ID. Omit to create a new step. */
          id?: string;
          /**
           * One-based step position.
           * @minimum 1
           */
          position?: number;
          /** Apollo step type: auto_email, manual_email, call, action_item or a supported linkedin_step_* task. */
          type?: string;
          /** Wait interval unit. */
          waitMode?: "minute" | "hour" | "day";
          /** Wait interval before this step. */
          waitTime?: number;
          /** Days before skipping an unfinished task. */
          autoSkipInXDays?: number;
          /** Email variants to retain, update or add. */
          emailerTouches?: Array<{
            /** Existing touch ID. Omit to create a touch. */
            id?: string;
            /** Review status. */
            status?: "approved" | "to_be_reviewed";
            /** Apollo attachment IDs. */
            attachmentIds?: Array<string>;
            /** Email template content. */
            emailerTemplate?: {
              /** Email subject. Supports Apollo template variables. */
              subject?: string;
              /** Email HTML body. Approved touches require a non-empty body. */
              bodyHtml?: string;
            };
            /** AI email generation instructions. */
            generationOptions?: Array<{
              /** Generation type, for example ai_full_email. */
              type?: string;
              /** Additional generation instructions. */
              additionalPrompt?: string;
              /** Generation signals. */
              signals?: Array<string>;
              /** AI field name. */
              fieldName?: string;
            }>;
            /** AI generation tone. */
            generationTone?: {
              /** Tone name. */
              toneType?: string;
              /** Tone sample text. */
              toneSample?: string;
            };
          }>;
        }>;
      };
      output: {
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
    /** Update an Apollo task. For scheduled tasks, Apollo resets omitted priority to medium and creatorId to the acting user. Use complete_task to finish a task. Credit usage: 0 credits. */
    "apollo.update_task": {
      input: {
        /**
         * Apollo task ID.
         * @minLength 1
         */
        taskId: string;
        /** Task owner user ID. */
        userId?: string;
        /** Contact receiving the task action. */
        contactId?: string;
        /** Task type. */
        type?: "call" | "outreach_manual_email" | "linkedin_step_connect" | "linkedin_step_message" | "linkedin_step_view_profile" | "linkedin_step_interact_post" | "action_item";
        /** Task priority; Apollo defaults to medium. */
        priority?: "high" | "medium" | "low";
        /** Task status; use scheduled for future tasks. */
        status?: string;
        /**
         * Task due time including its timezone.
         * @format date-time
         */
        dueAt?: string;
        /** Task title. */
        title?: string;
        /** Task instructions or notes. */
        note?: string;
        /** Creator ID to retain or assign for a scheduled task. */
        creatorId?: string;
        /** Numeric-coded priority for completed or skipped tasks. */
        priorityCd?: unknown;
        /** Call talking points for a scheduled task. */
        callScript?: string;
        /** Team-defined relevant field names. */
        relevantFields?: Array<string>;
      };
      output: {
        /** An Apollo record, including additional upstream fields. */
        task: Record<string, unknown>;
        /** The complete Apollo response, including partial results and processing metadata. */
        raw: Record<string, unknown>;
      };
    };
  }
}
