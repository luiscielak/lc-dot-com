window.XP_X = [["The app’s native Explore tab, where investors start comparing advice.", "Four tiers, with minimums from $100 to $5M+. The entry point was native; what it opened wasn’t."], ["The old comparison: a web page inside the app.", "Long stacked cards, buried key numbers and far-off footnotes made comparing fees a memory test."], ["Native tier cards you swipe through.", "Every card has the same 12 rows in the same order, minimum and fee first, so a swipe compares like for like."], ["The same rows as a table, with all four tiers at once.", "People compare differently, so they choose the view. Row labels stay pinned while the tiers scroll."], ["Disclosures in a bottom sheet, one tap from the number they explain.", "Legal text can’t be cut, but it can move. Markers keep a 44pt tap target even though they render at 18pt."], ["The components behind the screens.", "One platform-agnostic spec for iOS and Android, proposed as design system patterns. The proposal was accepted."]];
window.XP = { caseStudy:'https://luiscielak.com/work/making-compare-actually-compare', accent:'#C20029', steps:[
  {hot:[{sel:'#advice-card',hint:'Tap “Advice that’s right for you”'}]},
  {hot:[{sel:'[data-wvfn]',hint:'Tap a footnote number: it jumps away from the content'}]},
  {hot:[{sel:'#dots [data-dot="1"]',hint:'Swipe or tap the dots to compare tiers'},{sel:'[data-mode="table"]',hint:'Switch to Table'}]},
  {hot:[{sel:'#tablewrap .fn',hint:'Tap a footnote marker'}]},
  {hot:[{opt:1,sel:'#sh-all',hint:'See all disclosures'}]},
  {hint:'Cards, table and sheet are one component set. Toggle Design notes for the thinking.'}
]};
XP.steps.forEach((st,i)=>{ st.x = XP_X[i]; });
