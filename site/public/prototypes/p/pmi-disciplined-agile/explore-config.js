window.XP_X = [["A reconstruction of how scattered the Disciplined Agile content felt to learners.", "Research showed people learned outside work hours, on their phones. So the redesign starts on mobile and answers “what do I do next?” on every screen."], ["The Tool Kit home: one search, browse by topic, and an Option of the Day.", "Option of the Day gives a reason to open the app for two minutes on a commute. Purple carries the frame so the colorful content stands out."], ["One search field that opens with recent searches and the phases.", "A critique asked why there were two kinds of search. Now there’s one."], ["The decision tree, kept on the phone.", "Instead of hiding the hardest diagram, the tree becomes the navigation, and the panel below follows what you tap."], ["The map pans to a decision and shows its options.", "Critique notes asked what a decision point is and how to do each step, so there’s an inline explainer and step-by-step guidance you can save."], ["Map, Steps and Checklist as tabs, with outcomes you can tick off.", "Tabs cut the scrolling. Checkboxes, not bullets, because they save progress."], ["A dashboard: where you are, what’s next and how far you’ve come.", "Discovery to credentialing on one path, so nobody switches systems to find the next step. The values are sample data."], ["The same map on desktop, with every level visible at once.", "Same components and tokens as the phone, using the extra room instead of panning."], ["Color ramps, icons, tree pills and option cards, labelled.", "One system serves both phone and desktop."]];
window.XP = { caseStudy:'https://luiscielak.com/work/pmi-disciplined-agile', accent:'#1F6FEB', steps:[
  {hint:'The old browser had no clear way in. Click Next for the redesign.'},
  {hot:[{sel:'.sfield[data-go="search"]',hint:'Tap search'}]},
  {hot:[{sel:'[data-rq="User stories"]',hint:'Try a suggested search'},{sel:'.orow[data-opt]',hint:'Open a result'}]},
  {hot:[{sel:'.tp[data-node="ux"]',hint:'Tap a goal on the map'}]},
  {hot:[{sel:'[data-opt]',hint:'Pick an option to compare trade-offs'},{sel:'[data-save]',hint:'Save it to your journey'}]},
  {hot:[{sel:'[data-tab="check"]',hint:'Open the checklist'},{sel:'[data-ck]',hint:'Tick a step'}]},
  {hot:[{sel:'[data-tip="stages"]',hint:'Tap “What is this?”'}]},
  {hot:[{sel:'[data-node]',hint:'Click a node on the desktop map'}]},
  {hint:'Mobile and desktop share one component set. Toggle Design notes for the thinking.'}
]};
XP.steps.forEach((st,i)=>{ st.x = XP_X[i]; });
