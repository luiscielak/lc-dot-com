// Real published data. Sources: before/ app screenshots (Oct 24 2026) + investor.vanguard.com/advice (fetched Oct 24 2026).
const TIERS = [
  {name:'Digital Advisor', blurb:'Automated investing with both funds and ETF-based portfolios.', min:'$100', minFn:1, feeQ:'Approximately', fee:'$15-$16', feeFn:2,
   waiver:true, advisor:false, dedicated:false, specialists:false, apyLabel:'Cash Plus APY', apy:'3.50%', active:true, tlh:true, trust:false, ters:false, estate:false, cta:'Explore Digital Advisor'},
  {name:'Personal Advisor', blurb:'Access to professional financial advisors.', min:'$50,000', minFn:1, feeQ:'Approximately', fee:'$30-$31', feeFn:2,
   waiver:false, advisor:true, dedicated:false, specialists:false, apyLabel:'Cash Plus Enhanced APY', apy:'3.65%', active:true, tlh:true, trust:false, ters:false, estate:false, cta:'Explore Personal Advisor'},
  {name:'Personal Advisor Select', blurb:'A dedicated Certified Financial Planner\u2122 (CFP\u00ae).', min:'$500,000', minFn:null, feeQ:'No more than', fee:'$30', feeFn:4,
   waiver:false, advisor:true, dedicated:true, specialists:false, apyLabel:'Cash Plus Enhanced APY', apy:'3.65%', active:true, tlh:true, trust:true, ters:true, estate:false, cta:'Explore Personal Advisor Select'},
  {name:'Wealth Management', blurb:'All the benefits of Personal Advisor Select.', min:'$5M+', minFn:null, feeQ:'No more than', fee:'$30', feeFn:4,
   waiver:false, advisor:true, dedicated:true, specialists:true, apyLabel:'Cash Plus Enhanced APY', apy:'3.65%', active:true, tlh:true, trust:true, ters:true, estate:true, cta:'Explore Wealth Management'},
];
// Row labels: exact app wording (before-2 / before-4). Order fixed on every card.
const FEATURES = [
  {key:'waiver', label:'No advisory fees for 90 days', fn:3},
  {key:'advisor', label:'Access to an advisor'},
  {key:'dedicated', label:'Access to a dedicated advisor'},
  {key:'specialists', label:'Access to a dedicated team of specialists'},
  {key:'apy', label:'APY on Cash Plus Account', value:true, fn:'*'},
  {key:'active', label:'Active portfolio options'},
  {key:'tlh', label:'Automated tax-loss harvesting', fn:5},
  {key:'trust', label:'Personal trust services'},
  {key:'ters', label:'Tax-Efficient Retirement Strategy'},
  {key:'estate', label:'Legacy & estate planning'},
];
// Verbatim disclosure text from investor.vanguard.com/advice.
const DISCLOSURES = {
  1:{title:'Minimum to qualify', text:'Enrollments in Vanguard Digital Advisor require at least $100 in each Vanguard Brokerage Account. For each account you wish to enroll, the entire balance must be in certain allowable investment types (based on eligibility screening by Digital Advisor at the time of enrollment) and/or the brokerage account\u2019s settlement fund. Enrollments in Personal Advisor require an aggregate $50,000 balance or greater in eligible Vanguard Brokerage Accounts.'},
  2:{title:'Annual advisory fee', text:'Vanguard Digital Advisor charges Vanguard Brokerage Accounts an annual gross advisory fee of 0.20% for its all-index investment options and 0.25% for an active/index mix. Vanguard Personal Advisor charges Vanguard Brokerage Accounts an annual gross advisory fee of 0.35% for its all-index investment options and 0.40% for an active/index mix. These services reduce those fees by the amount of revenue that Vanguard (or a Vanguard affiliate) retains from your portfolio in order to calculate your net advisory fee. Note that this fee doesn\u2019t include investment expense ratios\u2014such as fees paid to the funds\u2019 third-party managers, which aren\u2019t credited.'},
  3:{title:'No advisory fees for 90 days', text:'The introductory waiver period for Vanguard Digital Advisor\u2019s net advisory fee begins when the first account\u2019s enrollment is complete and ends after the close of the first billing period (generally 90 days), which is specific to each client. This fee-waiver offer may be modified or discontinued anytime at the sole discretion of Vanguard Advisers, Inc. All costs associated with fund expense ratios still apply at all times.'},
  4:{title:'Annual advisory fee', text:'Vanguard Personal Advisor Select and Vanguard Personal Advisor Wealth Management charge fees based on a tiered fee schedule (maximum 0.30%) calculated as an average advisory fee on all advised assets. Note that this fee doesn\u2019t include investment expense ratios.'},
  5:{title:'Automated tax-loss harvesting', text:'Vanguard can help determine if tax-loss harvesting is appropriate for your specific situation. Tax-loss harvesting is included in your Vanguard advisory fee. Tax-loss harvesting involves certain risks, including, among others, the risk that the new investment could have higher costs than the original investment and could introduce portfolio tracking error into your accounts. There may also be unintended tax implications.'},
  '*':{title:'APY on Cash Plus Account', text:'The Bank Sweep Program Enhanced APY (annual percentage yield) is 3.65% as of October 24, 2026. The APY will vary and may change at any time. Vanguard Cash Plus Account is a brokerage account offered by Vanguard Brokerage Services, a division of Vanguard Marketing Corporation, member FINRA and SIPC.'},
};
window.VG={TIERS,FEATURES,DISCLOSURES};
