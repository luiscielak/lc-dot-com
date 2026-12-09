// Disciplined Agile Tool Kit · sample content for a private, local-only prototype.
// Sources (Luis's own case-study images on luiscielak.com, "Streamlining Certification: A Mobile-First Learning Journey"):
//   wireframes.png  = grayscale Tool Kit home, laptop + phone (titles, topics, Popular Options + their one-liners, Popular Process Goals)
//   shipped.png     = shipped Tool Kit: Explore map on desktop, Option of the Day on phone (date, UX options, "Inception Phase", Share)
//   cover.jpg       = shipped phone home (search placeholder, topic circles incl. IT Operations, End-of-life-cycle testing)
//   critique.png    = Miro critique of Explore Scope (decision points, overview text, process outcomes, key points, sticky notes)
//   sketch-scope.jpg / sketch-search.jpg = notebook sketches (Steps/Saved/Share, "Do this first / Then do these", recent searches, browse by phase)
//   system.png      = design-system board (color ramps, line icons, tree pills, gradient option cards)
// Anything marked FILL (comment) or fill:1 (field) is mine: the source was cut off, illegible, or silent. Listed under Gaps in the hand-off.
// No result metrics anywhere: the case study marks them as disputed.
window.DA = {
  brand: {title:'Tool Kit', sub:'Disciplined Agile', search:'Techniques, Roles, Skills and More'},
  // cover.jpg: Inception, Construction, Transition, Ongoing, IT Operations · wireframes.png adds DevOps, Enterprise, Value Stream
  topics: [
    {id:'inception', l:'I', name:'Inception', c:'violet'},
    {id:'construction', l:'C', name:'Construction', c:'teal'},
    {id:'transition', l:'T', name:'Transition', c:'green'},
    {id:'ongoing', l:'O', name:'Ongoing', c:'orange'},
    {id:'itops', l:'IO', name:'IT Operations', c:'aqua'},
    {id:'devops', l:'D', name:'DevOps', c:'blue'},
    {id:'enterprise', l:'E', name:'Enterprise', c:'red'},
    {id:'valuestream', l:'VS', name:'Value Stream', c:'yellow'},
  ],
  // Option of the Day: title + one-liner from shipped.png; date as printed on that screen.
  ootd: {id:'uiflow', date:'JUL 22, 2022'},
  options: {
    uiflow:  {name:'User interface (UI) flow diagram', sum:'Explores how the various screens and reports all fit together.', c:'aqua', icon:'flow', phase:'Inception', goal:'Explore Scope'},
    persona: {name:'Persona', sum:'Create detailed descriptions of fictional people who fill roles as stakeholders.', c:'orange', icon:'persona', phase:'Inception', goal:'Explore Scope'},
    backlog: {name:'Agile Backlog', sum:'Work items are managed as an ordered list/stack.', c:'violet', icon:'backlog', phase:'Construction', goal:'Explore Scope'},
    storymap:{name:'User Story Map', sum:'User stories are organized to indicate their epic and release.', c:'yellow', icon:'storymap', phase:'Inception', goal:'Explore Scope'},
    sprint:  {name:'Design Sprint', sum:'Solving problems through designing, prototyping, and testing ideas with users.', c:'teal', icon:'sprint', phase:'Inception', goal:'Explore Scope'},
    mindmap: {name:'Mind Map', sum:'Brainstorm and organize ideas and concepts.', c:'green', icon:'mindmap', phase:'Inception', goal:'Explore Scope'},
    eolt:    {name:'End-of-life-cycle testing', sum:'Any testing activities that occur during Transition.', c:'green', icon:'cycle', phase:'Transition', goal:'Develop Test Strategy'},
    // Explore (UX) options from the shipped desktop map (shipped.png). Summaries FILL.
    uihi:    {name:'UI prototype (high fidelity)', fill:1, sum:'A realistic, clickable prototype to validate look, feel and flow with end users.', c:'blue', icon:'proto', phase:'Inception', goal:'Explore Scope', fill:true},
    uilo:    {name:'UI prototype (low fidelity)', fill:1, sum:'Paper or grayscale screens to test structure before investing in visuals.', c:'teal', icon:'paper', phase:'Inception', goal:'Explore Scope', fill:true},
    uispec:  {name:'UI specification', fill:1, sum:'Documents screens, states and rules for the people building them.', c:'red', icon:'spec', phase:'Inception', goal:'Explore Scope', fill:true},
    uxdesign:{name:'Design-thinking UX exploration', fill:1, sum:'Work with potential end users to explore how they will work with the solution.', c:'violet', icon:'sprint', phase:'Inception', goal:'Explore Scope', fill:true},
  },
  // FILL: longer "How to" steps and trade-offs for the option detail sheet (critique sticky: "I wish I could access step on how to do...").
  howto: {
    uiflow: ['List the screens and reports the solution needs.', 'Draw the paths people take between them.', 'Walk the flow with a stakeholder and mark gaps.'],
    persona: ['Pick the stakeholder roles that matter most.', 'Describe goals, context and frustrations for each.', 'Keep them visible while you design.'],
    _default: ['Read the overview and when it fits.', 'Try it with your team on one real decision.', 'Mark it as used so it shows in your journey.'],
  },
  popular: ['persona','backlog','storymap','sprint','mindmap'],              // wireframes.png, in order
  popularGoals: ['Explore Scope','Develop Test Strategy','Intake Work','Improve Quality'], // wireframes.png
  // Explore Scope process goal (critique.png + shipped.png)
  goal: {
    name:'Explore Scope', kind:'Process Goal', phase:'Inception Phase',
    overview:'The Explore Scope process goal provides options to elicit and capture the initial requirements for our solution. Very often an initial vision will have been developed by our product management team (if we have one) and prioritized and initially funded by our portfolio management team (if we have one). The point is that there may already have been some initial thinking about the scope of our initiative.',
    nodes: [
      {id:'purpose', name:'Explore Purpose', fill:1, sum:'Why the solution should exist, and for whom.', opts:['mindmap','sprint']},
      {id:'usage', name:'Explore Usage', fill:1, sum:'How people will potentially use the solution.', opts:['persona','storymap','backlog']},
      {id:'domain', name:'Explore the Domain', fill:1, sum:'The concepts and terms the solution has to respect.', opts:['mindmap']},
      {id:'process', name:'Explore the Process', fill:1, sum:'The business process(es) the solution supports.', opts:['uiflow']},
      {id:'ux', name:'Explore User Experience (UX)', short:'Explore (UX)', sum:'Understanding the usability of the solution is critical to ensuring that what we are producing is consumable.', opts:['uxdesign','uiflow','uihi','uilo','uispec']},
      {id:'general', name:'Explore General Requirements', fill:1, sum:'Functional needs captured just enough to start.', opts:['backlog','storymap']},
      {id:'quality', name:'Explore Quality Requirements', fill:1, sum:'Non-functional needs such as performance and security.', opts:['uispec']},
      {id:'modeling', name:'Apply Modeling Strategy(ies)', fill:1, sum:'How much modeling, and in what form.', opts:['mindmap','uiflow']},
    ],
    // Explore (UX) long text from shipped.png; the tail after "see Align with Enterprise Direction" is FILL where the screen cuts off.
    uxText:'Understanding the usability of the solution is critical to ensuring that what we are producing is consumable (it is functional, usable and desirable). Follow organizational user interface (UI) and user experience (UX) guidelines where appropriate, see Align with Enterprise Direction, and embrace an agile “design thinking” strategy where we purposefully work with potential end users to explore how they will work with the solution.',
    reasons: [
      {t:'We need to answer common stakeholder questions', b:'Before providing funding for the rest of the effort, our stakeholders are likely to ask us fundamental questions such as: What are we going to deliver? How much will it cost? And when will we deliver it?'},
      {t:'We need to know what to work on initially', b:'We want to do just enough requirements elicitation to understand what our stakeholders want so that we can confidently begin Construction.'},
      {t:'We want to set reasonable expectations as to what we’ll deliver', b:'Both the team and our stakeholders need to come to an agreement around a reasonable scope for the current effort that is being funded so that we’re all working towards the same vision.'},
    ],
    outcomes: [
      'What is the purpose of our solution?',
      'How will we explore the ways that people will potentially use the solution?',
      'How will we explore domain concepts, the business process(es) to be supported, UI requirements, and general requirements?',
      'How will we capture quality requirements?',
      'How will we approach modeling activities?',
      'How will changing requirements be managed?',
      'What level of detail do we need to capture?',
    ],
    keyPoints: [
      'We need to do just enough requirements exploration so that we understand what we’re trying to achieve as a team.',
      'User stories and epics often need to be supplemented with other models to explore domain, user experience, and business process concerns.',
      'You should have a strategy to agree upon and manage quality requirements.',
      'Consider what techniques and tools you will need to prioritize and manage your work.',
    ],
    resource:'Strategies for Implementing Non-Functional Requirements (NFRs)',
  },
  recent: ['persona','User stories','backlog'],   // FILL: sketch shows three recent rows, text illegible
  // FILL: all journey/progress values below are sample learner data for the prototype, not research or results.
  journey: {
    course:'PMI Basics of Disciplined Agile® Online Course',   // product name from Luis's Partner Platform store screen
    stages:['Discovery','Sign Up','Enrollment','Exam','Credentialing'], // case study "Mapped workflow"
    current:2,
    modules:{done:4, total:7},
    phases:[['Inception',9,12],['Construction',5,14],['Transition',2,8],['Ongoing',3,10]],
    week:[2,0,1,3,1,4,5], // sessions per day Mon–Sun
    hours:[0,0,0,0,0,0,1,2,1,0,0,0,1,0,0,0,0,1,3,5,6,4,2,1], // sessions by hour of day
    streak:[1,1,0,1,1,1,1,0,1,1,1,1,1,1],
    saved:['persona','sprint'],
  },
};
