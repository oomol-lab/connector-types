import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add an OOMOL user to the current team with the member role. */
    "oomol_console.add_member": {
      input: {
        /**
         * The exact OOMOL user identifier to add.
         * @minLength 1
         * @pattern \S
         */
        userId: string;
      };
      output: {
        /** Whether the member was added successfully. */
        added: true;
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /**
         * The OOMOL user identifier that was added.
         * @minLength 1
         * @pattern \S
         */
        userId: string;
        /** The role assigned to the new team member. */
        role: "member";
      };
    };
    /** Grant the current team access to an entire registry package, including its private skills. Requires package access and team write permission. Does not make the package public or install it locally. */
    "oomol_console.add_skill_package_to_team": {
      input: {
        /**
         * The exact registry package name, such as @scope/name, without a version or share ID.
         * @minLength 1
         * @pattern \S
         */
        packageName: string;
      };
      output: {
        /** Whether the upstream operation succeeded. */
        success: true;
        /**
         * The registry package whose team access changed.
         * @minLength 1
         * @pattern \S
         */
        packageName: string;
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
      };
    };
    /** Create a custom Connection permission group and replace the assignments of its members. */
    "oomol_console.create_connection_permission_group": {
      input: {
        /**
         * The Connector App ID in the current OOMOL team.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
        /**
         * The exact revision returned by list_connection_permission_groups.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /**
         * The permission group display name.
         * @minLength 1
         * @pattern \S
         */
        name: string;
        /** The complete member set that should belong to the permission group after this mutation. */
        memberIds: Array<string>;
        /** The action permission assigned by a permission group. */
        actionPermission: {
          /** Allow every provider action. */
          mode: "all";
        } | {
          /** Deny every provider action. */
          mode: "none";
        } | {
          /** Allow only selected provider actions. */
          mode: "selected";
          /**
           * The exact provider action names allowed by the permission group.
           * @minItems 1
           */
          actionNames: Array<string>;
        };
        /** The independent Trigger permission for this group. */
        triggerPermission?: {
          /** Allow every Trigger. */
          mode: "all";
        } | {
          /** Deny every Trigger. */
          mode: "none";
        } | {
          /** Allow selected Triggers. */
          mode: "selected";
          /**
           * The full Trigger IDs allowed by this group.
           * @minItems 1
           */
          triggerIds: Array<string>;
        };
      };
      output: {
        /** A manageable Connection in the current OOMOL team. */
        connection: {
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        };
        /**
         * The ETag revision required by subsequent permission-group mutations.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The non-deletable default permission group. */
        defaultGroup: {
          /** The permission group kind. */
          kind: "default";
          /** The stable default permission group name. */
          name: "Default permission group";
          /** The members covered by the default permission group. */
          memberScope: "all";
          /** Whether the default permission group can be deleted. */
          deletable: false;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        };
        /** The custom permission groups for the Connection. */
        groups: Array<{
          /** The permission group kind. */
          kind: "custom";
          /**
           * The stable permission group identifier.
           * @minLength 1
           * @pattern \S
           */
          groupId: string;
          /**
           * The permission group display name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The current-team member identifiers assigned to this permission group. */
          memberIds: Array<string>;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        }>;
        /** The members of the current OOMOL team. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
        /** The provider actions available when configuring permission groups. */
        availableActions: Array<{
          /**
           * The provider action name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The provider action description. */
          description: string;
          /** The provider action operation type. */
          operationType: "read" | "write" | "destructive";
          /** Whether this action can be selected individually. */
          configurable: boolean;
        }>;
        /**
         * The created permission group identifier.
         * @minLength 1
         * @pattern \S
         */
        createdGroupId: string;
      };
    };
    /** Delete a custom Connection permission group so its members return to the default group. */
    "oomol_console.delete_connection_permission_group": {
      input: {
        /**
         * The Connector App ID in the current OOMOL team.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
        /**
         * The exact revision returned by list_connection_permission_groups.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /**
         * The permission group identifier to delete.
         * @minLength 1
         * @pattern \S
         */
        groupId: string;
      };
      output: {
        /** A manageable Connection in the current OOMOL team. */
        connection: {
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        };
        /**
         * The ETag revision required by subsequent permission-group mutations.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The non-deletable default permission group. */
        defaultGroup: {
          /** The permission group kind. */
          kind: "default";
          /** The stable default permission group name. */
          name: "Default permission group";
          /** The members covered by the default permission group. */
          memberScope: "all";
          /** Whether the default permission group can be deleted. */
          deletable: false;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        };
        /** The custom permission groups for the Connection. */
        groups: Array<{
          /** The permission group kind. */
          kind: "custom";
          /**
           * The stable permission group identifier.
           * @minLength 1
           * @pattern \S
           */
          groupId: string;
          /**
           * The permission group display name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The current-team member identifiers assigned to this permission group. */
          memberIds: Array<string>;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        }>;
        /** The members of the current OOMOL team. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
        /** The provider actions available when configuring permission groups. */
        availableActions: Array<{
          /**
           * The provider action name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The provider action description. */
          description: string;
          /** The provider action operation type. */
          operationType: "read" | "write" | "destructive";
          /** Whether this action can be selected individually. */
          configurable: boolean;
        }>;
        /**
         * The deleted permission group identifier.
         * @minLength 1
         * @pattern \S
         */
        deletedGroupId: string;
        /** The members returned to the default permission group. */
        affectedMemberIds: Array<string>;
      };
    };
    /** Return every available balance lot owned by the current OOMOL team creator. User-facing amounts are in *Points fields (1 raw internal credit = 200 points); present *Points directly to users without multiplying again. *Credit and deficit fields are raw internal settlement credits. This account balance may be shared by multiple teams. */
    "oomol_console.get_balance": {
      input: Record<string, never>;
      output: {
        /** The billing scope represented by this result. */
        scope: "account";
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /**
         * The current team creator whose account holds the balance.
         * @minLength 1
         * @pattern \S
         */
        balanceOwnerUserId: string;
        /** The fixed conversion factor from raw internal credits to user-facing display points (200 points per credit). */
        displayPointsPerCredit: 200;
        /** All available balance lots across every upstream page. */
        items: Array<{
          /**
           * The balance lot identifier.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** The source type that created the balance lot. */
          sourceType: string;
          /** The service scope that can consume the balance lot. */
          serviceScope: string;
          /** The payment amount associated with the lot. */
          paymentAmount: number | null;
          /** The payment currency associated with the lot. */
          currency: string | null;
          /** The remaining raw internal settlement credit as an exact decimal string (1 credit = 200 user-facing points; use currentPoints for user-facing display). */
          currentCredit: string;
          /** The remaining user-facing balance in display points as an exact decimal string (currentCredit * 200). Present this value directly to users without multiplying again. */
          currentPoints: string;
          /** The original raw internal settlement credit as an exact decimal string (1 credit = 200 user-facing points; use originalPoints for user-facing display). */
          originalCredit: string;
          /** The original user-facing balance in display points as an exact decimal string (originalCredit * 200). Present this value directly to users without multiplying again. */
          originalPoints: string;
          /** Whether the balance lot is currently available. */
          available: boolean;
          /** The billing order number associated with the lot. */
          orderNumber: string | null;
          /** The promotional code associated with the lot. */
          promoCode: string | null;
          /** The expiration timestamp in milliseconds. */
          expiresAt: number | null;
          /** The creation timestamp in milliseconds. */
          createdAt: number;
        }>;
        /** The next page token, always null after full aggregation. */
        nextToken: string | null;
        /** The aggregate credit totals returned by OOMOL Insight. */
        total: {
          /** The original aggregate raw internal credit as an exact decimal string (1 credit = 200 user-facing points; use originalPoints for display). */
          originalCredit: string;
          /** The original aggregate user-facing balance in display points as an exact decimal string (originalCredit * 200). */
          originalPoints: string;
          /** The remaining aggregate raw internal credit as an exact decimal string (1 credit = 200 user-facing points; use currentPoints for display). */
          currentCredit: string;
          /** The remaining aggregate user-facing balance in display points as an exact decimal string (currentCredit * 200). */
          currentPoints: string;
        } | null;
        /** The account deficit in raw internal credits as an exact decimal string (1 credit = 200 user-facing points; use deficitPoints for display). */
        deficit: string | null;
        /** The account deficit in user-facing display points as an exact decimal string (deficit * 200). */
        deficitPoints: string | null;
      };
    };
    /** Return current-team billing and usage metrics together with the team creator account balance. User-facing amounts are in *Points fields (1 raw internal credit = 200 points); present *Points directly to users without multiplying again. *Credit and deficit fields are raw internal settlement credits. */
    "oomol_console.get_billing_summary": {
      input: {
        /**
         * The number of trailing days to include.
         * @minimum 1
         * @maximum 90
         * @default 30
         */
        days: number;
        /**
         * The UTC offset in whole hours used for daily boundaries.
         * @minimum -12
         * @maximum 14
         * @default 0
         */
        utcOffset: number;
      };
      output: {
        /** The billing scope represented by this result. */
        scope: "team";
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /**
         * The current team creator whose account holds the balance.
         * @minLength 1
         * @pattern \S
         */
        balanceOwnerUserId: string;
        /** The fixed conversion factor from raw internal credits to user-facing display points (200 points per credit). */
        displayPointsPerCredit: 200;
        /** The requested billing summary period. */
        period: {
          /** The number of trailing days included in the summary. */
          days: number;
          /** The period start timestamp in milliseconds. */
          startTime: number;
          /** The period end timestamp in milliseconds. */
          endTime: number;
          /** The UTC offset used for daily boundaries. */
          utcOffset: number;
        };
        /** The remaining GENERAL raw internal credit as an exact decimal string (1 credit = 200 user-facing points; use generalBalancePoints for display). */
        generalBalanceCredit: string;
        /** The remaining GENERAL user-facing balance in display points as an exact decimal string (generalBalanceCredit * 200). */
        generalBalancePoints: string;
        /** The remaining non-general visible allowance in raw internal credits as an exact decimal string (1 credit = 200 user-facing points; use scopedAllowancePoints for display). */
        scopedAllowanceCredit: string;
        /** The remaining non-general visible allowance in user-facing display points as an exact decimal string (scopedAllowanceCredit * 200). */
        scopedAllowancePoints: string;
        /** The account deficit in raw internal credits as an exact decimal string (1 credit = 200 user-facing points; use deficitPoints for display). */
        deficit: string | null;
        /** The account deficit in user-facing display points as an exact decimal string (deficit * 200). */
        deficitPoints: string | null;
        /** The raw internal credit spent during the period as an exact decimal string (1 credit = 200 user-facing points; use spentPoints for display). */
        spentCredit: string;
        /** The user-facing display points spent during the period as an exact decimal string (spentCredit * 200). */
        spentPoints: string;
        /**
         * The number of metered events during the period.
         * @minimum 0
         */
        meteredEvents: number;
      };
    };
    /** Return the current OOMOL team scope and authenticated principal. */
    "oomol_console.get_current_scope": {
      input: Record<string, never>;
      output: {
        /** The current team scope. */
        scope: {
          /** The execution scope kind. */
          kind: "team";
          /** A team visible to the authenticated OOMOL principal. */
          team: {
            /**
             * The OOMOL team identifier.
             * @minLength 1
             * @pattern \S
             */
            id: string;
            /** The team display name. */
            name: string;
            /** The team avatar URL. */
            avatar?: string;
            /** The user identifier of the team creator. */
            creatorUserId?: string;
            /** The current team status. */
            status?: "normal" | "paused";
            /** The role held by the principal in the team. */
            role?: "creator" | "admin" | "member" | "guest";
            /** Whether the authenticated principal can modify the team. */
            writable?: boolean;
            /** Whether OOMOL created the team as the account's default team. */
            systemCreated?: boolean;
          };
        };
        /** The principal authenticated for the current action execution. */
        principal: {
          /** The authenticated OOMOL principal type. */
          kind: "user" | "service_account" | "team_token";
          /** The user or service-account identifier when one is available. */
          id?: string;
        };
      };
    };
    /** Return metadata and member counts for the current OOMOL team. */
    "oomol_console.get_team_summary": {
      input: Record<string, never>;
      output: {
        /** A team visible to the authenticated OOMOL principal. */
        team: {
          /**
           * The OOMOL team identifier.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** The team display name. */
          name: string;
          /** The team avatar URL. */
          avatar?: string;
          /** The user identifier of the team creator. */
          creatorUserId?: string;
          /** The current team status. */
          status?: "normal" | "paused";
          /** The role held by the principal in the team. */
          role?: "creator" | "admin" | "member" | "guest";
          /** Whether the authenticated principal can modify the team. */
          writable?: boolean;
          /** Whether OOMOL created the team as the account's default team. */
          systemCreated?: boolean;
        };
        /** Derived counts for members of the current team. */
        members: {
          /**
           * The total number of team members.
           * @minimum 0
           */
          total: number;
          /**
           * The number of active team members.
           * @minimum 0
           */
          active: number;
          /**
           * The number of disabled team members.
           * @minimum 0
           */
          disabled: number;
          /**
           * The number of user members.
           * @minimum 0
           */
          users: number;
          /**
           * The number of service-account members.
           * @minimum 0
           */
          serviceAccounts: number;
        };
      };
    };
    /** Return the current OOMOL team daily usage breakdown by source and subject. */
    "oomol_console.get_usage_breakdown": {
      input: {
        /**
         * The number of trailing days to include.
         * @minimum 1
         * @maximum 90
         * @default 30
         */
        days: number;
        /**
         * The UTC offset in whole hours used for daily boundaries.
         * @minimum -12
         * @maximum 14
         * @default 0
         */
        utcOffset: number;
      };
      output: {
        /** The usage scope represented by this result. */
        scope: "team";
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /** The effective time range used by OOMOL Insight. */
        effectiveRange: {
          /** The inclusive range start timestamp in milliseconds. */
          startTime: number;
          /** The exclusive range end timestamp in milliseconds. */
          endTime: number;
        };
        /** The timestamp through which metering data is complete. */
        dataAsOf: number;
        /** The time granularity of the returned series. */
        granularity: "daily";
        /** The daily metering series. */
        items: Array<{
          /** The start timestamp of the data point in milliseconds. */
          time: number;
          /** The metering source represented by the data point. */
          source?: string;
          /** The metering subject represented by the data point. */
          subject?: string;
          /** The total usage reported for the data point. */
          totalUsage?: string;
          /**
           * The number of metering events in the data point.
           * @minimum 0
           */
          eventCount: number;
        }>;
        /** The metering total across all returned sources. */
        total: {
          /**
           * The total number of metering events.
           * @minimum 0
           */
          eventCount: number;
        };
        /** Metering event totals keyed by source. */
        sourceTotals: Record<string, {
            /**
             * The number of metering events for the source.
             * @minimum 0
             */
            eventCount: number;
          }>;
        /** Metering totals keyed first by source and then by subject. */
        subjectTotals: Record<string, Record<string, {
              /** The total usage reported for the subject. */
              totalUsage: string;
              /**
               * The number of metering events reported for the subject.
               * @minimum 0
               */
              eventCount: number;
            }>>;
      };
    };
    /** List itemized billing debit logs for the current OOMOL team within a time window of up to 31 days (within the last 365 days). Supports pagination and optional filtering by member, source, subject, sourceType, or serviceScope. User-facing amounts are in *Points fields (1 raw internal credit = 200 points); present *Points directly without multiplying again. A page may contain fewer than 100 entries due to upstream root-attribution filtering, so a partial page does not mean the end; upstream Insight returns no separate hasMore/cursor flag. */
    "oomol_console.list_billing_logs": {
      input: {
        /**
         * The number of days in the window (1 to 31). Defaults to 30 when startTime is omitted; when only startTime is provided without days, queries from startTime until now; cannot be combined with both startTime and endTime.
         * @minimum 1
         * @maximum 31
         */
        days?: number;
        /**
         * Optional inclusive window start timestamp in milliseconds.
         * @exclusiveMinimum 0
         */
        startTime?: number;
        /**
         * Optional exclusive window end timestamp in milliseconds.
         * @exclusiveMinimum 0
         */
        endTime?: number;
        /**
         * The 1-based page number to fetch (up to 100 entries per page).
         * @minimum 1
         * @default 1
         */
        page: number;
        /**
         * Optional team member UUID filter; omit to query the whole team.
         * @minLength 1
         * @pattern \S
         */
        actorId?: string;
        /**
         * Optional billing source filter.
         * @minLength 1
         * @pattern \S
         */
        source?: string;
        /**
         * Optional billing subject filter; requires source to be specified.
         * @minLength 1
         * @pattern \S
         */
        subject?: string;
        /**
         * Optional funding source type filter.
         * @minLength 1
         * @pattern \S
         */
        sourceType?: string;
        /**
         * Optional service scope filter.
         * @minLength 1
         * @pattern \S
         */
        serviceScope?: string;
      };
      output: {
        /** The billing log scope represented by this result. */
        scope: "team";
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /** The fixed conversion factor from raw internal credits to user-facing display points (200 points per credit). */
        displayPointsPerCredit: 200;
        /** The time range queried in OOMOL Insight. */
        period: {
          /** The inclusive window start timestamp in milliseconds. */
          startTime: number;
          /** The exclusive window end timestamp in milliseconds. */
          endTime: number;
        };
        /**
         * The 1-based page number returned.
         * @exclusiveMinimum 0
         */
        page: number;
        /** The itemized billing debit log entries on this page. */
        items: Array<{
          /**
           * The billing event identifier.
           * @minLength 1
           * @pattern \S
           */
          eventId: string;
          /** The team member identifier that triggered the spend, if recorded. */
          actorId: string | null;
          /** The metering and billing source. */
          source: string;
          /** The billed subject under the source. */
          subject: string;
          /** The raw internal settlement credit debited as an exact decimal string (already multiplied by multiplier; 1 credit = 200 user-facing points; use debitPoints for display). */
          debitCredit: string;
          /** The user-facing display points debited as an exact decimal string (debitCredit * 200). Present this value directly to users without multiplying again. */
          debitPoints: string;
          /**
           * The quantity multiplier applied to the event; defaults to 1 when omitted in historical records.
           * @exclusiveMinimum 0
           */
          multiplier: number;
          /** The funding source type (distinguishes paid vs bonus or promotional credits). */
          sourceType: string;
          /** The service scope from which the credit was debited. */
          serviceScope: string;
          /** The event occurrence timestamp in milliseconds. */
          createdAt: number;
        }>;
      };
    };
    /** List current-team Connection execution records visible to the authenticated user or service account. */
    "oomol_console.list_connection_executions": {
      input: {
        /**
         * The Connector App ID shown on the Connection details page.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
        /**
         * Only return executions for this action name.
         * @minLength 1
         * @pattern \S
         */
        action?: string;
        /**
         * The cursor returned by the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
        /**
         * The maximum number of execution records to return.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        limit: number;
        /** Only return executions with this result status. */
        status?: "success" | "error";
      };
      output: {
        /** The execution records visible to the current principal. */
        data: Array<{
          /**
           * The execution identifier.
           * @minLength 1
           * @pattern \S
           */
          executionId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /**
           * The executed action name.
           * @minLength 1
           * @pattern \S
           */
          action: string;
          /** The actor that triggered the execution. */
          actor: string;
          /** The user or service-account identifier that ran the action. */
          userId?: string;
          /** The execution result status. */
          status: "success" | "error";
          /** The normalized execution error code. */
          errorCode: string;
          /** The execution error message. */
          errorMessage: string;
          /** The execution start timestamp. */
          startedAt: string;
          /** The execution finish timestamp. */
          finishedAt: string;
          /** The logged action input after configured redaction. */
          input: unknown;
          /** The summarized action output after configured redaction. */
          outputSummary: string;
        }>;
        /** The cursor for loading the next page. */
        nextCursor?: string;
      };
    };
    /** List the default and custom permission groups for one current-team Connection. */
    "oomol_console.list_connection_permission_groups": {
      input: {
        /**
         * The Connector App ID in the current OOMOL team.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
      };
      output: {
        /** A manageable Connection in the current OOMOL team. */
        connection: {
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        };
        /**
         * The ETag revision required by subsequent permission-group mutations.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The non-deletable default permission group. */
        defaultGroup: {
          /** The permission group kind. */
          kind: "default";
          /** The stable default permission group name. */
          name: "Default permission group";
          /** The members covered by the default permission group. */
          memberScope: "all";
          /** Whether the default permission group can be deleted. */
          deletable: false;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        };
        /** The custom permission groups for the Connection. */
        groups: Array<{
          /** The permission group kind. */
          kind: "custom";
          /**
           * The stable permission group identifier.
           * @minLength 1
           * @pattern \S
           */
          groupId: string;
          /**
           * The permission group display name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The current-team member identifiers assigned to this permission group. */
          memberIds: Array<string>;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        }>;
        /** The members of the current OOMOL team. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
        /** The provider actions available when configuring permission groups. */
        availableActions: Array<{
          /**
           * The provider action name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The provider action description. */
          description: string;
          /** The provider action operation type. */
          operationType: "read" | "write" | "destructive";
          /** Whether this action can be selected individually. */
          configurable: boolean;
        }>;
      };
    };
    /** List credit income logs (top-ups, bonuses, promotions, and compensation) for the current OOMOL team creator account within a time window of up to 31 days (within the last 365 days). User-facing amounts are in *Points fields (1 raw internal credit = 200 points); present *Points directly without multiplying again. This account income history may be shared by multiple teams. */
    "oomol_console.list_income_logs": {
      input: {
        /**
         * The number of days in the window (1 to 31). Defaults to 30 when startTime is omitted; when only startTime is provided without days, queries from startTime until now; cannot be combined with both startTime and endTime.
         * @minimum 1
         * @maximum 31
         */
        days?: number;
        /**
         * Optional inclusive window start timestamp in milliseconds.
         * @exclusiveMinimum 0
         */
        startTime?: number;
        /**
         * Optional exclusive window end timestamp in milliseconds.
         * @exclusiveMinimum 0
         */
        endTime?: number;
        /**
         * The 1-based page number to fetch (up to 100 entries per page).
         * @minimum 1
         * @default 1
         */
        page: number;
        /**
         * Optional income source type filter.
         * @minLength 1
         * @pattern \S
         */
        sourceType?: string;
        /**
         * Optional service scope filter.
         * @minLength 1
         * @pattern \S
         */
        serviceScope?: string;
      };
      output: {
        /** The income log scope represented by this result. */
        scope: "account";
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /**
         * The current team creator whose account owns the income records.
         * @minLength 1
         * @pattern \S
         */
        balanceOwnerUserId: string;
        /** The fixed conversion factor from raw internal credits to user-facing display points (200 points per credit). */
        displayPointsPerCredit: 200;
        /** The time range queried in OOMOL Insight. */
        period: {
          /** The inclusive window start timestamp in milliseconds. */
          startTime: number;
          /** The exclusive window end timestamp in milliseconds. */
          endTime: number;
        };
        /**
         * The 1-based page number returned.
         * @exclusiveMinimum 0
         */
        page: number;
        /** The credit income log entries on this page. */
        items: Array<{
          /** The associated order number, when present. */
          orderNumber: string | null;
          /** The original raw internal settlement credit granted as an exact decimal string (1 credit = 200 user-facing points; use originalPoints for display). */
          originalCredit: string;
          /** The original user-facing display points granted as an exact decimal string (originalCredit * 200). Present this value directly to users without multiplying again. */
          originalPoints: string;
          /** The remaining raw internal settlement credit recorded on the log entry as an exact decimal string (1 credit = 200 user-facing points; use currentPoints for display). */
          currentCredit: string;
          /** The remaining user-facing display points recorded on the log entry as an exact decimal string (currentCredit * 200). Present this value directly to users without multiplying again. */
          currentPoints: string;
          /** The income source type (such as top-up, bonus, promotion, or compensation). */
          sourceType: string;
          /** The service scope eligible to consume the credited amount. */
          serviceScope: string;
          /** The payment amount associated with the credit entry, if any. */
          paymentAmount: number | null;
          /** The payment currency associated with the credit entry, if any. */
          currency: string | null;
          /** The expiration timestamp in milliseconds, or null when non-expiring. */
          expiresAt: number | null;
          /** The creation timestamp in milliseconds. */
          createdAt: number;
        }>;
      };
    };
    /** List members of the current OOMOL team. */
    "oomol_console.list_members": {
      input: Record<string, never>;
      output: {
        /** The current-team members. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
      };
    };
    /** List skill packages maintained by the authenticated identity, including its private packages. A bot's results do not list its owner's packages. Supports keyword search and pagination. */
    "oomol_console.list_my_skill_packages": {
      input: {
        /**
         * Optional keywords to search the identity's maintained skill packages.
         * @minLength 1
         * @pattern \S
         */
        query?: string;
        /**
         * The preferred metadata language, such as en or zh-CN.
         * @minLength 1
         * @pattern \S
         */
        lang?: string;
        /**
         * The nextCursor returned by the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
        /**
         * The maximum number of packages to return per page.
         * @minimum 1
         * @maximum 100
         * @default 30
         */
        limit: number;
      };
      output: {
        /** The identity's maintained skill packages. */
        packages: Array<{
          /**
           * The exact registry package name, including its scope when present.
           * @minLength 1
           * @pattern \S
           */
          packageName: string;
          /** The latest published package version when available. */
          version?: string;
          /** The package display name when available. */
          title?: string;
          /** The package description. */
          description: string;
          /** The package visibility when reported by the upstream service. */
          visibility?: "public" | "private";
          /** The skills contained in this package. */
          skills: Array<{
            /**
             * The skill name or path used for installation.
             * @minLength 1
             * @pattern \S
             */
            name: string;
            /** The skill display name when available. */
            title?: string;
            /** The skill description. */
            description: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page, or null when there are no more pages. */
        nextCursor: string | null;
      };
    };
    /** List the current-team Connections visible to the authenticated user or service account. */
    "oomol_console.list_team_connections": {
      input: Record<string, never>;
      output: {
        /** The current-team Connections visible to the caller. */
        connections: Array<{
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        }>;
      };
    };
    /** List skill packages configured for the current team. Team membership alone does not grant access to an unconfigured private package. This lists team configuration, not local installations. */
    "oomol_console.list_team_skill_packages": {
      input: {
        /**
         * The preferred metadata language, such as en or zh-CN.
         * @minLength 1
         * @pattern \S
         */
        lang?: string;
      };
      output: {
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
        /** The team's configured skill packages. */
        packages: Array<{
          /**
           * The exact registry package name, including its scope when present.
           * @minLength 1
           * @pattern \S
           */
          packageName: string;
          /** The latest published package version when available. */
          version?: string;
          /** The package display name when available. */
          title?: string;
          /** The package description. */
          description: string;
          /** The package visibility when reported by the upstream service. */
          visibility?: "public" | "private";
          /** The skills contained in this package. */
          skills: Array<{
            /**
             * The skill name or path used for installation.
             * @minLength 1
             * @pattern \S
             */
            name: string;
            /** The skill display name when available. */
            title?: string;
            /** The skill description. */
            description: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the OOMOL teams the authenticated user or service account belongs to. */
    "oomol_console.list_teams": {
      input: Record<string, never>;
      output: {
        /** The visible teams, with the system-created team first. */
        teams: Array<{
          /**
           * The OOMOL team identifier.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** The team display name. */
          name: string;
          /** The team avatar URL. */
          avatar?: string;
          /** The user identifier of the team creator. */
          creatorUserId?: string;
          /** The current team status. */
          status?: "normal" | "paused";
          /** The role held by the principal in the team. */
          role?: "creator" | "admin" | "member" | "guest";
          /** Whether the authenticated principal can modify the team. */
          writable?: boolean;
          /** Whether OOMOL created the team as the account's default team. */
          systemCreated?: boolean;
        }>;
      };
    };
    /** Revoke the current team's access through this package binding for the entire registry package. Requires package access and team write permission. Does not delete the package, change its visibility, remove other access grants, or uninstall local skills. */
    "oomol_console.remove_skill_package_from_team": {
      input: {
        /**
         * The exact registry package name, such as @scope/name, without a version or share ID.
         * @minLength 1
         * @pattern \S
         */
        packageName: string;
      };
      output: {
        /** Whether the upstream operation succeeded. */
        success: true;
        /**
         * The registry package whose team access changed.
         * @minLength 1
         * @pattern \S
         */
        packageName: string;
        /**
         * The current OOMOL team identifier.
         * @minLength 1
         * @pattern \S
         */
        teamId: string;
      };
    };
    /** Replace the action permission of a Connection's non-deletable default permission group. */
    "oomol_console.update_connection_default_permission_group": {
      input: {
        /**
         * The Connector App ID in the current OOMOL team.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
        /**
         * The exact revision returned by list_connection_permission_groups.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The action permission assigned by a permission group. */
        actionPermission: {
          /** Allow every provider action. */
          mode: "all";
        } | {
          /** Deny every provider action. */
          mode: "none";
        } | {
          /** Allow only selected provider actions. */
          mode: "selected";
          /**
           * The exact provider action names allowed by the permission group.
           * @minItems 1
           */
          actionNames: Array<string>;
        };
        /** The independent Trigger permission for this group. */
        triggerPermission?: {
          /** Allow every Trigger. */
          mode: "all";
        } | {
          /** Deny every Trigger. */
          mode: "none";
        } | {
          /** Allow selected Triggers. */
          mode: "selected";
          /**
           * The full Trigger IDs allowed by this group.
           * @minItems 1
           */
          triggerIds: Array<string>;
        };
      };
      output: {
        /** A manageable Connection in the current OOMOL team. */
        connection: {
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        };
        /**
         * The ETag revision required by subsequent permission-group mutations.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The non-deletable default permission group. */
        defaultGroup: {
          /** The permission group kind. */
          kind: "default";
          /** The stable default permission group name. */
          name: "Default permission group";
          /** The members covered by the default permission group. */
          memberScope: "all";
          /** Whether the default permission group can be deleted. */
          deletable: false;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        };
        /** The custom permission groups for the Connection. */
        groups: Array<{
          /** The permission group kind. */
          kind: "custom";
          /**
           * The stable permission group identifier.
           * @minLength 1
           * @pattern \S
           */
          groupId: string;
          /**
           * The permission group display name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The current-team member identifiers assigned to this permission group. */
          memberIds: Array<string>;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        }>;
        /** The members of the current OOMOL team. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
        /** The provider actions available when configuring permission groups. */
        availableActions: Array<{
          /**
           * The provider action name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The provider action description. */
          description: string;
          /** The provider action operation type. */
          operationType: "read" | "write" | "destructive";
          /** Whether this action can be selected individually. */
          configurable: boolean;
        }>;
      };
    };
    /** Replace the name, member assignments, and action permission of a custom Connection permission group. */
    "oomol_console.update_connection_permission_group": {
      input: {
        /**
         * The Connector App ID in the current OOMOL team.
         * @minLength 1
         * @pattern \S
         */
        appId: string;
        /**
         * The exact revision returned by list_connection_permission_groups.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /**
         * The permission group identifier to update.
         * @minLength 1
         * @pattern \S
         */
        groupId: string;
        /**
         * The new permission group display name.
         * @minLength 1
         * @pattern \S
         */
        name: string;
        /** The complete member set that should belong to the permission group after this mutation. */
        memberIds: Array<string>;
        /** The action permission assigned by a permission group. */
        actionPermission: {
          /** Allow every provider action. */
          mode: "all";
        } | {
          /** Deny every provider action. */
          mode: "none";
        } | {
          /** Allow only selected provider actions. */
          mode: "selected";
          /**
           * The exact provider action names allowed by the permission group.
           * @minItems 1
           */
          actionNames: Array<string>;
        };
        /** The independent Trigger permission for this group. */
        triggerPermission?: {
          /** Allow every Trigger. */
          mode: "all";
        } | {
          /** Deny every Trigger. */
          mode: "none";
        } | {
          /** Allow selected Triggers. */
          mode: "selected";
          /**
           * The full Trigger IDs allowed by this group.
           * @minItems 1
           */
          triggerIds: Array<string>;
        };
      };
      output: {
        /** A manageable Connection in the current OOMOL team. */
        connection: {
          /**
           * The Connector App ID.
           * @minLength 1
           * @pattern \S
           */
          appId: string;
          /**
           * The provider service identifier.
           * @minLength 1
           * @pattern \S
           */
          service: string;
          /** The Connection display name. */
          displayName: string;
          /** The optional team-local Connection alias. */
          alias: string | null;
          /** The provider account label for the Connection. */
          accountLabel: string | null;
          /** The current Connection status. */
          status: "active" | "reauth_required" | "error" | "disconnected" | null;
          /** Whether this is the default Connection for its provider. */
          isDefault: boolean;
        };
        /**
         * The ETag revision required by subsequent permission-group mutations.
         * @minLength 1
         * @pattern \S
         */
        revision: string;
        /** The non-deletable default permission group. */
        defaultGroup: {
          /** The permission group kind. */
          kind: "default";
          /** The stable default permission group name. */
          name: "Default permission group";
          /** The members covered by the default permission group. */
          memberScope: "all";
          /** Whether the default permission group can be deleted. */
          deletable: false;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        };
        /** The custom permission groups for the Connection. */
        groups: Array<{
          /** The permission group kind. */
          kind: "custom";
          /**
           * The stable permission group identifier.
           * @minLength 1
           * @pattern \S
           */
          groupId: string;
          /**
           * The permission group display name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The current-team member identifiers assigned to this permission group. */
          memberIds: Array<string>;
          /** The action permission assigned by a permission group. */
          actionPermission: {
            /** Allow every provider action. */
            mode: "all";
          } | {
            /** Deny every provider action. */
            mode: "none";
          } | {
            /** Allow only selected provider actions. */
            mode: "selected";
            /**
             * The exact provider action names allowed by the permission group.
             * @minItems 1
             */
            actionNames: Array<string>;
          };
          /** The independent Trigger permission for this group. */
          triggerPermission?: {
            /** Allow every Trigger. */
            mode: "all";
          } | {
            /** Deny every Trigger. */
            mode: "none";
          } | {
            /** Allow selected Triggers. */
            mode: "selected";
            /**
             * The full Trigger IDs allowed by this group.
             * @minItems 1
             */
            triggerIds: Array<string>;
          };
        }>;
        /** The members of the current OOMOL team. */
        members: Array<{
          /**
           * The OOMOL user or service-account identifier.
           * @minLength 1
           * @pattern \S
           */
          userId: string;
          /** The type of team member. */
          userType?: "user" | "service_account";
          /** The member display name. */
          name?: string;
          /** The role held by the principal in the team. */
          role: "creator" | "admin" | "member" | "guest";
          /** Whether the member is disabled in the team. */
          disabled: boolean;
        }>;
        /** The provider actions available when configuring permission groups. */
        availableActions: Array<{
          /**
           * The provider action name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /** The provider action description. */
          description: string;
          /** The provider action operation type. */
          operationType: "read" | "write" | "destructive";
          /** Whether this action can be selected individually. */
          configurable: boolean;
        }>;
        /**
         * The canonical permission group identifier after any legacy migration.
         * @minLength 1
         * @pattern \S
         */
        updatedGroupId: string;
      };
    };
  }
}
