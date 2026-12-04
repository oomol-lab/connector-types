import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Compute equal risk contribution portfolio weights with optional asset weight constraints. */
    "portfolio_optimizer.equal_risk_contributions": {
      input: {
        /**
         * The number of assets. Inferred from the input vector or matrix when omitted.
         * @minimum 2
         */
        assets?: number;
        /**
         * assetsCovarianceMatrix[i][j] is the covariance between asset i and asset j arithmetic returns.
         * @minItems 2
         */
        assetsCovarianceMatrix: Array<Array<number>>;
        /** Optional minimum and maximum asset weights. */
        constraints?: {
          /** minimumAssetsWeights[i] is the minimum weight of asset i. */
          minimumAssetsWeights?: Array<number>;
          /** maximumAssetsWeights[i] is the maximum weight of asset i. */
          maximumAssetsWeights?: Array<number>;
        };
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
    /** Compute equal portfolio weights for the requested number of assets. */
    "portfolio_optimizer.equal_weighted": {
      input: {
        /**
         * The number of assets.
         * @minimum 2
         */
        assets: number;
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
    /** Compute portfolio weights inversely proportional to asset variances. */
    "portfolio_optimizer.inverse_variance_weighted": {
      input: {
        /**
         * The number of assets. Inferred from the input vector or matrix when omitted.
         * @minimum 2
         */
        assets?: number;
        /**
         * assetsVariances[i] is the variance of asset i.
         * @minItems 2
         */
        assetsVariances: Array<number>;
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
    /** Compute portfolio weights inversely proportional to asset volatilities. */
    "portfolio_optimizer.inverse_volatility_weighted": {
      input: {
        /**
         * The number of assets. Inferred from the input vector or matrix when omitted.
         * @minimum 2
         */
        assets?: number;
        /**
         * assetsVolatilities[i] is the volatility of asset i.
         * @minItems 2
         */
        assetsVolatilities: Array<number>;
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
    /** Compute portfolio weights proportional to asset market capitalizations. */
    "portfolio_optimizer.market_capitalization_weighted": {
      input: {
        /**
         * The number of assets. Inferred from the input vector or matrix when omitted.
         * @minimum 2
         */
        assets?: number;
        /**
         * assetsMarketCapitalizations[i] is the market capitalization of asset i.
         * @minItems 2
         */
        assetsMarketCapitalizations: Array<number>;
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
    /** Compute minimum variance portfolio weights with optional asset, group and exposure constraints. */
    "portfolio_optimizer.minimum_variance": {
      input: {
        /**
         * The number of assets. Inferred from the input vector or matrix when omitted.
         * @minimum 2
         */
        assets?: number;
        /**
         * assetsCovarianceMatrix[i][j] is the covariance between asset i and asset j arithmetic returns.
         * @minItems 2
         */
        assetsCovarianceMatrix: Array<Array<number>>;
        /**
         * assetsMeanReturns[i] is the arithmetic expected return of asset i.
         * @minItems 1
         */
        assetsMeanReturns?: Array<number>;
        /** Optional asset, group and portfolio exposure constraints. */
        constraints?: {
          /** minimumAssetsWeights[i] is the minimum weight of asset i. */
          minimumAssetsWeights?: Array<number>;
          /** maximumAssetsWeights[i] is the maximum weight of asset i. */
          maximumAssetsWeights?: Array<number>;
          /**
           * Groups of one-based asset indexes; mutually exclusive with assetsGroupsMatrix.
           * @minItems 1
           */
          assetsGroups?: Array<Array<number>>;
          /**
           * assetsGroupsMatrix[k][i] is the weight of asset i in group k; mutually exclusive with assetsGroups.
           * @minItems 1
           */
          assetsGroupsMatrix?: Array<Array<number>>;
          /** Maximum weight for each asset group; between 0 and 1 when assetsGroups is provided. */
          maximumAssetsGroupsWeights?: Array<number>;
          /**
           * Minimum portfolio exposure, at most maximumPortfolioExposure. Upstream default is 1.
           * @minimum 0
           * @maximum 1
           */
          minimumPortfolioExposure?: number;
          /**
           * Maximum portfolio exposure, at least minimumPortfolioExposure. Upstream default is 1.
           * @minimum 0
           * @maximum 1
           */
          maximumPortfolioExposure?: number;
        };
      };
      output: {
        /** assetsWeights[i] is the weight of asset i as a fraction; 0.5 means 50%. */
        assetsWeights: Array<number>;
        [key: string]: unknown;
      };
    };
  }
}
