import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get a Hyperliquid account's perpetuals margin summary and open positions on one perp dex, plus its spot token balances, which are the same whichever dex is chosen. */
    "hyperliquid.get_account": {
      input: {
        /**
         * The onchain address of a master account or sub-account, in 42-character hexadecimal format. An API wallet's address returns empty data.
         * @pattern ^0x[0-9a-fA-F]{40}$
         */
        user: string;
        /**
         * The HIP-3 perp dex name, such as xyz. Omit it for the first perp dex.
         * @minLength 1
         * @pattern \S
         */
        dex?: string;
      };
      output: {
        /** The perpetuals account state for one perp dex. Amounts are in the dex's collateral token, which is USDC on the first perp dex. */
        perpetuals: {
          /** A perpetuals margin summary. */
          marginSummary: {
            /** The account value as a decimal string. */
            accountValue: string;
            /** The total notional value of open positions as a decimal string. */
            totalNtlPos: string;
            /** The raw collateral balance as a decimal string. */
            totalRawUsd: string;
            /** The margin in use as a decimal string. */
            totalMarginUsed: string;
            [key: string]: unknown;
          };
          /** A perpetuals margin summary. */
          crossMarginSummary: {
            /** The account value as a decimal string. */
            accountValue: string;
            /** The total notional value of open positions as a decimal string. */
            totalNtlPos: string;
            /** The raw collateral balance as a decimal string. */
            totalRawUsd: string;
            /** The margin in use as a decimal string. */
            totalMarginUsed: string;
            [key: string]: unknown;
          };
          /** The cross maintenance margin in use as a decimal string. */
          crossMaintenanceMarginUsed: string;
          /** The withdrawable collateral as a decimal string. */
          withdrawable: string;
          /** The open perpetual positions. */
          assetPositions: Array<{
            /** The position mode, such as oneWay. */
            type: string;
            /** An open perpetual position. */
            position: {
              /** The perpetual coin name, prefixed with the dex name for HIP-3 assets. */
              coin: string;
              /** The signed position size as a decimal string; negative means short. */
              szi: string;
              /** The position leverage. */
              leverage: {
                /** The margin mode. */
                type: "cross" | "isolated";
                /** The leverage multiple. */
                value: number;
                /** The isolated margin as a decimal string. */
                rawUsd?: string;
                [key: string]: unknown;
              };
              /** The average entry price as a decimal string. */
              entryPx: string | null;
              /** The position value as a decimal string. */
              positionValue: string;
              /** The unrealized profit and loss as a decimal string. */
              unrealizedPnl: string;
              /** The return on equity as a decimal fraction string. */
              returnOnEquity: string;
              /** The estimated liquidation price as a decimal string, or null when none applies. */
              liquidationPx: string | null;
              /** The margin used by the position as a decimal string. */
              marginUsed: string;
              /** The maximum leverage allowed for the coin. */
              maxLeverage: number;
              /** Cumulative funding paid by the position. */
              cumFunding?: {
                /** Funding paid since the account first held the coin, as a decimal string. */
                allTime: string;
                /** Funding paid since the position opened, as a decimal string. */
                sinceOpen: string;
                /** Funding paid since the position size last changed, as a decimal string. */
                sinceChange: string;
                [key: string]: unknown;
              };
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          /** Unix time in milliseconds. */
          time: number;
          [key: string]: unknown;
        };
        /** The spot token balances of the account. */
        spot: {
          /** The spot token balances. */
          balances: Array<{
            /** The token name, or a + prefixed name such as +1230 for a HIP-4 outcome. */
            coin: string;
            /** The token index. Outcome balances have none. */
            token?: number;
            /** The total balance as a decimal string. */
            total: string;
            /** The balance held by open orders or margin, as a decimal string. */
            hold: string;
            /** The entry notional in USDC as a decimal string. */
            entryNtl: string;
            [key: string]: unknown;
          }>;
          /** Available balance after maintenance margin, as token index and decimal string pairs, for unified or portfolio margin accounts. */
          tokenToAvailableAfterMaintenance?: Array<[number, string]>;
          [key: string]: unknown;
        };
      };
    };
    /** List a Hyperliquid account's trade fills: the most recent fills newest first, or with startTime, the fills in a time range oldest first. Each response holds at most 2000 fills and only the 10000 most recent fills are available; page a range by passing the last fill's time as the next startTime and skipping fills already seen, by tid, since the range start is inclusive. */
    "hyperliquid.get_fills": {
      input: {
        /**
         * The onchain address of a master account or sub-account, in 42-character hexadecimal format. An API wallet's address returns empty data.
         * @pattern ^0x[0-9a-fA-F]{40}$
         */
        user: string;
        /**
         * The inclusive range start in Unix milliseconds.
         * @minimum 0
         */
        startTime?: number;
        /**
         * The inclusive range end in Unix milliseconds. Requires startTime; defaults to now.
         * @minimum 0
         */
        endTime?: number;
        /** Whether to combine partial fills of one crossing order that matched several resting orders in the same block. */
        aggregateByTime?: boolean;
      };
      output: {
        /** The trade fills. */
        fills: Array<{
          /** The coin as Hyperliquid names it: a perpetual such as BTC (dex-prefixed for HIP-3), PURR/USDC or @{index} for a spot pair, or a HIP-4 outcome. */
          coin: string;
          /** The fill price as a decimal string. */
          px: string;
          /** The fill size as a decimal string. */
          sz: string;
          /** The order side: B is a bid (buy) and A is an ask (sell). */
          side: "A" | "B";
          /** Unix time in milliseconds. */
          time: number;
          /** The position size before the fill as a decimal string. */
          startPosition: string;
          /** The fill direction, such as Open Long, Close Short, Buy, or Sell. */
          dir: string;
          /** The realized profit and loss as a decimal string. */
          closedPnl: string;
          /** The transaction hash. */
          hash: string;
          /** The order ID. */
          oid: number;
          /** Whether the fill took liquidity. */
          crossed: boolean;
          /** The total fee as a decimal string, including any builder fee; negative for a rebate. */
          fee: string;
          /** The token the fee was paid in. */
          feeToken: string;
          /** The trade ID. */
          tid: number;
          /** The builder fee as a decimal string, present only when not zero. */
          builderFee?: string;
          /** The client order ID, when one was set. */
          cloid?: string | null;
          /** The TWAP order ID, or null for fills outside a TWAP. */
          twapId?: number | null;
          /** Liquidation details, present only for liquidation fills. */
          liquidation?: {
            /** The address that was liquidated. */
            liquidatedUser?: string;
            /** The mark price at liquidation as a decimal string. */
            markPx: string;
            /** The liquidation method, such as market or backstop. */
            method: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** Get the current mid price of every Hyperliquid coin on one perp dex, keyed by coin name. Spot pairs are included only when dex is omitted. */
    "hyperliquid.get_mids": {
      input: {
        /**
         * The HIP-3 perp dex name, such as xyz. Omit it for the first perp dex.
         * @minLength 1
         * @pattern \S
         */
        dex?: string;
      };
      output: {
        /** Mid prices as decimal strings, keyed by coin name. */
        mids: Record<string, string>;
      };
    };
    /** List a Hyperliquid account's resting orders on one perp dex with their order type, time in force, and trigger details. Spot orders are included only when dex is omitted. */
    "hyperliquid.get_open_orders": {
      input: {
        /**
         * The onchain address of a master account or sub-account, in 42-character hexadecimal format. An API wallet's address returns empty data.
         * @pattern ^0x[0-9a-fA-F]{40}$
         */
        user: string;
        /**
         * The HIP-3 perp dex name, such as xyz. Omit it for the first perp dex.
         * @minLength 1
         * @pattern \S
         */
        dex?: string;
      };
      output: {
        /** The resting orders. */
        orders: Array<{
          /** The coin as Hyperliquid names it: a perpetual such as BTC (dex-prefixed for HIP-3), PURR/USDC or @{index} for a spot pair, or a HIP-4 outcome. */
          coin: string;
          /** The order side: B is a bid (buy) and A is an ask (sell). */
          side: "A" | "B";
          /** The limit price as a decimal string. */
          limitPx: string;
          /** The remaining size as a decimal string. */
          sz: string;
          /** The original size as a decimal string. */
          origSz: string;
          /** The order ID. */
          oid: number;
          /** Unix time in milliseconds. */
          timestamp: number;
          /** The order type, such as Limit, Stop Market, or Take Profit Limit. */
          orderType: string;
          /** The time in force, such as Gtc, Ioc, or Alo, or null for trigger orders. */
          tif?: string | null;
          /** Whether the order can only reduce a position. */
          reduceOnly: boolean;
          /** Whether the order is a trigger order. */
          isTrigger: boolean;
          /** The trigger price as a decimal string. */
          triggerPx: string;
          /** The trigger condition, or N/A for orders without a trigger. */
          triggerCondition: string;
          /** Whether the order is a take-profit or stop-loss for the whole position. */
          isPositionTpsl: boolean;
          /** Take-profit or stop-loss orders attached to this order. */
          children?: Array<Record<string, unknown>>;
          /** The client order ID, when one was set. */
          cloid?: string | null;
          [key: string]: unknown;
        }>;
      };
    };
  }
}
