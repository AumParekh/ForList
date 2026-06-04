export const STUDY_METHODS = [
  { id: 'reading', label: 'Reading SCH', short: 'SCH', color: '#6366f1' },
  { id: 'socratic', label: 'Socratic Mode', short: 'SOC', color: '#8b5cf6' },
  { id: 'video', label: 'Watched Video', short: 'VID', color: '#ec4899' },
  { id: 'portal', label: 'Solved Portal', short: 'PRT', color: '#f59e0b' },
  { id: 'llm', label: 'Solved on LLM', short: 'LLM', color: '#10b981' },
];

export const SUBJECTS = [
  {
    id: 'MR',
    name: 'Market Risk Measurement and Management',
    weight: 20,
    color: '#3b82f6',
    chapters: [
      {
        id: 'MR-1',
        name: 'Ch. 3 — Estimating Market Risk Measures: An Introduction and Overview',
        source: 'Kevin Dowd, Measuring Market Risk, 2nd Ed.',
        los: [
          'Estimate VaR using a historical simulation approach.',
          'Estimate VaR using a parametric approach for both normal and lognormal asset price distributions.',
          'Estimate the expected shortfall given profit and loss (P&L) or return data.',
          'Estimate risk measures by estimating quantiles.',
          'Evaluate estimators of risk measures by estimating their standard errors.',
          'Interpret quantile-quantile (QQ) plots to identify the characteristics of a distribution.',
        ],
      },
      {
        id: 'MR-2',
        name: 'Ch. 4 — Non-Parametric Approaches',
        source: 'Kevin Dowd, Measuring Market Risk, 2nd Ed.',
        los: [
          'Apply the bootstrap historical simulation approach to estimate coherent risk measures.',
          'Describe historical simulation using non-parametric density estimation.',
          'Compare and contrast the age-weighted, the volatility-weighted, the correlation-weighted, and the filtered historical simulation approaches.',
          'Identify advantages and disadvantages of non-parametric estimation methods.',
        ],
      },
      {
        id: 'MR-3',
        name: 'Ch. 7 — Parametric Approaches (II): Extreme Value',
        source: 'Kevin Dowd, Measuring Market Risk, 2nd Ed.',
        los: [
          'Explain the importance and challenges of extreme values in risk management.',
          'Describe extreme value theory (EVT) and its use in risk management.',
          'Describe the peaks-over-threshold (POT) approach.',
          'Compare and contrast the generalized extreme value (GEV) and POT approaches to estimating extreme risks.',
          'Discuss the application of the generalized Pareto (GP) distribution in the POT approach.',
          'Explain the multivariate EVT for risk management.',
        ],
      },
      {
        id: 'MR-4',
        name: 'Ch. 6 — Backtesting VaR',
        source: 'Philippe Jorion, Value at Risk, 3rd Ed.',
        los: [
          'Describe backtesting and exceptions and explain the importance of backtesting VaR models.',
          'Explain the significant difficulties in backtesting a VaR model.',
          'Evaluate the accuracy of a VaR model based on exceptions or failure rates by using a model verification test.',
          'Identify and describe Type I and Type II errors in the context of a backtesting process.',
          'Explain the need to consider conditional coverage in the backtesting framework.',
          'Describe the Basel rules for backtesting.',
        ],
      },
      {
        id: 'MR-5',
        name: 'Ch. 11 — VaR Mapping',
        source: 'Philippe Jorion, Value at Risk, 3rd Ed.',
        los: [
          'Explain the principles underlying VaR mapping and describe the mapping process.',
          'Explain how the mapping process captures general and specific risks, and calculate these risks in a portfolio given a set of primitive risk factors.',
          'Differentiate among the three methods for mapping portfolios of fixed-income securities.',
          'Summarize how to map a fixed-income portfolio into positions of standard instruments.',
          'Describe how mapping of risk factors can support stress testing.',
          'Explain how VaR can be calculated and used relative to a performance benchmark.',
          'Describe the method of mapping forwards, forward rate agreements, interest rate swaps, and options.',
        ],
      },
      {
        id: 'MR-6',
        name: 'Ch. 2 — Validating Bank Holding Companies\' VaR Models for Market Risk',
        source: 'Lynch, Hasan, Siddique, Validation of Risk Management Models',
        los: [
          'Describe some important considerations for a bank in assessing the conceptual soundness of a VaR model during the validation process.',
          'Explain how to conduct sensitivity analysis for a VaR model, and describe the potential benefits and challenges of performing such an analysis.',
          'Describe the challenges a financial institution could face when calculating confidence intervals for VaR.',
          'Discuss the challenges in benchmarking VaR models and various approaches proposed to overcome them.',
        ],
      },
      {
        id: 'MR-7',
        name: 'Ch. 4 — Beyond Exceedance-Based Backtesting of VaR Models: Methods for Backtesting Using PIT',
        source: 'Lynch, Hasan, Siddique, Validation of Risk Management Models',
        los: [
          'Identify the properties of an exceedance-based backtest that indicate a VaR model is accurate, and describe how these properties are reflected in a PIT-based backtest.',
          'Explain how to derive probability integral transforms (PITs) in the context of validating a VaR model.',
          'Describe how the shape of the distribution of PITs can be used as an indicator of the quality of a VaR model.',
          'Describe backtesting using PITs, and compare the various goodness-of-fit tests that can be used to evaluate the distribution of PITs: the Kolmogorov-Smirnov test, the Anderson-Darling test, and the Cramér-von Mises test.',
        ],
      },
      {
        id: 'MR-8',
        name: 'Ch. 1 — Correlation Basics: Definitions, Applications, and Terminology',
        source: 'Gunter Meissner, Correlation Risk Modeling and Management, 2nd Ed.',
        los: [
          'Describe financial correlation risk and the areas in which it appears in finance.',
          'Explain how correlation contributed to the global financial crisis of 2007-2009.',
          'Describe how correlation impacts the price of quanto options as well as other multi-asset exotic options.',
          'Describe the structure, uses, and payoffs of a correlation swap.',
          'Estimate the impact of different correlations between assets in the trading book on the VaR capital charge.',
          'Explain the role of correlation risk in market risk and credit risk.',
          'Explain how correlation risk relates to systemic and concentration risk.',
        ],
      },
      {
        id: 'MR-9',
        name: 'Ch. 2 — Empirical Properties of Correlation: How Do Correlations Behave in the Real World?',
        source: 'Gunter Meissner, Correlation Risk Modeling and Management, 2nd Ed.',
        los: [
          'Describe how equity correlations and correlation volatilities behave throughout various economic states.',
          'Calculate a mean reversion rate using standard regression and calculate the corresponding autocorrelation.',
          'Identify the best-fit distribution for equity, bond, and default correlations.',
        ],
      },
      {
        id: 'MR-10',
        name: 'Ch. 5 — Financial Correlation Modeling — Bottom-Up Approaches',
        source: 'Gunter Meissner, Correlation Risk Modeling and Management, 2nd Ed.',
        los: [
          'Explain the purpose of copula functions and how they are applied in finance.',
          'Describe the Gaussian copula and explain how to use it to derive the joint probability of default of two assets.',
          'Summarize the process of finding the default time of an asset correlated to all other assets in a portfolio using the Gaussian copula.',
        ],
      },
      {
        id: 'MR-11',
        name: 'Ch. 6 — Regression Hedging and Principal Component Analysis',
        source: 'Tuckman and Serrat, Fixed Income Securities, 4th Ed.',
        los: [
          'Explain the drawbacks to using a DV01-neutral hedge for a bond position.',
          'Describe a regression hedge and explain how it can improve a standard DV01-neutral hedge.',
          'Calculate the regression hedge adjustment factor, beta.',
          'Calculate the face value of an offsetting position needed to carry out a regression hedge.',
          'Calculate the face value of multiple offsetting swap positions needed to carry out a two-variable regression hedge.',
          'Compare and contrast level and change regressions.',
          'Explain why and how a regression hedge differs from a hedge based on a reverse regression.',
          'Describe principal component analysis and explain how it is applied to constructing a hedging portfolio.',
        ],
      },
      {
        id: 'MR-12',
        name: 'Ch. 7 — Arbitrage Pricing with Term Structure Models',
        source: 'Tuckman and Serrat, Fixed Income Securities, 4th Ed.',
        los: [
          'Calculate the expected discounted value of a zero-coupon security using a binomial tree.',
          'Construct and apply an arbitrage argument to price a call option on a zero-coupon security using replicating portfolios.',
          'Define risk-neutral pricing and apply it to option pricing.',
          'Explain the difference between true and risk-neutral probabilities and apply this difference to interest rate drift.',
          'Explain how the principles of arbitrage pricing of derivatives on fixed-income securities can be extended over multiple periods.',
          'Define option-adjusted spread (OAS) and apply it to security pricing.',
          'Describe the rationale behind the use of recombining trees in option pricing.',
          'Calculate the value of a constant-maturity Treasury swap, given an interest rate tree and the risk-neutral probabilities.',
          'Evaluate the advantages and disadvantages of reducing the size of the time steps on the pricing of derivatives on fixed-income securities.',
          'Evaluate the appropriateness of the Black-Scholes-Merton model when valuing derivatives on fixed-income securities.',
        ],
      },
      {
        id: 'MR-13',
        name: 'Ch. 8 — Expectations, Risk Premium, Convexity, and the Shape of the Term Structure',
        source: 'Tuckman and Serrat, Fixed Income Securities, 4th Ed.',
        los: [
          'Explain the role of interest rate expectations in determining the shape of the term structure.',
          'Apply a risk-neutral interest rate tree to assess the effect of volatility on the shape of the term structure.',
          'Estimate the convexity effect using Jensen\'s inequality.',
          'Identify the components into which the return on a bond can be decomposed, and calculate the expected return on a bond for a risk-averse investor.',
        ],
      },
      {
        id: 'MR-14',
        name: 'Ch. 9 — The Art of Term Structure Models: Drift',
        source: 'Tuckman and Serrat, Fixed Income Securities, 3rd Ed.',
        los: [
          'Construct and describe the effectiveness of a short-term interest rate tree assuming normally distributed rates, both with and without drift.',
          'Calculate the short-term rate change and standard deviation of the rate change using a model with normally distributed rates and no drift.',
          'Describe methods for addressing the possibility of negative short-term rates in term structure models.',
          'Construct a short-term rate tree under the Ho-Lee Model with time-dependent drift.',
          'Describe uses and benefits of the arbitrage-free models and assess the issue of fitting models to market prices.',
          'Describe the process of constructing a simple and recombining tree for a short-term rate under the Vasicek Model with mean reversion.',
          'Calculate the Vasicek Model rate change, standard deviation of the rate change, expected rate in T years, and half-life.',
          'Describe the effectiveness of the Vasicek Model.',
        ],
      },
      {
        id: 'MR-15',
        name: 'Ch. 10 — The Art of Term Structure Models: Volatility and Distribution',
        source: 'Tuckman and Serrat, Fixed Income Securities, 3rd Ed.',
        los: [
          'Describe the short-term rate process under a model with time-dependent volatility.',
          'Calculate the short-term rate change and determine the behavior of the standard deviation of the rate change using a model with time-dependent volatility.',
          'Assess the efficacy of time-dependent volatility models.',
          'Describe the short-term rate process under the Cox-Ingersoll-Ross (CIR) and lognormal models.',
          'Calculate the short-term rate change and describe the basis point volatility using the CIR and lognormal models.',
          'Describe lognormal models with deterministic drift and mean reversion.',
        ],
      },
      {
        id: 'MR-16',
        name: 'Ch. 9 — The Vasicek and Gauss+ Models',
        source: 'Tuckman and Serrat, Fixed Income Securities, 4th Ed.',
        los: [
          'Describe the structure of the Gauss+ model and discuss the implications of this structure for the model\'s ability to replicate empirically observed interest rate dynamics.',
          'Compare and contrast the dynamics, features, and applications of the Vasicek model and the Gauss+ model.',
          'Calculate changes in the short-term, medium-term, and long-term interest rate factors under the Gauss+ model.',
          'Explain how the parameters of the Gauss+ model can be estimated from empirical data.',
        ],
      },
      {
        id: 'MR-17',
        name: 'Ch. 20 — Volatility Smiles and Volatility Surfaces',
        source: 'John C. Hull, Options, Futures, and Other Derivatives, 11th Ed.',
        los: [
          'Describe a volatility smile and volatility skew.',
          'Explain the implications of put-call parity on the implied volatility of call and put options.',
          'Compare the shape of the volatility smile (or skew) to the shape of the implied distribution of the underlying asset price and to the pricing of options on the underlying asset.',
          'Describe characteristics of foreign exchange rate distributions and their implications on option prices and implied volatility.',
          'Describe the volatility smile for equity options and foreign currency options and provide possible explanations for its shape.',
          'Describe alternative ways of characterizing the volatility smile.',
          'Describe volatility term structures and volatility surfaces and how they may be used to price options.',
          'Explain the impact of the volatility smile on the calculation of an option\'s Greek letter risk measures.',
          'Explain the impact of a single asset price jump on a volatility smile.',
        ],
      },
      {
        id: 'MR-18',
        name: 'Ch. 18 — Fundamental Review of the Trading Book',
        source: 'John C. Hull, Risk Management and Financial Institutions, 6th Ed.',
        los: [
          'Describe the changes to the Basel framework for calculating market risk capital under the FRTB and the motivations for these changes.',
          'Compare the various liquidity horizons proposed by the FRTB for different asset classes and explain how a bank can calculate its expected shortfall using the various horizons.',
          'Explain the FRTB revisions to Basel regulations in the following areas: Classification of positions in the trading book compared to the banking book; Backtesting, profit and loss attribution, credit risk, and securitizations.',
        ],
      },
    ],
  },
  {
    id: 'CR',
    name: 'Credit Risk Measurement and Management',
    weight: 20,
    color: '#8b5cf6',
    chapters: [
      {
        id: 'CR-1',
        name: 'Ch. 1 — Fundamentals of Credit Risk',
        source: 'Bouteille and Coogan-Pushner, The Handbook of Credit Risk Management, 2nd Ed.',
        los: [
          'Define credit risk and explain how it arises using examples.',
          'Explain the differences between insolvency, default, and bankruptcy.',
          'Identify and describe transactions that generate credit risk.',
          'Describe the entities that are exposed to credit risk and explain circumstances under which exposure occurs.',
          'Discuss the motivations for managing or taking on credit risk.',
        ],
      },
      {
        id: 'CR-2',
        name: 'Ch. 2 — Governance',
        source: 'Bouteille and Coogan-Pushner, The Handbook of Credit Risk Management, 2nd Ed.',
        los: [
          'Define risk management responsibilities in an organization and explain the three lines of defense framework for effective risk management and control.',
          'Explain the processes that lead to risk taking including credit origination, credit risk assessment, and credit approval processes.',
          'Discuss the following key principles underlying best practice for the governance system of credit risk: Guidelines, Skills, Limits, and Oversight.',
          'Describe the most common parameters of a credit-sensitive transaction.',
          'Describe the roles of the credit committee in an organization.',
        ],
      },
      {
        id: 'CR-3',
        name: 'Ch. 7 — Credit Risk Management',
        source: 'van Greuning and Brajovic Bratanovic, Analyzing Banking Risk, 4th Ed.',
        los: [
          'Describe key elements of an effective lending or financing policy.',
          'Explain the importance and challenges of setting exposure and concentration limits.',
          'Describe the scope and allocation processes of a bank\'s credit facility and explain bank-specific policies and actions to reduce credit risk.',
          'Discuss factors that should be considered during the credit asset classification process.',
          'Describe and explain loan loss provisions and loan loss reserves.',
          'Identify and explain the components of expected loss and differentiate between expected loss and unexpected loss.',
          'Explain the requirements for estimating expected loss under IFRS 9.',
          'Describe a workout procedure for loss assets and compare the two approaches used to manage loss assets: retaining loss assets and writing off loss assets.',
          'Explain the components of credit risk analysis.',
          'Explain the components of credit risk management capacity, and identify key questions that the board of directors of a bank should ask.',
        ],
      },
      {
        id: 'CR-4',
        name: 'Ch. 5 — Capital Structure in Banks',
        source: 'Gerhard Schroeck, Risk Management and Value Creation in Financial Institutions',
        los: [
          'Evaluate a bank\'s economic capital relative to its level of credit risk.',
          'Identify and describe important factors used to calculate economic capital for credit risk: probability of default, exposure, and loss rate.',
          'Define and calculate expected loss (EL).',
          'Define and calculate unexpected loss (UL).',
          'Estimate the variance of default probability assuming a binomial distribution.',
          'Calculate UL for a credit asset portfolio and the UL contribution of each asset under various scenarios of portfolio composition, asset characteristics and size.',
          'Describe how economic capital is derived.',
          'Explain how the credit loss distribution is modeled.',
          'Describe challenges to quantifying credit risk.',
        ],
      },
      {
        id: 'CR-5',
        name: 'Ch. 1 — Introduction to Credit Risk Modeling and Assessment',
        source: 'Doumpos et al., Analytical Techniques in the Assessment of Credit Risk',
        los: [
          'Explain the CAMEL system used for evaluating the financial condition of a bank.',
          'Describe quantitative measurements and factors of credit risk, including probability of default, loss given default, exposure at default, expected loss, and time horizon.',
          'Estimate risk-weighted assets and capital adequacy ratio of a financial institution.',
          'Describe the judgmental approaches, empirical models, and financial models to predict default.',
          'Apply the Merton model to calculate default probability and the distance to default and describe the limitations of using the Merton model.',
          'Compare and contrast different approaches to credit risk modeling, such as those related to the Merton model, CreditRisk+, CreditMetrics, and the Moody\'s-KMV model.',
          'Apply risk-adjusted return on capital (RAROC) to measure the performance of a loan.',
        ],
      },
      {
        id: 'CR-6',
        name: 'Ch. 2 — Credit Scoring and Rating',
        source: 'Doumpos et al., Analytical Techniques in the Assessment of Credit Risk',
        los: [
          'Compare the credit scoring system to the credit rating system in assessing credit quality and describe the different types of each system.',
          'Differentiate between through-the-cycle credit rating system and point-in-time credit rating system.',
          'Describe the process for developing credit risk scoring and rating models.',
          'Describe rating agencies\' assignment methodologies for issue and issuer ratings, and identify the main criticisms of the credit rating agencies\' ratings.',
        ],
      },
      {
        id: 'CR-7',
        name: 'Ch. 9 — Credit Scoring and Retail Credit Risk Management',
        source: 'Crouhy, Galai, and Mark, The Essentials of Risk Management, 2nd Ed.',
        los: [
          'Analyze the credit risks and other risks generated by retail banking.',
          'Explain the differences between retail credit risk and corporate credit risk.',
          'Discuss the "dark side" of retail credit risk and the measures that attempt to address the problem.',
          'Define and describe credit risk scoring model types, key variables, and applications.',
          'Discuss the key variables in a mortgage credit assessment and describe the use of cutoff scores, default rates, and loss rates in a credit scoring model.',
          'Discuss the measurement and monitoring of a scorecard performance including the use of cumulative accuracy profile (CAP) and the accuracy ratio (AR) techniques.',
          'Describe the customer relationship cycle and discuss the trade-off between creditworthiness and profitability.',
          'Discuss the benefits of risk-based pricing of financial services.',
        ],
      },
      {
        id: 'CR-8',
        name: 'Country Risk: Determinants, Measures, and Implications',
        source: 'Aswath Damodaran, 2022 Edition',
        los: [
          'Identify and explain the different sources of country risk.',
          'Evaluate the methods for measuring country risk and discuss the limitations of using those methods.',
          'Compare and contrast foreign currency defaults and local currency defaults.',
          'Explain the consequences of a country\'s default.',
          'Discuss measures of sovereign default risk and describe components of a sovereign rating.',
          'Describe the shortcomings of the sovereign rating systems of rating agencies.',
          'Compare the use of credit ratings, market-based credit default spreads, and CDS spreads in predicting default.',
        ],
      },
      {
        id: 'CR-9',
        name: 'Ch. 17 — Estimating Default Probabilities',
        source: 'John C. Hull, Risk Management and Financial Institutions, 6th Ed.',
        los: [
          'Compare agencies\' ratings to internal credit rating systems.',
          'Describe Altman\'s Z-score methodology and apply it to predict a firm\'s default and to classify a sample of firms by credit quality.',
          'Describe the relationship between borrower rating and probability of default.',
          'Describe a rating migration matrix and calculate the probability of default, cumulative probability of default, and marginal probability of default.',
          'Define the hazard rate and use it to define probability functions for default time as well as to calculate conditional and unconditional default probabilities.',
          'Describe recovery rates and their dependencies on default rates.',
          'Define a credit default swap (CDS) and explain its mechanics including the obligations of both the default protection buyer and the default protection seller.',
          'Describe CDS spreads and explain how CDS spreads can be used to estimate hazard rates.',
          'Define and explain CDS-bond basis.',
          'Compare default probabilities calculated from historical data with those calculated from credit yield spreads.',
          'Describe the difference between real-world and risk-neutral default probabilities and determine which one to use in the analysis of credit risk.',
          'Calculate the value of a firm\'s debt and equity, the volatility of firm value, and the volatility of firm equity using the Merton model.',
          'Calculate distance to default and default probability using the Merton model.',
          'Assess the quality of the default probabilities produced by the Merton model, the Moody\'s KMV model, and the Kamakura model.',
        ],
      },
      {
        id: 'CR-10',
        name: 'Ch. 19 — Credit Value at Risk',
        source: 'John C. Hull, Risk Management and Financial Institutions, 6th Ed.',
        los: [
          'Compare market risk VaR with credit VaR in terms of definition, time horizon, and tools for measuring them.',
          'Define and calculate Credit VaR.',
          'Describe the use of rating transition matrices for calculating credit VaR.',
          'Describe the application of the Vasicek model to estimate capital requirements under the Basel II IRB approach.',
          'Explain the Vasicek model, CreditRisk+ model, and the CreditMetrics ways of estimating the probability distribution of losses arising from defaults as well as modeling the default correlation.',
          'Define credit spread risk and assess its impact on calculating credit VaR.',
        ],
      },
      {
        id: 'CR-11',
        name: 'Ch. 8 — Portfolio Credit Risk',
        source: 'Allan Malz, Financial Risk Management',
        los: [
          'Define and calculate default correlation for credit portfolios.',
          'Identify drawbacks in using the correlation-based credit portfolio framework.',
          'Assess the impact of correlation on a credit portfolio and its Credit VaR.',
          'Describe the use of a single factor model to measure portfolio credit risk, including the impact of correlation.',
          'Define beta and calculate the asset return correlation of any pair of firms using the single factor model.',
          'Estimate the probability of a joint default of any pair of credits and the default correlation between any pair of credits using the single factor model.',
          'Describe how Credit VaR can be calculated using a simulation of joint defaults.',
          'Assess the effect of granularity on Credit VaR.',
        ],
      },
      {
        id: 'CR-12',
        name: 'Ch. 24 — Credit Risk',
        source: 'John C. Hull, Options, Futures, and Other Derivatives, 11th Ed.',
        los: [
          'Assess the credit risks of derivatives.',
          'Define credit valuation adjustment (CVA) and debt valuation adjustment (DVA).',
          'Calculate the probability of default using credit spreads.',
          'Describe, compare, and contrast various credit risk mitigants and their role in credit analysis.',
          'Describe the significance of estimating default correlation for credit portfolios and distinguish between reduced form and structural default correlation models.',
          'Describe the Gaussian copula model for time to default and calculate the probability of default using the one-factor Gaussian copula model.',
          'Describe how to estimate credit VaR using the Gaussian copula and the CreditMetrics approach.',
        ],
      },
      {
        id: 'CR-13',
        name: 'Ch. 25 — Credit Derivatives',
        source: 'John C. Hull, Options, Futures, and Other Derivatives, 11th Ed.',
        los: [
          'Describe a credit derivative, credit default swap (CDS), total return swap, and collateralized debt obligation (CDO).',
          'Explain how to account for credit risk exposure in valuing a CDS.',
          'Identify the default probabilities used to value a CDS.',
          'Evaluate the use of credit indices and fixed coupons in pricing CDS transactions.',
          'Define CDS forwards and CDS options.',
          'Describe the process of valuing a synthetic CDO using the spread payments approach and the Gaussian copula model of time to default approach.',
          'Define the two measures of implied correlation: compound (tranche) correlation and base correlation.',
          'Discuss alternative approaches used to estimate default correlation.',
        ],
      },
      {
        id: 'CR-14',
        name: 'Ch. 2 — Derivatives',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Define derivatives and explain how derivative transactions create counterparty credit risk.',
          'Compare and contrast exchange-traded derivatives and OTC derivatives, and discuss the features of their markets.',
          'Describe the process of clearing a derivative transaction.',
          'Identify the participants and describe the use of collateralization in the derivatives market.',
          'Define the ISDA Master Agreement, the risk-mitigating features it provides, and the default events it covers.',
          'Describe the features and use of credit derivatives and discuss potential risks they may create.',
          'Describe central clearing of OTC derivatives and discuss the roles, mandate, advantages, and disadvantages of the CCP.',
          'Explain the margin requirements for both centrally-cleared and non-centrally-cleared derivatives.',
          'Define special purpose vehicles (SPVs), derivatives product companies (DPCs), monolines, and CDPCs and describe the limitations of using them as risk mitigating methods.',
          'Describe the approaches used and the challenges faced in modeling derivatives risk.',
        ],
      },
      {
        id: 'CR-15',
        name: 'Ch. 3 — Counterparty Risk and Beyond',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Describe counterparty risk and differentiate it from lending risk.',
          'Describe transactions that carry counterparty risk and explain how counterparty risk can arise in each transaction.',
          'Identify and describe institutions that take on significant counterparty risk.',
          'Describe credit exposure, credit migration, recovery, mark-to-market, replacement cost, default probability, loss given default, and the recovery rate.',
          'Describe credit value adjustment (CVA) and compare the use of CVA and credit limits in evaluating and mitigating counterparty risk.',
          'Identify and describe the different ways institutions can quantify, manage, and mitigate counterparty risk.',
          'Identify and explain the costs of an OTC derivative.',
          'Explain the components of the X-Value Adjustment (xVA) term.',
        ],
      },
      {
        id: 'CR-16',
        name: 'Ch. 6 — Netting, Close-out and Related Aspects',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Explain the purpose of an ISDA master agreement.',
          'Summarize netting and close-out procedures (including multilateral netting), explain their advantages and disadvantages, and describe how they fit into the framework of the ISDA master agreement.',
          'Describe the effectiveness of netting in reducing credit exposure under various scenarios.',
          'Describe the mechanics of termination provisions and trade compressions and explain their advantages and disadvantages.',
          'Provide examples of trade compression of derivative positions, calculate net notional exposure amount, and identify the party holding the net contract position in a trade compression.',
          'Identify and describe termination events and discuss their potential effects on parties to a transaction.',
        ],
      },
      {
        id: 'CR-17',
        name: 'Ch. 7 — Margin (Collateral) and Settlement',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Describe the rationale for collateral management.',
          'Describe the terms of a collateral agreement and features of a credit support annex (CSA) within the ISDA Master Agreement including threshold, initial margin, minimum transfer amount and rounding, haircuts, credit quality, and credit support amount.',
          'Calculate the credit support amount (margin) under various scenarios.',
          'Describe the role of a valuation agent.',
          'Describe the mechanics of collateral and the types of collateral that are typically used.',
          'Explain the process for the reconciliation of collateral disputes.',
          'Explain the features of a collateralization agreement.',
          'Differentiate between a two-way and one-way CSA agreement and describe how collateral parameters can be linked to credit quality.',
          'Explain aspects of collateral including funding, rehypothecation, and segregation.',
          'Explain how market risk, operational risk, and liquidity risk (including funding liquidity risk) can arise through collateralization.',
          'Describe the various regulatory capital requirements.',
        ],
      },
      {
        id: 'CR-18',
        name: 'Ch. 8 — Central Clearing',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Define a central counterparty (CCP) and describe the mechanics of central clearing.',
          'Explain the concept of novation under central clearing.',
          'Define netting, multilateral offset, and compression and provide examples of each.',
          'Describe the application and estimation of margin and default funds under central clearing.',
          'Discuss the risks faced by a CCP and the ways it manages its exposures.',
          'Provide examples of a loss waterfall.',
          'Explain the different methods of absorbing losses and managing the default of one or more members of a CCP.',
          'Compare bilateral and central clearing.',
          'Compare initial margin and default fund requirements for clearing members in relation to loss coverage, cost of clearing, and moral hazard.',
          'Describe the advantages and disadvantages of central clearing.',
        ],
      },
      {
        id: 'CR-19',
        name: 'Ch. 11 — Future Value and Exposure',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Describe and calculate the following metrics for credit exposure: expected mark-to-market, expected exposure, potential future exposure, expected positive exposure and negative exposure, effective expected positive exposure, and maximum exposure.',
          'Compare the characterization of credit exposure to VaR methods and describe additional considerations used in the determination of credit exposure.',
          'Identify factors that affect the calculation of the credit exposure profile and summarize the impact of collateral on exposure.',
          'Identify typical credit exposure profiles for various derivative contracts and combination profiles.',
          'Explain how payment frequencies and exercise dates affect the exposure profile of various securities.',
          'Explain the general impact of aggregation on exposure, and the impact of aggregation on exposure when there is correlation between transaction values.',
          'Describe the differences between funding exposure and credit exposure.',
          'Explain the impact of collateralization on exposure and assess the risk associated with the remargining period, threshold, and minimum transfer amount.',
          'Assess the impact of collateral on counterparty risk and funding, with and without segregation or rehypothecation.',
        ],
      },
      {
        id: 'CR-20',
        name: 'Ch. 17 — CVA',
        source: 'Jon Gregory, The xVA Challenge',
        los: [
          'Explain the motivation for and the challenges of pricing counterparty risk.',
          'Describe credit value adjustment (CVA).',
          'Calculate CVA and CVA as a spread with no wrong-way risk, netting, or collateralization.',
          'Evaluate the impact of changes in the credit spread and recovery rate assumptions on CVA.',
          'Describe debt value adjustment (DVA) and bilateral CVA (BCVA).',
          'Explain the differences between unilateral CVA (UCVA) and BCVA, and between unilateral DVA (UDVA) and BCVA.',
          'Calculate DVA, BCVA, and BCVA as a spread.',
          'Explain how netting can be incorporated into the CVA calculation.',
          'Define and calculate incremental CVA and marginal CVA and explain how to convert CVA into a running spread.',
          'Explain the impact of incorporating collateralization into the CVA calculation, including the impact of margin period of risk, thresholds, and initial margins.',
          'Describe wrong-way risk and contrast it with right-way risk.',
          'Identify examples of wrong-way risk and examples of right-way risk.',
          'Discuss the impact of collateral on wrong-way risk.',
          'Identify examples of wrong-way collateral.',
          'Discuss the impact of wrong-way risk on central counterparties (CCPs).',
          'Describe the various wrong-way modeling methods including hazard rate approaches, structural approaches, parametric approaches, and jump approaches.',
          'Explain the implications of central clearing on wrong-way risk.',
        ],
      },
      {
        id: 'CR-21',
        name: 'Ch. 4 — The Evolution of Stress Testing Counterparty Exposures',
        source: 'Siddique and Hasan, Stress Testing: Approaches, Methods, and Applications',
        los: [
          'Differentiate among current exposure, peak exposure, expected exposure, and expected positive exposure.',
          'Explain the treatment of counterparty credit risk (CCR) both as a credit risk and as a market risk and describe its implications for trading activities and risk management for a financial institution.',
          'Describe a stress test that can be performed on a loan portfolio, and on a derivative portfolio.',
          'Differentiate between stressed expected loss and stress loss of a credit portfolio, and calculate the stress loss on a loan portfolio and the stress loss on a derivative portfolio.',
          'Describe a stress test that can be performed on CVA.',
          'Calculate the stressed CVA and the stress loss on CVA.',
          'Calculate the DVA and explain how stressing DVA enters into aggregating stress tests of CCR.',
          'Describe the common pitfalls in stress testing CCR.',
        ],
      },
      {
        id: 'CR-22',
        name: 'Ch. 9 — Structured Credit Risk',
        source: 'Allan Malz, Financial Risk Management',
        los: [
          'Describe common types of structured products.',
          'Describe tranching and the distribution of credit losses in a securitization.',
          'Describe a waterfall structure in a securitization.',
          'Identify the key participants in the securitization process and describe conflicts of interest that can arise in the process.',
          'Calculate and evaluate one or two iterations of interim cashflows in a three-tiered securitization structure.',
          'Describe the treatment of excess spread in a securitization structure and estimate the value of the overcollateralization account at the end of each year.',
          'Explain the tests on the excess spread that a custodian must go through at the end of each year to determine the cash flow to the overcollateralization account and to the equity noteholders.',
          'Describe a simulation approach to calculating credit losses for different tranches in a securitization.',
          'Explain how the default probabilities and default correlations affect the credit risk in a securitization.',
          'Explain how default sensitivities for tranches are measured.',
          'Describe risk factors that impact structured products.',
          'Define implied correlation and describe how it can be measured.',
          'Identify the motivations for using structured credit products.',
        ],
      },
      {
        id: 'CR-23',
        name: 'Ch. 12 — An Introduction to Securitisation',
        source: 'Moorad Choudhry, Structured Credit Products, 2nd Ed.',
        los: [
          'Define securitization, describe the securitization process, and explain the role of participants in the process.',
          'Explain the terms over-collateralization, first-loss piece, equity piece, and cash waterfall within the securitization process.',
          'Analyze the differences in the mechanics of issuing securitized products using a trust versus an SPV and distinguish between the three main SPV structures: amortizing, revolving, and master trust.',
          'Explain the reasons for and the benefits of undertaking securitization.',
          'Describe and assess the various types of credit enhancements.',
          'Explain the various performance analysis tools for securitized structures and identify the asset classes they are most applicable to.',
          'Define and calculate the delinquency ratio, default ratio, monthly payment rate (MPR), debt service coverage ratio (DSCR), WAC, WAM, and WAL for relevant securitized structures.',
          'Explain the prepayment forecasting methodologies and calculate the CPR and PSA rate.',
        ],
      },
    ],
  },
  {
    id: 'ORR',
    name: 'Operational Risk and Resilience',
    weight: 20,
    color: '#f59e0b',
    chapters: [
      {
        id: 'ORR-1',
        name: 'Ch. 1 — Introduction to Operational Risk and Resilience',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Describe an operational risk management framework and assess the types of risks that can fall within the scope of such a framework.',
          'Describe the seven Basel II event risk categories and identify examples of operational risk events in each category.',
          'Explain characteristics of operational risk exposures and operational loss events, and challenges that can arise in managing operational risk due to these characteristics.',
          'Describe operational resilience, identify the elements of an operational resilience framework, and summarize regulatory expectations for operational resilience.',
        ],
      },
      {
        id: 'ORR-2',
        name: 'Ch. 2 — Risk Governance',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Explain the Basel regulatory expectations for the governance of an operational risk management framework.',
          'Describe and compare the roles of different committees and the board of directors in operational risk governance.',
          'Describe the "three lines of defense" model for operational risk governance and compare roles and responsibilities for each line of defense.',
          'Explain best practices and regulatory expectations for the development of a risk appetite for operational risk and for a strong risk culture.',
        ],
      },
      {
        id: 'ORR-3',
        name: 'Ch. 3 — Risk Identification',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Discuss different top-down and bottom-up approaches and tools for identifying operational risks.',
          'Describe best practices in extreme risk identification for operational risk.',
          'Describe and apply an operational risk taxonomy and give examples of different taxonomies of operational risks.',
          'Describe and apply the Level 1, 2, and 3 categories in the Basel operational risk taxonomy.',
        ],
      },
      {
        id: 'ORR-4',
        name: 'Ch. 4 — Risk Measurement and Assessment',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Explain best practices for the collection of operational loss data and reporting of operational loss incidents, including regulatory expectations.',
          'Explain operational risk-assessment processes and tools, including risk control self-assessments (RCSAs), likelihood assessment scales, and heatmaps.',
          'Describe the differences among key risk indicators (KRIs), key performance indicators (KPIs), and key control indicators (KCIs).',
          'Describe the use of factor-based models that quantitatively assess operational risk, and explain the application of the Swiss cheese model and the bowtie tool.',
          'Estimate operational risk exposures based on the fault tree model given probability assumptions.',
          'Describe approaches used to determine the level of operational risk capital for economic capital purposes, including their application and limitations.',
          'Describe and explain the steps to ensure a strong level of operational resilience, and to test the operational resilience of important business services.',
        ],
      },
      {
        id: 'ORR-5',
        name: 'Ch. 5 — Risk Mitigation',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Explain and compare different ways firms address their operational risk exposures.',
          'Compare different types of internal controls and provide examples of each type of internal control.',
          'Describe control automation, internal control design, and control testing, including risks and challenges that arise in these processes and ways to make them more effective.',
          'Describe methods to improve the quality of an operational process and reduce the potential for human error.',
          'Explain how operational risk can arise with new products, new business initiatives, or mergers and acquisitions, and describe ways to mitigate these risks.',
          'Identify and describe approaches firms should use to mitigate the impact of operational risk events.',
          'Describe methods for the transfer of operational risks and the management of reputational risk, and assess their effectiveness in different situations.',
        ],
      },
      {
        id: 'ORR-6',
        name: 'Ch. 6 — Risk Reporting',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Identify roles and responsibilities of different organizational committees, and explain how risk reports should be developed for each committee or business function.',
          'Describe components of operational risk reports and explain best practices in operational risk reporting.',
          'Describe challenges to reporting operational risks, including characteristics of operational loss data, and explain ways to overcome these challenges.',
          'Explain best practices for reporting risk exposures to regulators and external stakeholders.',
        ],
      },
      {
        id: 'ORR-7',
        name: 'Ch. 7 — Integrated Risk Management',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Describe the role of risk governance, risk appetite, and risk culture in the context of an ERM framework.',
          'Explain and differentiate between regulatory capital and economic capital requirements as prescribed in Basel regulations.',
          'Describe the elements of a sound stress-testing framework for financial institutions and explain best practices for stress testing.',
          'Explain challenges and considerations when developing and implementing models used in stress testing operational risk.',
        ],
      },
      {
        id: 'ORR-8',
        name: 'Cyber-resilience: Range of practices',
        source: 'Basel Committee on Banking Supervision, December 2018',
        los: [
          'Define cyber-resilience and compare recent regulatory initiatives in the area of cyber-resilience.',
          'Describe current practices by banks and supervisors in the governance of a cyber-risk management framework, including roles and responsibilities.',
          'Explain methods for supervising cyber-resilience, testing and incident response approaches, and cybersecurity and resilience metrics.',
          'Explain and assess current practices for the sharing of cybersecurity information between different types of institutions.',
          'Describe practices for the governance of risks of interconnected third-party service providers.',
        ],
      },
      {
        id: 'ORR-9',
        name: 'Ch. 9 — Case Study: Cyberthreats and Information Security Risks',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Provide examples of cyber threats and information security risks, and describe frameworks and best practices for managing cyber risks.',
          'Describe lessons learned from the Equifax case study.',
        ],
      },
      {
        id: 'ORR-10',
        name: 'Sound Management of Risks related to Money Laundering and Financing of Terrorism',
        source: 'Basel Committee on Banking Supervision, Revised July 2020',
        los: [
          'Explain best practices recommended by the Basel committee for the assessment, management, mitigation, and monitoring of ML/FT risks.',
          'Describe recommended practices for the acceptance, verification, and identification of customers at a bank.',
          'Explain practices for managing ML/FT risks in a group-wide and cross-border context.',
        ],
      },
      {
        id: 'ORR-11',
        name: 'Ch. 11 — Case Study: Financial Crime and Fraud',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Describe elements of a control framework to manage financial fraud risk and money laundering risk.',
          'Summarize the regulatory findings and describe the lessons learned from the USAA case study.',
        ],
      },
      {
        id: 'ORR-12',
        name: 'Guidance on Managing Outsourcing Risk',
        source: 'Board of Governors of the Federal Reserve System, December 2013',
        los: [
          'Explain how risks can arise through outsourcing activities to third-party service providers and describe elements of an effective program to manage outsourcing risk.',
          'Explain how financial institutions should perform due diligence on third-party service providers.',
          'Describe topics and provisions that should be addressed in a contract with a third-party service provider.',
        ],
      },
      {
        id: 'ORR-13',
        name: 'Ch. 13 — Case Study: Third-Party Risk Management',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Explain how risks related to the use of third parties can arise and describe characteristics of an effective third-party risk management framework.',
          'Describe the lessons learned from the presented case studies.',
        ],
      },
      {
        id: 'ORR-14',
        name: 'Ch. 14 — Case Study: Investor Protection and Compliance Risks in Investment Activities',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Summarize important regulations designed to protect investors in financial instruments, including MiFiD, MiFiD II, and Dodd-Frank.',
          'Describe lessons learned from the case studies involving violations of investor protection or compliance regulations.',
        ],
      },
      {
        id: 'ORR-15',
        name: 'Supervisory Guidance on Model Risk Management',
        source: 'Federal Deposit Insurance Corporation, June 2017',
        los: [
          'Describe model risk and explain how it can arise in the implementation of a model.',
          'Describe elements of an effective model risk management process.',
          'Explain best practices for the development and implementation of models.',
          'Describe elements of a strong model validation process and challenges to an effective validation process.',
        ],
      },
      {
        id: 'ORR-16',
        name: 'Ch. 16 — Case Study: Model Risk and Model Validation',
        source: 'GARP, Operational Risk and Resilience',
        los: [
          'Define a model and describe different ways that financial institutions can become exposed to model risk.',
          'Describe the role of the model risk management function and explain best practices in the model risk management and validation processes.',
          'Describe lessons learned from the three case studies involving model risk.',
        ],
      },
      {
        id: 'ORR-17',
        name: 'Stress Testing Banks',
        source: 'Til Schuermann, International Journal of Forecasting, 2014',
        los: [
          'Describe the evolution of the stress testing process and compare the methodologies of historical EBA, CCAR, and SCAP stress tests.',
          'Explain challenges in designing stress test scenarios, including the problem of coherence in modeling risk factors.',
          'Explain challenges in modeling a bank\'s revenues, losses, and its balance sheet over a stress test horizon period.',
        ],
      },
      {
        id: 'ORR-18',
        name: 'Ch. 17 — Risk Capital Attribution and Risk-Adjusted Performance Measurement',
        source: 'Crouhy, Galai, and Mark, The Essentials of Risk Management, 2nd Ed.',
        los: [
          'Define, compare, and contrast risk capital, economic capital, and regulatory capital and explain methods and motivations for using economic capital approaches to allocate risk capital.',
          'Describe the RAROC methodology and its use in capital budgeting.',
          'Calculate and interpret the RAROC for a project, loan, or loan portfolio and use RAROC to compare business unit performance.',
          'Explain challenges that arise when using RAROC for performance measurement, including choosing a time horizon, measuring default probability, and choosing a confidence level.',
          'Calculate the hurdle rate and apply this rate in making business decisions using RAROC.',
          'Calculate the adjusted RAROC for a project to determine its viability.',
          'Explain challenges in modeling diversification benefits, including aggregating a firm\'s risk capital and allocating economic capital to different business lines.',
          'Explain best practices in implementing an approach that uses RAROC to allocate economic capital.',
        ],
      },
      {
        id: 'ORR-19',
        name: 'Range of practices and issues in economic capital frameworks',
        source: 'Basel Committee on Banking Supervision, March 2009',
        los: [
          'Within the economic capital implementation framework, describe the challenges that appear in: Defining and calculating risk measures; Risk aggregation; Validation of models; Dependency modeling in credit risk; Evaluating counterparty credit risk; Assessing interest rate risk in the banking book.',
          'Describe the recommendations by BIS that supervisors should consider in order to make effective use of internal risk measures such as economic capital.',
          'Explain benefits and impacts of using an economic capital framework within the following areas: Credit portfolio management; Risk-based pricing; Customer profitability analysis; Management incentives.',
          'Describe best practices and assess key concerns for the governance of an economic capital framework.',
        ],
      },
      {
        id: 'ORR-20',
        name: 'Capital Planning at Large Bank Holding Companies',
        source: 'Board of Governors of the Federal Reserve System, August 2013',
        los: [
          'Describe the Federal Reserve\'s Capital Plan Rule and explain the seven principles of an effective capital adequacy process for BHCs subject to the Capital Plan Rule.',
          'Describe practices that can result in a strong and effective capital adequacy process for a BHC in the following areas: Risk identification; Internal controls, including model review and validation; Corporate governance; Capital policy, including setting of goals and targets and contingency planning; Stress testing and stress scenario design; Estimating losses, revenues, and expenses, including quantitative and qualitative methodologies; Assessing the impact of capital adequacy, including RWA and balance sheet projections.',
        ],
      },
      {
        id: 'ORR-21',
        name: 'Capital Regulation Before the Global Financial Crisis',
        source: 'Mark Carey, GARP Risk Institute, April 2019',
        los: [
          'Explain the motivations for introducing the Basel regulations, including key risk exposures addressed, and explain the reasons for revisions to Basel regulations over time.',
          'Explain the calculation of risk-weighted assets and the capital requirement per the original Basel I guidelines.',
          'Describe measures introduced in the 1995 and 1996 amendments, including guidelines for netting of credit exposures and methods for calculating market risk capital for assets in the trading book.',
          'Describe changes to the Basel regulations made as part of Basel II, including the three pillars.',
          'Compare the standardized IRB approach, the foundation IRB approach, and the advanced IRB approach for the calculation of credit risk capital under Basel II.',
          'Calculate credit risk capital under Basel II utilizing the IRB approach.',
          'Compare the basic indicator approach, the standardized approach, and the advanced measurement approach for the calculation of operational risk capital under Basel II.',
          'Summarize elements of the Solvency II capital framework for insurance companies.',
        ],
      },
      {
        id: 'ORR-22',
        name: 'Solvency, Liquidity, and Other Regulation After the Global Financial Crisis',
        source: 'Mark Carey, GARP Risk Institute, April 2019',
        los: [
          'Describe and calculate the stressed VaR introduced in Basel 2.5 and calculate the market risk capital charge.',
          'Explain the process of calculating the incremental risk capital charge for positions held in a bank\'s trading book.',
          'Describe the comprehensive risk (CR) capital charge for portfolios of positions that are sensitive to correlations between default risks.',
          'Define in the context of Basel III and calculate where appropriate: Tier 1 capital and its components; Tier 2 capital and its components; Required Tier 1 equity capital, total Tier 1 capital, and total capital.',
          'Describe the motivations for and calculate the capital conservation buffer and the countercyclical buffer, including special rules for G-SIBs.',
          'Describe and calculate ratios intended to improve the management of liquidity risk, including the required leverage ratio, the liquidity coverage ratio, and the net stable funding ratio.',
          'Describe the mechanics of contingent convertible bonds (CoCos) and explain the motivations for banks to issue them.',
          'Provide examples of legislative and regulatory reforms that were introduced after the 2007-2009 financial crisis.',
        ],
      },
      {
        id: 'ORR-23',
        name: 'High-level summary of Basel III reforms',
        source: 'Basel Committee on Banking Supervision, December 2017',
        los: [
          'Explain the motivations for revising the Basel III framework and the goals and impacts of the December 2017 reforms.',
          'Summarize the December 2017 revisions to the Basel III framework in the following areas: The standardized approach to credit risk; The internal ratings-based (IRB) approaches for credit risk; The CVA risk framework; The operational risk framework; The leverage ratio framework.',
          'Describe the revised output floor introduced as part of the Basel III reforms and approaches to be used when calculating the output floor.',
        ],
      },
      {
        id: 'ORR-24',
        name: 'Basel III: Finalising post-crisis reforms (Operational Risk)',
        source: 'Basel Committee on Banking Supervision, December 2017',
        los: [
          'Explain the elements of the new standardized approach to measure operational risk capital, including the business indicator, internal loss multiplier, and loss component, and calculate the operational risk capital requirement for a bank using this approach.',
          'Compare the Standardized Measurement Approach (SMA) to earlier methods of calculating operational risk capital, including the Advanced Measurement Approaches (AMA).',
          'Describe general and specific criteria recommended by the Basel Committee for the identification, collection, and treatment of operational loss data.',
        ],
      },
    ],
  },
  {
    id: 'LTR',
    name: 'Liquidity and Treasury Risk Measurement and Management',
    weight: 15,
    color: '#06b6d4',
    chapters: [
      {
        id: 'LTR-1',
        name: 'Ch. 24 — Liquidity Risk',
        source: 'John C. Hull, Risk Management and Financial Institutions, 5th Ed.',
        los: [
          'Explain and calculate liquidity trading risk via cost of liquidation and liquidity-adjusted VaR (LVaR).',
          'Identify examples of liquidity funding risk, funding sources, and lessons learned from real cases: Northern Rock, Ashanti Goldfields, and Metallgesellschaft.',
          'Evaluate Basel III liquidity risk ratios and BIS principles for sound liquidity risk management.',
          'Explain liquidity black holes and identify the causes of positive feedback trading.',
        ],
      },
      {
        id: 'LTR-2',
        name: 'Ch. 12 — Liquidity and Leverage',
        source: 'Allan Malz, Financial Risk Management',
        los: [
          'Differentiate between sources of liquidity risk and describe specific challenges faced by different types of financial institutions in managing liquidity risk.',
          'Summarize the asset-liability management process at a fractional reserve bank, including the process of liquidity transformation.',
          'Compare transactions used in the collateral market and explain risks that can arise through collateral market transactions.',
          'Describe the relationship between leverage and a firm\'s return profile (including the leverage effect), and explain the impact of different types of transactions on a firm\'s leverage and balance sheet.',
          'Describe and compare methods to measure and manage funding liquidity risk and transactions liquidity risk.',
          'Calculate the expected transactions cost and the spread risk factor for a transaction and calculate the liquidity adjustment to VaR for a position to be liquidated over a number of trading days.',
          'Discuss interactions between different types of liquidity risk and explain how liquidity risk events can increase systemic risk.',
        ],
      },
      {
        id: 'LTR-3',
        name: 'Ch. 6 — Early Warning Indicators',
        source: 'Venkat and Baird, Liquidity Risk Management: A Practitioner\'s Perspective',
        los: [
          'Evaluate the characteristics of sound Early Warning Indicators (EWI) measures.',
          'Identify EWI guidelines from banking regulators and supervisors (OCC, BCBS, Federal Reserve).',
          'Discuss the applications of EWIs in the context of the liquidity risk management process.',
        ],
      },
      {
        id: 'LTR-4',
        name: 'Ch. 10 — The Investment Function in Financial-Services Management',
        source: 'Peter Rose and Sylvia Hudgins, Bank Management & Financial Services, 9th Ed.',
        los: [
          'Compare various money market and capital market instruments and discuss their advantages and disadvantages.',
          'Identify and discuss various factors that affect the choice of investment securities by a bank.',
          'Apply investment maturity strategies and maturity management tools based on the yield curve and duration.',
        ],
      },
      {
        id: 'LTR-5',
        name: 'Ch. 11 — Liquidity and Reserves Management: Strategies and Policies',
        source: 'Peter Rose and Sylvia Hudgins, Bank Management & Financial Services, 9th Ed.',
        los: [
          'Calculate a bank\'s net liquidity position and explain factors that affect the supply and demand of liquidity at a bank.',
          'Compare strategies that a bank can use to meet demands for additional liquidity.',
          'Estimate a bank\'s liquidity needs through three methods (sources and uses of funds, structure of funds, and liquidity indicators).',
        ],
      },
      {
        id: 'LTR-6',
        name: 'Ch. 4 — Intraday Liquidity Risk Management',
        source: 'Venkat and Baird, Liquidity Risk Management: A Practitioner\'s Perspective',
        los: [
          'Identify and explain the uses and sources of intraday liquidity.',
          'Discuss the governance structure of intraday liquidity risk management.',
          'Differentiate between methods for tracking intraday flows and monitoring risk levels.',
        ],
      },
      {
        id: 'LTR-7',
        name: 'Ch. 6 — Monitoring Liquidity',
        source: 'Castagna and Fede, Measuring and Managing Liquidity Risk',
        los: [
          'Differentiate between deterministic and stochastic cash flows and provide examples of each.',
          'Describe and identify examples of liquidity options and explain the impact of liquidity options on a bank\'s liquidity position and its liquidity management process.',
          'Describe and apply the concepts of liquidity risk, funding cost risk, liquidity generation capacity, expected liquidity, and cash flow at risk.',
          'Interpret the term structure of expected cash flows and cumulative cash flows.',
          'Discuss the impact of available asset transactions on cash flows and liquidity generation capacity.',
        ],
      },
      {
        id: 'LTR-8',
        name: 'The Failure Mechanics of Dealer Banks',
        source: 'Darrell Duffie, Journal of Economic Perspectives, 2010',
        los: [
          'Compare and contrast the major lines of business in which dealer banks operate and the risk factors they face in each line of business.',
          'Identify situations that can cause a liquidity crisis at a dealer bank and explain responses that can mitigate these risks.',
          'Assess policy measures that can alleviate firm-specific and systemic risks related to large dealer banks.',
        ],
      },
      {
        id: 'LTR-9',
        name: 'Ch. 3 — Liquidity Stress Testing',
        source: 'Venkat and Baird, Liquidity Risk Management: A Practitioner\'s Perspective',
        los: [
          'Differentiate between various types of liquidity, including funding, operational, strategic, contingent, and restricted liquidity.',
          'Estimate contingent liquidity via the liquid asset buffer.',
          'Discuss liquidity stress test design issues such as scope, scenario development, assumptions, outputs, governance, and integration with other risk models.',
        ],
      },
      {
        id: 'LTR-10',
        name: 'Ch. 14 — Liquidity Risk Reporting and Stress Testing',
        source: 'Moorad Choudhry, The Principles of Banking',
        los: [
          'Describe best practices for the reporting of a bank\'s liquidity position.',
          'Compare and interpret different types of liquidity risk reports.',
          'Explain the process of reporting a liquidity stress test and interpret a liquidity stress test report.',
        ],
      },
      {
        id: 'LTR-11',
        name: 'Ch. 7 — Contingency Funding Planning',
        source: 'Venkat and Baird, Liquidity Risk Management: A Practitioner\'s Perspective',
        los: [
          'Discuss the relationship between contingency funding planning and liquidity stress testing.',
          'Describe best practices in the design of a sound contingency funding plan.',
          'Assess the key components of a contingency funding plan (governance and oversight, scenarios and liquidity gap analysis, contingent actions, monitoring and escalation, and data and reporting).',
        ],
      },
      {
        id: 'LTR-12',
        name: 'Ch. 13 — Managing Non-Deposit Liabilities',
        source: 'Peter Rose and Sylvia Hudgins, Bank Management & Financial Services, 9th Ed.',
        los: [
          'Distinguish between the various sources of non-deposit liabilities at a bank.',
          'Describe and calculate the available funds gap.',
          'Discuss factors affecting the choice of non-deposit funding sources.',
          'Calculate overall cost of funds using both the historical average cost approach and the pooled-funds approach.',
        ],
      },
      {
        id: 'LTR-13',
        name: 'Ch. 12 — Repurchase Agreements and Financing',
        source: 'Tuckman and Serrat, Fixed Income Securities, 3rd Ed.',
        los: [
          'Describe the mechanics of repurchase agreements (repos) and calculate the settlement for a repo transaction.',
          'Discuss common motivations for entering into repos, including their use in cash management and liquidity management.',
          'Explain how counterparty risk and liquidity risk can arise through the use of repo transactions.',
          'Assess the role of repo transactions in the collapses of Lehman Brothers and Bear Stearns during the 2007-2009 financial crisis.',
          'Compare the use of general and special collateral in repo transactions.',
          'Identify the characteristics of special spreads and explain the typical behavior of U.S. Treasury special spreads over an auction cycle.',
          'Calculate the financing advantage of a bond trading special when used in a repo transaction.',
        ],
      },
      {
        id: 'LTR-14',
        name: 'Liquidity Transfer Pricing: A Guide to Better Practice',
        source: 'Joel Grant, Financial Stability Board, BIS, 2011',
        los: [
          'Discuss the process of liquidity transfer pricing (LTP) and identify best practices for the governance and implementation of an LTP process.',
          'Discuss challenges that may arise for banks during the implementation of LTP.',
          'Compare the various approaches to liquidity transfer pricing (zero cost, average cost, and matched-maturity marginal cost).',
          'Describe the contingent liquidity risk pricing process and calculate the cost of contingent liquidity risk.',
        ],
      },
      {
        id: 'LTR-15',
        name: 'The US Dollar Shortage in Global Banking and the International Policy Response',
        source: 'McGuire and von Peter, BIS Working Papers, 2009',
        los: [
          'Identify the causes of the U.S. dollar shortage during the Great Financial Crisis.',
          'Evaluate the importance of assessing maturity/currency mismatches across the balance sheets of consolidated entities.',
          'Describe the policy response by international central banks to alleviate the U.S. dollar shortage and assess its effectiveness.',
        ],
      },
      {
        id: 'LTR-16',
        name: 'Covered Interest Parity Lost: Understanding the Cross-Currency Basis',
        source: 'Borio, McCauley, McGuire, and Sushko, BIS Quarterly Review, 2016',
        los: [
          'Differentiate between the mechanics of foreign exchange (FX) swaps and cross-currency swaps.',
          'Identify key factors that affect the cross-currency swap basis.',
          'Assess the causes of covered interest rate parity violations after the financial crisis of 2008.',
        ],
      },
      {
        id: 'LTR-17',
        name: 'Ch. 7 — Risk Management for Changing Interest Rates: Asset-Liability Management and Duration Techniques',
        source: 'Peter Rose and Sylvia Hudgins, Bank Management & Financial Services, 9th Ed.',
        los: [
          'Discuss how asset-liability management strategies can help a bank hedge against interest rate risk.',
          'Describe interest-sensitive gap management and apply this strategy to maximize a bank\'s net interest margin.',
          'Describe duration gap management and apply this strategy to protect a bank\'s net worth.',
          'Discuss the limitations of interest-sensitive gap management and duration gap management.',
        ],
      },
    ],
  },
  {
    id: 'IM',
    name: 'Risk Management and Investment Management',
    weight: 15,
    color: '#10b981',
    chapters: [
      {
        id: 'IM-1',
        name: 'Ch. 6 — Factor Theory',
        source: 'Andrew Ang, Asset Management: A Systematic Approach to Factor Investing',
        los: [
          'Describe factors that impact asset prices and explain the theory of factor risk premiums.',
          'Discuss the CAPM including its assumptions and explain how factor risk is addressed in the CAPM.',
          'Explain the implications of using the CAPM to value assets, including equilibrium and optimal holdings, exposure to factor risk, its treatment of diversification benefits, and shortcomings of the CAPM.',
          'Describe multifactor models and compare and contrast multifactor models to the CAPM.',
          'Explain how stochastic discount factors are created and apply them in the valuation of assets.',
          'Describe efficient market theory and explain how markets can be inefficient.',
        ],
      },
      {
        id: 'IM-2',
        name: 'Ch. 7 — Factors',
        source: 'Andrew Ang, Asset Management: A Systematic Approach to Factor Investing',
        los: [
          'Describe the process of value investing and explain why a value premium may exist.',
          'Explain how different macroeconomic risk factors, including economic growth, inflation, and volatility, affect asset returns and risk premiums.',
          'Assess methods of mitigating volatility risk in a portfolio and describe challenges that arise when managing volatility risk.',
          'Explain how dynamic risk factors can be used in a multifactor model of asset returns, using the Fama-French model as an example.',
          'Compare value and momentum investment strategies, including their return and risk profiles.',
        ],
      },
      {
        id: 'IM-3',
        name: 'Ch. 10 — Alpha (and the Low-Risk Anomaly)',
        source: 'Andrew Ang, Asset Management: A Systematic Approach to Factor Investing',
        los: [
          'Describe and evaluate the low-risk anomaly of asset returns.',
          'Define and calculate alpha, tracking error, the information ratio, and the Sharpe ratio.',
          'Explain the impact of benchmark choice on alpha and describe characteristics of an effective benchmark to measure alpha.',
          'Describe Grinold\'s fundamental law of active management, including its assumptions and limitations, and calculate the maximum attainable information ratio using this law.',
          'Apply a factor regression to construct a benchmark with multiple factors, measure a portfolio\'s sensitivity to those factors, and measure alpha against that benchmark.',
          'Explain how to use style analysis to handle time-varying factor exposures.',
          'Describe issues that arise when measuring alphas for nonlinear strategies.',
          'Compare the volatility anomaly and the beta anomaly and analyze evidence of each anomaly.',
          'Describe potential explanations for the risk anomaly.',
        ],
      },
      {
        id: 'IM-4',
        name: 'Ch. 14 — Portfolio Construction',
        source: 'Grinold and Kahn, Active Portfolio Management, 2nd Ed.',
        los: [
          'Describe the inputs to the portfolio construction process and explain challenges faced when using these inputs.',
          'Evaluate the motivation for and the methods used for refining alphas in the implementation process.',
          'Describe neutralization and the different approaches used for refining alphas to be neutral.',
          'Explain the implications of transaction costs on portfolio construction.',
          'Describe practical issues in portfolio construction, including the determination of an appropriate risk aversion, aversions to specific risks, and proper alpha coverage.',
          'Describe portfolio revisions and rebalancing, and analyze the tradeoffs between alpha, risk, transaction costs, and time horizon.',
          'Determine the optimal no-trade region for rebalancing with transaction costs.',
          'Evaluate the strengths and weaknesses of the following portfolio construction techniques: screens, stratification, linear programming, and quadratic programming.',
          'Describe dispersion, explain its causes, and describe methods for controlling forms of dispersion.',
        ],
      },
      {
        id: 'IM-5',
        name: 'Ch. 7 — Portfolio Risk: Analytical Methods',
        source: 'Philippe Jorion, Value-at-Risk, 3rd Ed.',
        los: [
          'Define, calculate, and compare the following portfolio VaR measures: diversified and undiversified portfolio VaR, individual VaR, incremental VaR, marginal VaR, and component VaR.',
          'Explain the impact of correlation on portfolio risk.',
          'Apply the concept of marginal VaR in making portfolio management decisions.',
          'Explain and calculate the risk-minimizing position and position that maximizes the ratio of expected return to risk.',
          'Explain the difference between risk management and portfolio management and describe how to use marginal VaR in portfolio management.',
        ],
      },
      {
        id: 'IM-6',
        name: 'Ch. 17 — VaR and Risk Budgeting in Investment Management',
        source: 'Philippe Jorion, Value-at-Risk, 3rd Ed.',
        los: [
          'Define risk budgeting.',
          'Describe the impact of horizon, turnover, and leverage on the risk management process in the investment management industry.',
          'Describe the investment process of large investors such as pension funds.',
          'Describe the risk management challenges associated with investments in hedge funds.',
          'Describe and compare the following types of risk: absolute risk, relative risk, policy-mix risk, active management risk, funding risk, and sponsor risk.',
          'Explain the use of VaR to monitor risk.',
          'Explain how VaR can be used in the development of investment guidelines and for improving the investment process.',
          'Describe the risk budgeting process and calculate risk budgets across asset classes and active managers.',
        ],
      },
      {
        id: 'IM-7',
        name: 'Ch. 24 — Portfolio Performance Evaluation',
        source: 'Bodie, Kane, and Marcus, Investments, 12th Ed.',
        los: [
          'Differentiate between the time-weighted and dollar-weighted returns of a portfolio and describe their appropriate uses.',
          'Describe risk-adjusted performance measures, such as Sharpe\'s measure, Treynor\'s measure, Jensen\'s measure (Jensen\'s alpha), and the information ratio, and identify the circumstances under which the use of each measure is most relevant.',
          'Describe the uses for the Modigliani-squared and Treynor\'s measure in comparing two portfolios and the graphical representation of these measures.',
          'Determine the statistical significance of a performance measure using standard error and the t-statistic.',
          'Describe style analysis.',
          'Explain the difficulties in measuring the performance of actively managed portfolios.',
          'Describe performance manipulation and the problems associated with using conventional performance measures.',
          'Describe techniques to measure the market timing ability of fund managers with a regression and with a call option model and calculate a manager\'s return due to market timing.',
          'Describe and apply performance attribution procedures, including the asset allocation decision, sector and security selection decision, and the aggregate contribution.',
        ],
      },
      {
        id: 'IM-8',
        name: 'Ch. 12 — Hedge Fund Investment Strategies',
        source: 'Stowell and Stowell, Investment Banks, Hedge Funds, and Private Equity, 4th Ed.',
        los: [
          'Describe and compare different types of equity-based and macro hedge fund strategies and explain their return and risk profiles.',
          'Compare different types of arbitrage strategies and describe the mechanics of convertible arbitrage strategies.',
          'Describe the mechanics and risks of event-driven strategies such as merger arbitrage.',
          'Explain the mechanics of a distressed securities strategy, and describe challenges, risks and considerations that may arise when implementing this strategy.',
        ],
      },
      {
        id: 'IM-9',
        name: 'Ch. 14 — Risk, Regulation and Organizational Structure',
        source: 'Stowell and Stowell, Investment Banks, Hedge Funds, and Private Equity, 4th Ed.',
        los: [
          'Describe different risks faced by investors in hedge funds.',
          'Explain how the activities of hedge funds and exposure to hedge funds can increase systemic risk.',
          'Summarize different approaches taken by regulators to mitigate risks related to hedge funds.',
          'Describe a typical organizational structure for a hedge fund and explain motivations for adopting this structure.',
        ],
      },
      {
        id: 'IM-10',
        name: 'The Last Mile: The Rise and Risks of Private Credit',
        source: 'IMF Global Financial Stability Report, April 2024',
        los: [
          'Describe characteristics of private credit, including its typical investors and borrowers, and compare private credit to other types of loans and fixed-income instruments.',
          'Explain the return profile and growth profile of the private credit asset class, and compare the historical returns of private credit to those of other asset classes.',
          'Describe and assess the risks and vulnerabilities related to private credit, and explain how private credit can pose risks to financial stability.',
          'Assess potential policy recommendations that could help mitigate the risks associated with private credit.',
        ],
      },
      {
        id: 'IM-11',
        name: 'Ch. 3 — Private Markets Investing',
        source: 'Demaria et al., Asset Allocation and Private Markets',
        los: [
          'Explain the motivations for investors to invest in private markets.',
          'Describe different investment structures that can be used to invest in private assets and compare their characteristics.',
          'Apply and compare different methods to measure the performance of private equity investments and describe their advantages and disadvantages.',
          'Explain how different risks can arise for investors in private markets and assess how these risks can be measured.',
          'Describe the practice of co-investing in private markets and assess its advantages and disadvantages.',
          'Explain benefits and challenges of investing in private markets through an intermediated investment vehicle such as a private equity or private debt fund.',
        ],
      },
      {
        id: 'IM-12',
        name: 'Ch. 12 — Performing Due Diligence on Specific Managers and Funds',
        source: 'Kevin R. Mirabile, Hedge Fund Investing, 2nd Ed.',
        los: [
          'Identify reasons for the failures of hedge funds in the past.',
          'Explain elements of the due diligence process used to assess investment managers.',
          'Identify themes and questions investors can consider when evaluating a hedge fund manager.',
          'Describe criteria that can be evaluated in assessing a hedge fund\'s risk management process.',
          'Explain how due diligence can be performed on a hedge fund\'s operational environment.',
          'Explain how a hedge fund\'s business model risk and its fraud risk can be assessed.',
          'Describe elements that can be included as part of a due diligence questionnaire.',
        ],
      },
      {
        id: 'IM-13',
        name: 'Ch. 20 — Distress Symptoms and Remedies',
        source: 'Roberto Ippolito, Private Capital Investing',
        los: [
          'Explain different reasons why firms may experience financial distress and identify potential indicators of distress.',
          'Describe methods firms can use to remedy a financial distress situation at different stages of distress and explain the potential implications and challenges to using each method.',
          'Summarize potential legal challenges that can arise when a firm is in financial distress or is going through a restructuring.',
        ],
      },
      {
        id: 'IM-14',
        name: 'Madoff: A Riot of Red Flags',
        source: 'Gregoriou and Lhabitant, EDHEC Publication, 2009',
        los: [
          'Explain the history of Bernie Madoff\'s hedge fund and describe the fund\'s reported strategy and its reported performance.',
          'Identify characteristics of Bernie Madoff\'s hedge fund that can serve as warning signs or potential "red flags" and explain how they can indicate potential fraud risk.',
        ],
      },
      {
        id: 'IM-15',
        name: 'Ch. 5 — Market-Driven Scenarios: An Approach for Plausible Scenario Construction',
        source: 'Bennett W. Golub, BlackRock\'s Guide to Fixed-Income Risk Management',
        los: [
          'Describe and evaluate the market-driven scenario (MDS) approach used to develop scenarios for stress testing investment portfolios.',
          'Describe the scenario z-score, the volatility z-score, the correlation z-score, and the Mahalanobis distance, and explain how these are used in estimating the likelihood of occurrence and magnitude of scenarios.',
          'Explain steps in the process of defining and developing market-driven scenarios, and describe the application of the MDS approach in the example provided.',
          'Describe challenges and considerations that may arise when implementing the market-driven scenario approach.',
        ],
      },
      {
        id: 'IM-16',
        name: 'Ch. 7 — Liquidity Risk Management',
        source: 'Bennett W. Golub, BlackRock\'s Guide to Fixed-Income Risk Management',
        los: [
          'Explain best practices for managing liquidity risk in an investment fund.',
          'Explain potential challenges fund managers face when managing liquidity risk in fixed-income portfolios, including challenges related to data modeling.',
          'Describe and apply different approaches to model asset liquidity, including an approach to modeling infrequently traded bonds and the t-cost model to calculate transaction costs for corporate bonds.',
          'Identify examples of extraordinary measures that regulators may allow funds to take to meet unanticipated redemption requests, and explain when each measure may be allowed.',
          'Explain approaches to manage and model redemption risk in an investment fund, including the redemption waterfall, approaches to model a fund\'s level of redemption-at-risk, and approaches to optimize liquidity to meet redemption requests.',
        ],
      },
      {
        id: 'IM-17',
        name: 'Ch. 13 — Illiquid Assets',
        source: 'Andrew Ang, Asset Management: A Systematic Approach to Factor Investing',
        los: [
          'Evaluate the characteristics of illiquid markets.',
          'Discuss the relationship between market imperfections and illiquidity.',
          'Assess the impact of biases on reported returns for illiquid assets.',
          'Explain the process of unsmoothing returns and the effects of unsmoothing.',
          'Compare illiquidity risk premiums across and within asset categories.',
          'Evaluate the impact of allocating illiquid assets to a portfolio, including the impact on rebalancing and trading and on optimizing the proportion of illiquid assets.',
        ],
      },
    ],
  },
  {
    id: 'CI',
    name: 'Current Issues in Financial Markets',
    weight: 10,
    color: '#ef4444',
    chapters: [
      {
        id: 'CI-1',
        name: 'Advances in Artificial Intelligence: Implications for Capital Markets Activities',
        source: 'IMF, October 2024',
        los: [
          'Describe current uses of AI and machine learning (ML) in capital markets, and potential future uses of sophisticated AI models including GenAI.',
          'Explain the implications of further adoption of AI on market dynamics.',
          'Explain the implications of further adoption of AI on financial stability.',
          'Describe best practices for regulators pertaining to AI, including the use of AI by supervisors and recommendations for policy on the use of AI by regulated entities.',
        ],
      },
      {
        id: 'CI-2',
        name: 'The Financial Stability Implications of Artificial Intelligence',
        source: 'FSB, November 2024',
        los: [
          'Explain key developments in AI since 2017, differentiating between supply-side drivers and demand-side drivers.',
          'Identify and analyze existing and emerging AI use cases in financial services, including industry use cases as well as regulatory and supervisory use cases.',
          'Assess the potential implications of AI for financial stability, with a focus on the following vulnerabilities: Third-party dependencies and service provider concentration; Market correlations; Cyber risks; Model risk, data, and governance; Other vulnerabilities, such as fraud, disinformation, and misalignment.',
        ],
      },
      {
        id: 'CI-3',
        name: 'The Global Drivers of Private Credit',
        source: 'BIS, February 2025',
        los: [
          'Describe the structure and characteristics of private credit funds, as well as the patterns in the global growth of the asset class.',
          'Discuss the potential drivers of private credit growth and interpret regression results about their impact.',
          'Compare private credit loans with bank loans and assess how changes in cost of equity, cost of debt, and leverage have influenced the competitive dynamics between them.',
        ],
      },
      {
        id: 'CI-4',
        name: 'Global Financial Stability Report, Chapter 2 — Geopolitical Risk',
        source: 'IMF, April 2025',
        los: [
          'Identify and explain the key channels through which geopolitical risk influences asset prices and financial stability and discuss policy measures to address potential consequences.',
          'Analyze how global geopolitical risk events affect countries, sectors, and asset classes differently, including their varying impacts on commodity importers and exporters.',
          'Assess the stock market responses to different domestic and global geopolitical risk events, including Russia\'s invasion of Ukraine and the U.S.-China trade tensions, and explain the cross-border effects of these events.',
          'Evaluate the effects of geopolitical shocks on sovereign risk premiums.',
          'Explain how investors price geopolitical risk in equity and option markets, including changes in downside risk and tail-risk premiums.',
          'Describe the implications of geopolitical risk exposure for the resilience of banks and nonbank financial institutions, including effects on equity valuations, lending, and investment fund flows.',
        ],
      },
      {
        id: 'CI-5',
        name: 'Annual Economic Report 2023, Section 2: Monetary and Fiscal Policy',
        source: 'BIS, June 2023',
        los: [
          'Compare and contrast the channels through which fiscal policy and monetary policy influence a country\'s economic activity and financial markets, and define the "region of stability" in terms of their joint policy stances.',
          'Describe the consequences of breaching the boundaries of the region of stability, and how these consequences have evolved over time in advanced economies and in emerging market economies.',
          'Describe the risks that global economies face as a result of high public debt levels, including the potential for these high debt levels, in combination with other factors, to drive tension between fiscal policy and monetary policy.',
        ],
      },
      {
        id: 'CI-6',
        name: 'Regulating the Crypto Ecosystem: The Case of Unbacked Crypto Assets',
        source: 'IMF Fintech Notes, September 2022',
        los: [
          'Define and describe crypto assets, including the categories broadly used by global financial regulators to classify them.',
          'Evaluate the key components within the crypto ecosystem, the potential risks generated by these components, and potential regulatory responses to address those risks.',
          'Identify and describe some of the global approaches to the regulation of unbacked crypto assets, including the BCBS\' proposed treatment of banks\' exposures to crypto assets.',
          'Examine the considerations and steps introduced by the Bali Fintech Agenda (BFA) for developing a regulatory framework for crypto assets.',
        ],
      },
      {
        id: 'CI-7',
        name: 'Tokenization and Financial Market Inefficiencies',
        source: 'IMF Fintech Notes, January 2025',
        los: [
          'Explain the process of tokenization and describe the fundamental features of tokenized assets and digital ledgers.',
          'Describe frictions and inefficiencies that can arise during different phases of an asset\'s lifecycle and explain how the different features of tokenization can both increase and mitigate risks related to these frictions.',
          'Explain how the use of tokenization and digital ledgers can impact financial market externalities, including those related to the transmission of shocks across the financial system, investments in market infrastructure, and network and knowledge effects.',
          'Explain how the proliferation of distributed ledger technologies can impact retail investors and brokerage firms.',
          'Compare different models and methods that are currently available to achieve sharedness, programmability, and trust on a ledger, and describe the conditions under which trust can fail in such models.',
        ],
      },
      {
        id: 'CI-8',
        name: 'Digital Resilience and Financial Stability',
        source: 'Jose Ramon Martinez, Banco de Espana, April 2023',
        los: [
          'Describe characteristics of cyber risks and information/communication technology (ICT) risks faced by financial institutions.',
          'Assess the interactions between cyber and ICT risks and financial risks and explain how cyber and ICT risk events at financial institutions can lead to systemic financial risk.',
          'Describe potential macroprudential tools and policy measures that can be used to address cyber risks and ICT risks and explain challenges to the adoption of each one.',
        ],
      },
    ],
  },
];

export function getLOKey(chapterId, loIndex) {
  return `${chapterId}_${loIndex}`;
}

export function getEmptyMethodState() {
  return { reading: false, socratic: false, video: false, portal: false, llm: false };
}

export function computeStats(subjects, progress) {
  let totalLOs = 0;
  let totalChecks = 0;
  let checkedCount = 0;

  for (const subject of subjects) {
    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        totalLOs++;
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const vals = Object.values(state);
        totalChecks += vals.length;
        checkedCount += vals.filter(Boolean).length;
      }
    }
  }

  return { totalLOs, totalChecks, checkedCount };
}

export function computeDetailedStats(subjects, progress) {
  const bySubject = {};
  const byMethod = {};
  let totalLOs = 0, totalChecked = 0, totalChecks = 0, losDone = 0, losTouched = 0;

  STUDY_METHODS.forEach(m => { byMethod[m.id] = { done: 0, total: 0 }; });

  for (const subject of subjects) {
    bySubject[subject.id] = { los: 0, losDone: 0, losTouched: 0, checked: 0, total: 0, byMethod: {} };
    STUDY_METHODS.forEach(m => { bySubject[subject.id].byMethod[m.id] = { done: 0, total: 0 }; });

    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const entries = Object.entries(state);
        const doneCount = entries.filter(([, v]) => v).length;
        const isFullyDone = doneCount === entries.length;
        const isTouched = doneCount > 0;

        totalLOs++;
        bySubject[subject.id].los++;
        if (isFullyDone) { losDone++; bySubject[subject.id].losDone++; }
        if (isTouched) { losTouched++; bySubject[subject.id].losTouched++; }

        for (const [methodId, done] of entries) {
          totalChecks++;
          bySubject[subject.id].total++;
          byMethod[methodId].total++;
          bySubject[subject.id].byMethod[methodId].total++;
          if (done) {
            totalChecked++;
            bySubject[subject.id].checked++;
            byMethod[methodId].done++;
            bySubject[subject.id].byMethod[methodId].done++;
          }
        }
      }
    }
  }

  const overallPct = totalChecks > 0 ? Math.round((totalChecked / totalChecks) * 100) : 0;
  return { totalLOs, totalChecked, totalChecks, losDone, losTouched, overallPct, bySubject, byMethod };
}

export function getFocusChapters(subjects, progress, count = 5) {
  const chapters = [];
  for (const subject of subjects) {
    for (const chapter of subject.chapters) {
      let checked = 0, total = 0;
      for (let i = 0; i < chapter.los.length; i++) {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const vals = Object.values(state);
        checked += vals.filter(Boolean).length;
        total += vals.length;
      }
      const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
      chapters.push({ chapter, subject, pct, checked, total });
    }
  }
  // Return untouched or in-progress chapters (not fully done)
  return chapters
    .filter(c => c.pct < 100)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, count);
}

export function getNearlyDoneChapters(subjects, progress, count = 4) {
  const chapters = [];
  for (const subject of subjects) {
    for (const chapter of subject.chapters) {
      let checked = 0, total = 0;
      for (let i = 0; i < chapter.los.length; i++) {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const vals = Object.values(state);
        checked += vals.filter(Boolean).length;
        total += vals.length;
      }
      const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
      chapters.push({ chapter, subject, pct, checked, total });
    }
  }
  return chapters
    .filter(c => c.pct > 0 && c.pct < 100)
    .sort((a, b) => b.pct - a.pct)
    .slice(0, count);
}
