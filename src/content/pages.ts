export type Page = { slug: string; title: string; tagline: string; intro: string; problem: [string, string[]]; answer: [string, string]; features: [string, string][]; planned: boolean };

export const PAGES: Page[] = [
 {
  "slug": "inbound",
  "title": "Inbound",
  "tagline": "Give every raised hand a real conversation",
  "intro": "Design an agent that greets new interest, asks the questions your best rep would ask, and proposes a time while the buyer is still paying attention.",
  "problem": [
   "Interest fades faster than your queue moves",
   [
    "Form fills sit in a shared inbox until somebody notices them.",
    "Evening and weekend visitors get silence, then a generic email.",
    "Reps lose selling hours to calls that were never going to fit."
   ]
  ],
  "answer": [
   "One agent, ready whenever the buyer is",
   "You write the qualification rules once. The agent applies them the same way in every conversation and records what it heard."
  ],
  "features": [
   [
    "Consistent discovery",
    "Pain, timing, fit and ownership are covered without a script that sounds read aloud."
   ],
   [
    "Clear next step",
    "Qualified buyers are offered a meeting and everyone else gets an honest answer."
   ],
   [
    "Full record",
    "Each conversation is saved with a transcript, outcome and score."
   ],
   [
    "Coach by example",
    "Flag a weak reply and turn it into a rule for the next call."
   ]
  ],
  "planned": false
 },
 {
  "slug": "outbound",
  "title": "Outbound",
  "tagline": "Rehearse the outreach before a prospect hears it",
  "intro": "Turn your list, proof points and offer into an agent that opens well, handles the brush-off and knows when to stop.",
  "problem": [
   "Volume without preparation burns the list",
   [
    "Openers are identical no matter who is on the other end.",
    "New reps learn objections live, on your best accounts.",
    "Nobody can say which message actually earned the meeting."
   ]
  ],
  "answer": [
   "Practise, measure, then scale",
   "Import contacts, give the agent context on each one and run conversations against realistic pushback before anything goes out."
  ],
  "features": [
   [
    "Contact-aware openings",
    "Company, role and notes shape the first sentence."
   ],
   [
    "Objection drills",
    "Test price, timing and incumbent-vendor pushback repeatedly."
   ],
   [
    "Do-not-contact list",
    "Restricted contacts are excluded from agent work."
   ],
   [
    "Outcome tracking",
    "See which playbooks lead to booked meetings."
   ]
  ],
  "planned": false
 },
 {
  "slug": "expansion",
  "title": "Expansion",
  "tagline": "The customers you have are your warmest market",
  "intro": "Prepare check-in conversations that find seat growth, new use cases and early churn warnings.",
  "problem": [
   "Accounts drift while everyone chases new logos",
   [
    "Only the largest customers hear from anyone between renewals.",
    "Upgrade interest surfaces in support tickets and goes nowhere.",
    "Churn is discovered in the renewal week."
   ]
  ],
  "answer": [
   "A conversation for every account",
   "Give the agent your plan details and account notes. It asks what is working, listens for gaps and marks the moments that need a person."
  ],
  "features": [
   [
    "Health questions",
    "Surface adoption problems while they are still fixable."
   ],
   [
    "Upgrade cues",
    "Mentions of new teams or limits are captured as opportunities."
   ],
   [
    "Human handoff",
    "Sensitive topics are flagged for your account owner."
   ],
   [
    "Renewal notes",
    "Summaries give the next conversation a head start."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/speed-to-lead",
  "title": "Speed to lead",
  "tagline": "Answer while the tab is still open",
  "intro": "An agent prepared for the first minute: greet, confirm what they asked for, qualify and offer a slot.",
  "problem": [
   "The delay is where deals leak",
   [
    "A buyer requests information and compares three vendors while waiting.",
    "Routing alerts do not create extra rep capacity.",
    "Late-night enquiries wait for Monday."
   ]
  ],
  "answer": [
   "Readiness that does not depend on the clock",
   "The first conversation follows your playbook at any hour, so the handoff your rep receives already has the facts."
  ],
  "features": [
   [
    "Instant context",
    "The agent starts from the details you hold on the buyer."
   ],
   [
    "Short discovery",
    "Only the questions that change the next step."
   ],
   [
    "Booking language",
    "Offers concrete times instead of a vague promise."
   ],
   [
    "Rep briefing",
    "A summary and score land in the call log."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/inbound-lead-qualification",
  "title": "Inbound lead qualification",
  "tagline": "Separate fit from curiosity, politely",
  "intro": "Encode your qualification bar and let the agent apply it without turning the call into an interrogation.",
  "problem": [
   "Unqualified meetings are expensive",
   [
    "Calendars fill with people who cannot buy.",
    "Each rep applies the criteria differently.",
    "Good leads are dropped because a form field looked wrong."
   ]
  ],
  "answer": [
   "Your bar, applied evenly",
   "List the criteria in plain English. Each finished conversation is assessed against them and labelled with a reason."
  ],
  "features": [
   [
    "Editable criteria",
    "Change the bar without code."
   ],
   [
    "Reasoned outcomes",
    "Every label comes with a short explanation."
   ],
   [
    "Graceful decline",
    "Poor fits get a useful pointer rather than a brush-off."
   ],
   [
    "Review queue",
    "Borderline conversations are easy to filter and re-read."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/automated-meeting-scheduling",
  "title": "Meeting scheduling",
  "tagline": "From interest to a named time",
  "intro": "Coach the agent to move from a good answer to a specific proposal, and to handle reschedules calmly.",
  "problem": [
   "Back-and-forth kills momentum",
   [
    "Three emails to agree on a half hour.",
    "No-shows are never rebooked.",
    "Reps confirm appointments by hand."
   ]
  ],
  "answer": [
   "Ask for the time while you have them",
   "The agent proposes windows from your playbook and records the agreed slot in the call summary for your team to confirm."
  ],
  "features": [
   [
    "Concrete offers",
    "Two options beat an open-ended question."
   ],
   [
    "Reschedule flow",
    "Conflicts are handled without restarting discovery."
   ],
   [
    "Confirmation recap",
    "Time and attendees are repeated back."
   ],
   [
    "Calendar webhook",
    "Send the outcome to your own scheduling automation."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/customer-onboarding",
  "title": "Customer onboarding",
  "tagline": "Get new accounts to first value",
  "intro": "A patient guide that checks setup progress and catches blockers in week one.",
  "problem": [
   "Silence after signature is risky",
   [
    "Kick-off happens, then momentum disappears.",
    "Simple blockers become support escalations.",
    "Nobody knows who is stuck."
   ]
  ],
  "answer": [
   "Structured check-ins without the calendar tetris",
   "Load your setup steps into the knowledge base and the agent walks through them one at a time."
  ],
  "features": [
   [
    "Step by step",
    "One task per turn, confirmed before moving on."
   ],
   [
    "Grounded answers",
    "Replies draw on your own documentation."
   ],
   [
    "Blocker capture",
    "Unresolved issues are summarised for your team."
   ],
   [
    "Tone control",
    "Warm, direct or concise."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/customer-expansion",
  "title": "Customer expansion",
  "tagline": "Find the next yes inside the account",
  "intro": "Explore growth with customers who already trust you, without pushing what they do not need.",
  "problem": [
   "Upsell hides in ordinary conversations",
   [
    "Usage limits are hit quietly.",
    "New departments solve the same problem elsewhere.",
    "Account managers cannot cover the long tail."
   ]
  ],
  "answer": [
   "Curious first, commercial second",
   "The agent asks about goals before mentioning plans, then records any signal worth following up."
  ],
  "features": [
   [
    "Need discovery",
    "Questions before offers."
   ],
   [
    "Plan guidance",
    "Accurate answers from your pricing notes."
   ],
   [
    "Guardrails",
    "No discounts or promises you have not allowed."
   ],
   [
    "Opportunity notes",
    "Signals are summarised per call."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/outbound-lead-generation",
  "title": "Outbound lead generation",
  "tagline": "Open conversations worth continuing",
  "intro": "Shape an opener for each segment and test it against a sceptical buyer.",
  "problem": [
   "Cold outreach is judged in seconds",
   [
    "Generic pitches get hung up on.",
    "Research is skipped when the list is long.",
    "Scripts collapse at the first question."
   ]
  ],
  "answer": [
   "Relevance you can rehearse",
   "Combine contact notes with your value proposition, then refine until the first ten seconds earn the next ten."
  ],
  "features": [
   [
    "Segment playbooks",
    "A different angle for each audience."
   ],
   [
    "Research notes",
    "Stored on the contact and used in conversation."
   ],
   [
    "Permission-based openings",
    "Respectful, with an easy way out."
   ],
   [
    "CSV import",
    "Bring your list in minutes."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/lead-nurture",
  "title": "Lead nurture",
  "tagline": "Stay useful until the timing is right",
  "intro": "Plan follow-ups that add something each time and notice when interest returns.",
  "problem": [
   "Repeating yourself is not nurturing",
   [
    "The same reminder lands every fortnight.",
    "Replies are missed in a crowded inbox.",
    "A polite not-now is treated as never."
   ]
  ],
  "answer": [
   "A reason behind every touch",
   "Each follow-up starts from what was said last time, so the buyer never repeats themselves."
  ],
  "features": [
   [
    "Memory",
    "Earlier call summaries travel with the contact."
   ],
   [
    "Value-led prompts",
    "Share something relevant, not another nudge."
   ],
   [
    "Readiness signals",
    "Timing language is captured in outcomes."
   ],
   [
    "Status tracking",
    "Know who is warm, cold or restricted."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/lead-reactivation",
  "title": "Lead reactivation",
  "tagline": "Reopen the list you gave up on",
  "intro": "Approach old enquiries with honesty and a fresh reason to talk.",
  "problem": [
   "Your CRM is full of unfinished conversations",
   [
    "Leads were worked once and abandoned.",
    "Original context has been forgotten.",
    "Nobody wants to call a cold record."
   ]
  ],
  "answer": [
   "Restart without awkwardness",
   "The agent acknowledges the gap, mentions what changed and lets the buyer set the pace."
  ],
  "features": [
   [
    "Bulk import",
    "Load dormant records from a spreadsheet."
   ],
   [
    "Fresh angle",
    "Write what is new into the playbook."
   ],
   [
    "Clean exits",
    "Opt-outs go to the restriction list."
   ],
   [
    "Priority view",
    "Filter by the latest outcome."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/website-retargeting",
  "title": "Visitor retargeting",
  "tagline": "Follow up on intent, not just identity",
  "intro": "Turn knowledge of what an account looked at into a helpful, unintrusive conversation.",
  "problem": [
   "Most visitors leave without a word",
   [
    "Pricing page visits go unnoticed.",
    "Generic ads are the only follow-up.",
    "Sales finds out weeks later."
   ]
  ],
  "answer": [
   "Relevant and restrained",
   "Add the interest you observed to the contact record and the agent tailors its opening around it."
  ],
  "features": [
   [
    "Interest notes",
    "Record pages or topics per contact."
   ],
   [
    "Gentle openers",
    "Helpful without sounding like surveillance."
   ],
   [
    "Automated tracking",
    "Planned."
   ],
   [
    "Restrictions first",
    "Consent rules come before outreach."
   ]
  ],
  "planned": true
 },
 {
  "slug": "products/closed-lost",
  "title": "Closed-lost revival",
  "tagline": "A no often means not like that",
  "intro": "Revisit lost deals with the objection that stopped them in mind.",
  "problem": [
   "Lost reasons expire",
   [
    "Budgets reset and nobody calls.",
    "The missing feature shipped quietly.",
    "The champion changed companies."
   ]
  ],
  "answer": [
   "Start from the reason it ended",
   "Store why the deal was lost. The agent addresses it directly and asks what has changed."
  ],
  "features": [
   [
    "Loss context",
    "Kept on the contact record."
   ],
   [
    "Change pitch",
    "Explain what is different now."
   ],
   [
    "Champion moves",
    "Update the account and restart cleanly."
   ],
   [
    "Measured outcomes",
    "Track reopened opportunities."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/competitive-takeout",
  "title": "Competitive takeout",
  "tagline": "Win on substance, not mud",
  "intro": "Prepare fair, factual answers for buyers using another tool.",
  "problem": [
   "Incumbents win by default",
   [
    "Switching feels risky.",
    "Reps improvise comparisons.",
    "Claims drift from the truth."
   ]
  ],
  "answer": [
   "Listen for the friction",
   "The agent asks what works and what does not, then responds only with points you have approved."
  ],
  "features": [
   [
    "Approved claims",
    "Guardrails stop invented comparisons."
   ],
   [
    "Migration answers",
    "Address effort and risk openly."
   ],
   [
    "Contract timing",
    "Capture renewal dates for later."
   ],
   [
    "No disparagement",
    "Set it as a rule once."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/event-registration",
  "title": "Event registration",
  "tagline": "Fill the room with the right people",
  "intro": "Invite, answer questions and confirm attendance in one conversation.",
  "problem": [
   "Invites get skimmed",
   [
    "Open rates do not equal seats.",
    "Questions go unanswered before the date.",
    "Registration pages lose people."
   ]
  ],
  "answer": [
   "An invitation that can answer back",
   "Load the agenda into the knowledge base so the agent can explain who the session is for."
  ],
  "features": [
   [
    "Agenda answers",
    "Accurate detail on demand."
   ],
   [
    "Fit check",
    "Invite the audience the event serves."
   ],
   [
    "Confirmation",
    "Capture yes, no or maybe in the summary."
   ],
   [
    "Export",
    "Download the outcomes."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/event-follow-up",
  "title": "Event follow-up",
  "tagline": "Act before the badge is forgotten",
  "intro": "Turn booth scans and webinar lists into specific next steps.",
  "problem": [
   "Event leads cool quickly",
   [
    "A spreadsheet waits on someone's desktop.",
    "Every attendee gets the same note.",
    "Hot conversations are buried."
   ]
  ],
  "answer": [
   "Sort by what they actually said",
   "Import the list with your notes and run follow-ups that refer to the session they attended."
  ],
  "features": [
   [
    "Session context",
    "Notes drive the opener."
   ],
   [
    "Priority scoring",
    "Interest is assessed per conversation."
   ],
   [
    "Quick import",
    "CSV in, contacts ready."
   ],
   [
    "Handoff summary",
    "Reps get the gist."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/event-no-show",
  "title": "No-show recovery",
  "tagline": "Missed is not the same as lost",
  "intro": "Reconnect with registrants who did not make it, without guilt.",
  "problem": [
   "Many registrants never appear",
   [
    "No-shows are ignored.",
    "Replays go unwatched.",
    "Intent is wasted."
   ]
  ],
  "answer": [
   "Offer the short version",
   "The agent shares the takeaway most relevant to the contact and asks whether a short walkthrough would help."
  ],
  "features": [
   [
    "Friendly framing",
    "No scolding."
   ],
   [
    "Replay highlights",
    "Summaries from your materials."
   ],
   [
    "Rebooking",
    "Offer a private slot."
   ],
   [
    "Recorded outcomes",
    "Every result is stored."
   ]
  ],
  "planned": false
 },
 {
  "slug": "products/plg-conversion",
  "title": "Self-serve conversion",
  "tagline": "Help free users see the paid value",
  "intro": "Talk to sign-ups about what they are trying to do and where they are stuck.",
  "problem": [
   "Trials end quietly",
   [
    "Users stall after day one.",
    "Upgrade prompts are ignored.",
    "Sales cannot tell who is serious."
   ]
  ],
  "answer": [
   "Guidance, then the upgrade",
   "The agent solves the immediate question first and mentions paid features only when they apply."
  ],
  "features": [
   [
    "Goal discovery",
    "Learn the job to be done."
   ],
   [
    "Plan matching",
    "Recommend honestly."
   ],
   [
    "Stall detection",
    "Record blockers."
   ],
   [
    "Qualified handoff",
    "Flag larger teams for sales."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform",
  "title": "Platform",
  "tagline": "One workspace for every sales conversation",
  "intro": "Agents, contacts, knowledge, call review and analytics share the same data, so what you learn in one place improves the next call.",
  "problem": [
   "Scattered tools hide the picture",
   [
    "Scripts live in documents.",
    "Call notes live in inboxes.",
    "Reporting is assembled by hand."
   ]
  ],
  "answer": [
   "Prepare, converse, review",
   "Build an agent, talk to it, read the assessment and update the playbook without leaving the workspace."
  ],
  "features": [
   [
    "Shared context",
    "Contacts and documents inform each conversation."
   ],
   [
    "Always reviewable",
    "Transcripts and coaching points are stored."
   ],
   [
    "Your rules",
    "Guardrails travel with each agent."
   ],
   [
    "Open data",
    "Webhooks and CSV exports."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/contact-database",
  "title": "Contact database",
  "tagline": "Everyone your agents talk to, in one place",
  "intro": "Store contacts with company, role notes and status, search them and export them whenever you like.",
  "problem": [
   "Scattered lists create awkward calls",
   [
    "Duplicates across spreadsheets.",
    "Notes live in someone's head.",
    "Opt-outs are lost."
   ]
  ],
  "answer": [
   "A single working record",
   "Your workspace keeps contacts isolated from every other customer and attached to their conversation history."
  ],
  "features": [
   [
    "CSV import",
    "Name, email, phone, company and notes."
   ],
   [
    "Search",
    "Find people by name, company or email."
   ],
   [
    "History",
    "Past summaries inform new calls."
   ],
   [
    "Export",
    "Your data leaves whenever you want."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/ai-prospecting",
  "title": "AI prospecting",
  "tagline": "Research that shapes the opener",
  "intro": "Put what you know about an account in front of the agent before it speaks.",
  "problem": [
   "Research is the first thing skipped",
   [
    "Reps open cold.",
    "Notes are unread.",
    "Time runs out."
   ]
  ],
  "answer": [
   "Preparation on demand",
   "The agent reads your contact notes and documents before it speaks. Live web search is on the roadmap."
  ],
  "features": [
   [
    "Account notes",
    "Used in every test conversation."
   ],
   [
    "Documents",
    "Your value proposition shapes the angle."
   ],
   [
    "No invention",
    "The agent is told not to claim facts it lacks."
   ],
   [
    "Web search",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/lead-qualification",
  "title": "Qualification criteria",
  "tagline": "Define good once",
  "intro": "Write the conditions that make a buyer worth a rep's time.",
  "problem": [
   "Fuzzy criteria create fuzzy pipeline",
   [
    "Arguments between sales and marketing.",
    "Inconsistent scoring.",
    "Surprises in review."
   ]
  ],
  "answer": [
   "Plain-English rules",
   "Criteria live on the agent and are applied when each conversation is assessed."
  ],
  "features": [
   [
    "Per-agent rules",
    "Different motions, different bars."
   ],
   [
    "Scored calls",
    "A 0 to 100 assessment."
   ],
   [
    "Outcome labels",
    "Booked, qualified, follow-up, support or not interested."
   ],
   [
    "Iteration",
    "Edit and re-test immediately."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/website-visitor-tracking",
  "title": "Visitor tracking",
  "tagline": "Bring site intent into the conversation",
  "intro": "Know what drew a buyer in before the conversation starts.",
  "problem": [
   "Anonymous traffic teaches nothing",
   [
    "Interest is invisible.",
    "Follow-up is generic.",
    "Timing is guesswork."
   ]
  ],
  "answer": [
   "Signals with consent",
   "A tracking script is planned. Today you can record interest on contacts manually or by import."
  ],
  "features": [
   [
    "Manual notes",
    "Available now."
   ],
   [
    "Tracking script",
    "Planned."
   ],
   [
    "Company matching",
    "Planned."
   ],
   [
    "Consent controls",
    "Required before launch."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/signals-and-triggers",
  "title": "Signals and triggers",
  "tagline": "Act when something changes",
  "intro": "Start the right conversation when an account shows a reason.",
  "problem": [
   "Good timing is usually luck",
   [
    "Job changes go unseen.",
    "Funding news arrives late.",
    "Usage spikes are missed."
   ]
  ],
  "answer": [
   "Your events, your rules",
   "Automated triggers are planned. Until then, import a filtered list whenever your source system flags accounts."
  ],
  "features": [
   [
    "List-based triggers",
    "Available through CSV import."
   ],
   [
    "Event ingestion",
    "Planned."
   ],
   [
    "Rules engine",
    "Planned."
   ],
   [
    "Notifications",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/multi-channel-sequences",
  "title": "Multi-channel sequences",
  "tagline": "One story across voice and text",
  "intro": "Plan the order of touches so each builds on the last.",
  "problem": [
   "Channels that ignore each other annoy buyers",
   [
    "Email says one thing, the call another.",
    "Nobody stops after a reply.",
    "Cadences are copy-pasted."
   ]
  ],
  "answer": [
   "Coordinated follow-through",
   "Automated sending needs email and telephony providers and is planned. Playbooks can already describe the sequence."
  ],
  "features": [
   [
    "Voice rehearsal",
    "Available now in test calls."
   ],
   [
    "Email sending",
    "Planned."
   ],
   [
    "SMS and WhatsApp",
    "Planned."
   ],
   [
    "Reply detection",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/sequence-builder",
  "title": "Sequence builder",
  "tagline": "Lay out every step before launch",
  "intro": "Draft the path from first touch to booked meeting in your playbook.",
  "problem": [
   "Improvised cadences cannot be improved",
   [
    "Steps vary by rep.",
    "No version history.",
    "No clear exit."
   ]
  ],
  "answer": [
   "Write it down, then test it",
   "Use playbooks to define steps today. A visual builder is planned."
  ],
  "features": [
   [
    "Playbook drafting",
    "Available now."
   ],
   [
    "Visual canvas",
    "Planned."
   ],
   [
    "Branching",
    "Planned."
   ],
   [
    "Exit rules",
    "Written as guardrails today."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/smart-replies",
  "title": "Smart replies",
  "tagline": "Good answers to hard questions",
  "intro": "The agent responds to objections using your approved material.",
  "problem": [
   "The first no ends too many calls",
   [
    "Reps freeze.",
    "Answers ramble.",
    "Claims get risky."
   ]
  ],
  "answer": [
   "Calm, short and specific",
   "Replies are generated live from your playbook, knowledge base and guardrails."
  ],
  "features": [
   [
    "Objection guidance",
    "Written by you."
   ],
   [
    "Grounding",
    "Documents inform answers."
   ],
   [
    "Length control",
    "Built for speech."
   ],
   [
    "Guardrails",
    "Limits you set."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/multilingual-outreach",
  "title": "Multilingual conversations",
  "tagline": "Meet buyers in their language",
  "intro": "Choose an agent language and test how it sounds.",
  "problem": [
   "English only limits your market",
   [
    "Buyers switch off.",
    "Hiring per region is slow.",
    "Translations read stiffly."
   ]
  ],
  "answer": [
   "One playbook, many voices",
   "Set the language on the agent. Voice quality depends on the speech voices your browser provides."
  ],
  "features": [
   [
    "Language setting",
    "Per agent."
   ],
   [
    "Spoken testing",
    "Uses browser speech."
   ],
   [
    "Same guardrails",
    "Applied in every language."
   ],
   [
    "Review",
    "Transcripts are stored as spoken."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/consented-calling",
  "title": "Consented calling",
  "tagline": "Permission is part of the product",
  "intro": "Keep a restriction list and respect it before any outreach.",
  "problem": [
   "Calling rules carry real penalties",
   [
    "Opt-outs are forgotten.",
    "Consent is undocumented.",
    "Hours are ignored."
   ]
  ],
  "answer": [
   "Guardrails by default",
   "Restricted contacts are blocked from agent sessions. You remain responsible for legal compliance in your markets."
  ],
  "features": [
   [
    "Do-not-contact list",
    "Enforced in the app."
   ],
   [
    "Opt-out capture",
    "Restrict a contact in one click."
   ],
   [
    "Record dates",
    "Timestamps on records."
   ],
   [
    "Dialling",
    "Planned, pending a telephony provider."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/ai-phone-agent",
  "title": "AI phone agent",
  "tagline": "A voice that follows your playbook",
  "intro": "Talk to your agent in the browser, hear it respond and coach it before it ever takes a live line.",
  "problem": [
   "Untested agents embarrass brands",
   [
    "Surprise answers reach buyers.",
    "Tone is wrong.",
    "There is no way to review."
   ]
  ],
  "answer": [
   "Hear it first",
   "Browser voice testing is available now. Connecting a public phone number is planned."
  ],
  "features": [
   [
    "Browser calls",
    "Speak or type."
   ],
   [
    "Transcripts",
    "Saved automatically."
   ],
   [
    "Assessment",
    "Scored after each call."
   ],
   [
    "Phone numbers",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/inbound-qualification",
  "title": "Inbound qualification",
  "tagline": "Qualify during the first conversation",
  "intro": "Discovery and assessment happen in the same exchange.",
  "problem": [
   "Forms are a weak filter",
   [
    "Fields are skipped.",
    "Context is missing.",
    "Follow-up repeats questions."
   ]
  ],
  "answer": [
   "Ask, listen, decide",
   "The agent works through your criteria and produces a labelled summary."
  ],
  "features": [
   [
    "Natural order",
    "Adapts to answers."
   ],
   [
    "Criteria check",
    "Per call."
   ],
   [
    "Summary",
    "Ready to forward."
   ],
   [
    "Webhook",
    "Push results onward."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/lead-routing",
  "title": "Lead routing",
  "tagline": "Right buyer, right owner",
  "intro": "Route outcomes to your systems so the correct person follows up.",
  "problem": [
   "Good leads get stuck in the middle",
   [
    "Ownership is unclear.",
    "Manual assignment is slow.",
    "Territories conflict."
   ]
  ],
  "answer": [
   "Let your rules decide",
   "Send each finished call to a webhook and apply routing in your CRM or automation tool."
  ],
  "features": [
   [
    "Webhook delivery",
    "Available now."
   ],
   [
    "Structured payload",
    "Outcome, score and summary."
   ],
   [
    "Native rules",
    "Planned."
   ],
   [
    "Live transfer",
    "Planned."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/deep-research",
  "title": "Deep research",
  "tagline": "Walk in knowing something",
  "intro": "Collect the background that makes a conversation specific.",
  "problem": [
   "Buyers notice when you know nothing",
   [
    "Basic questions waste time.",
    "Context is scattered.",
    "Briefs are rare."
   ]
  ],
  "answer": [
   "Briefs from what you hold",
   "Contact notes and uploaded documents form the agent's brief. External research is planned."
  ],
  "features": [
   [
    "Contact brief",
    "Available now."
   ],
   [
    "Document context",
    "Available now."
   ],
   [
    "Web research",
    "Planned."
   ],
   [
    "Source links",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/ai-personalization",
  "title": "Personalization",
  "tagline": "Specific without being creepy",
  "intro": "Use role, company and history to shape what the agent says.",
  "problem": [
   "Mail merge is not personal",
   [
    "First name only.",
    "Irrelevant proof.",
    "Repeated pitches."
   ]
  ],
  "answer": [
   "Context in every turn",
   "The model receives the contact record with your instructions, so examples and questions fit."
  ],
  "features": [
   [
    "Role aware",
    "Different concerns, different questions."
   ],
   [
    "History aware",
    "Builds on earlier calls."
   ],
   [
    "Editable",
    "You control the inputs."
   ],
   [
    "Honest",
    "No fabricated familiarity."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/playbooks",
  "title": "Playbooks",
  "tagline": "Your selling method, written down",
  "intro": "Describe how to open, qualify, pitch, handle pushback and close.",
  "problem": [
   "Tribal knowledge does not scale",
   [
    "Top-rep habits stay private.",
    "Onboarding takes months.",
    "Changes are not shared."
   ]
  ],
  "answer": [
   "Edit in plain English",
   "Update the playbook and the next conversation uses it."
  ],
  "features": [
   [
    "Full method",
    "Opening, discovery, objections and close."
   ],
   [
    "Guardrails",
    "What must never be said."
   ],
   [
    "Coaching loop",
    "Suggestions from call reviews."
   ],
   [
    "Multiple agents",
    "One per motion."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/knowledge-base",
  "title": "Knowledge base",
  "tagline": "Answers grounded in your material",
  "intro": "Paste or upload product notes, pricing and FAQs.",
  "problem": [
   "Guessing destroys trust",
   [
    "Wrong prices.",
    "Outdated features.",
    "Vague answers."
   ]
  ],
  "answer": [
   "Give it the facts",
   "Documents are stored privately in your workspace and supplied to the agent as reference."
  ],
  "features": [
   [
    "Text upload",
    "TXT, Markdown and CSV."
   ],
   [
    "Paste in",
    "Quick notes."
   ],
   [
    "Private storage",
    "Isolated per workspace."
   ],
   [
    "Honest fallback",
    "The agent is told not to invent facts."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/analytics",
  "title": "Analytics",
  "tagline": "See which conversations become pipeline",
  "intro": "Volume, outcomes, scores and trends calculated from your own call records.",
  "problem": [
   "Activity is not progress",
   [
    "Vanity dashboards.",
    "Manual reports.",
    "No comparison."
   ]
  ],
  "answer": [
   "Numbers you can trace",
   "Every figure is computed directly from stored calls, never estimated by a model."
  ],
  "features": [
   [
    "Outcome mix",
    "See where calls end."
   ],
   [
    "Daily volume",
    "Spot trends."
   ],
   [
    "Average score",
    "Track coaching impact."
   ],
   [
    "CSV export",
    "Analyse elsewhere."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/mailbox-health",
  "title": "Mailbox health",
  "tagline": "Check your sending domain",
  "intro": "Free tools to inspect SPF, DKIM, DMARC, BIMI and MX records.",
  "problem": [
   "Good messages land in spam",
   [
    "Missing records.",
    "Weak policies.",
    "No visibility."
   ]
  ],
  "answer": [
   "Look before you send",
   "Use the checker tools now. Automated warm-up and rotation are planned."
  ],
  "features": [
   [
    "SPF check",
    "Live DNS lookup."
   ],
   [
    "DMARC check",
    "Read your policy."
   ],
   [
    "DKIM check",
    "Verify a selector."
   ],
   [
    "Warm-up",
    "Planned."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/number-management",
  "title": "Number management",
  "tagline": "Protect answer rates",
  "intro": "Manage caller identity and number reputation.",
  "problem": [
   "Flagged numbers go unanswered",
   [
    "Spam labels.",
    "No monitoring.",
    "One number for everything."
   ]
  ],
  "answer": [
   "Built for when you dial",
   "Number provisioning depends on a telephony integration and is planned."
  ],
  "features": [
   [
    "Branded caller ID",
    "Planned."
   ],
   [
    "Rotation",
    "Planned."
   ],
   [
    "Reputation alerts",
    "Planned."
   ],
   [
    "Restriction list",
    "Available now."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/crm-integration",
  "title": "CRM integration",
  "tagline": "Keep your system of record current",
  "intro": "Send outcomes to your CRM through webhooks and CSV.",
  "problem": [
   "Double entry never happens",
   [
    "Stale records.",
    "Lost notes.",
    "Manual exports."
   ]
  ],
  "answer": [
   "Connect the way you can today",
   "Native connectors are planned. Webhooks and exports work now."
  ],
  "features": [
   [
    "Webhook",
    "Fires on reviewed calls."
   ],
   [
    "CSV export",
    "Contacts and calls."
   ],
   [
    "Native Salesforce",
    "Planned."
   ],
   [
    "Native HubSpot",
    "Planned."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/slack-integration",
  "title": "Slack integration",
  "tagline": "Tell the team when it matters",
  "intro": "Forward call results into a channel.",
  "problem": [
   "Hot leads wait to be noticed",
   [
    "Dashboards go unchecked.",
    "Email alerts are ignored.",
    "Handoffs stall."
   ]
  ],
  "answer": [
   "Use an incoming webhook",
   "Paste a Slack incoming-webhook URL in Integrations and each reviewed call posts a summary."
  ],
  "features": [
   [
    "Channel alerts",
    "Outcome and score."
   ],
   [
    "Summary text",
    "Readable at a glance."
   ],
   [
    "Easy removal",
    "Clear the field."
   ],
   [
    "Interactive actions",
    "Planned."
   ]
  ],
  "planned": false
 },
 {
  "slug": "platform/review-intent",
  "title": "Review-site intent",
  "tagline": "Notice who is comparing",
  "intro": "Follow up with accounts researching your category.",
  "problem": [
   "Comparison shopping happens quietly",
   [
    "You hear too late.",
    "Signals sit unused.",
    "Outreach is generic."
   ]
  ],
  "answer": [
   "Import the signal",
   "Export intent lists from your review provider and import them. A direct connector is planned."
  ],
  "features": [
   [
    "CSV import",
    "Available now."
   ],
   [
    "Topic notes",
    "Guide the opener."
   ],
   [
    "Direct sync",
    "Planned."
   ],
   [
    "Scoring",
    "Planned."
   ]
  ],
  "planned": true
 },
 {
  "slug": "platform/api",
  "title": "API and webhooks",
  "tagline": "Connect your own stack",
  "intro": "Receive structured call results wherever you need them.",
  "problem": [
   "Closed tools create silos",
   [
    "Data is trapped.",
    "Workflows break.",
    "Engineers improvise."
   ]
  ],
  "answer": [
   "A simple payload",
   "A JSON POST carries agent, contact, outcome, score and summary. An inbound REST API is planned."
  ],
  "features": [
   [
    "Outbound webhook",
    "Available now."
   ],
   [
    "JSON payload",
    "Stable fields."
   ],
   [
    "HTTPS only",
    "Required."
   ],
   [
    "Public API",
    "Planned."
   ]
  ],
  "planned": false
 },
 {
  "slug": "solutions/sales",
  "title": "For sales",
  "tagline": "More selling, less chasing",
  "intro": "Let agents prepare and rehearse the repetitive conversations so reps spend time where judgment matters.",
  "problem": [
   "Reps are stretched",
   [
    "Admin crowds out selling.",
    "Follow-ups slip.",
    "Coaching is rare."
   ]
  ],
  "answer": [
   "A practice field and a second set of hands",
   "Build one agent per motion and review every conversation."
  ],
  "features": [
   [
    "Ramp faster",
    "New hires spar with the agent."
   ],
   [
    "Cover more",
    "Consistent discovery."
   ],
   [
    "Coach from data",
    "Scores highlight gaps."
   ],
   [
    "Hand off cleanly",
    "Summaries attached."
   ]
  ],
  "planned": false
 },
 {
  "slug": "solutions/marketing",
  "title": "For marketing",
  "tagline": "Protect the leads you paid for",
  "intro": "Make sure campaign interest meets a relevant conversation.",
  "problem": [
   "Campaign spend leaks after the click",
   [
    "Slow response.",
    "Poor feedback from sales.",
    "Unclear attribution."
   ]
  ],
  "answer": [
   "Close the loop",
   "Outcomes show which audiences actually want to talk."
  ],
  "features": [
   [
    "Campaign agents",
    "Match the offer."
   ],
   [
    "Outcome data",
    "Real feedback."
   ],
   [
    "Event follow-up",
    "While it is fresh."
   ],
   [
    "Export",
    "Feed your reports."
   ]
  ],
  "planned": false
 },
 {
  "slug": "solutions/growth",
  "title": "For growth teams",
  "tagline": "Test messages like you test pages",
  "intro": "Run controlled variations of openings and offers.",
  "problem": [
   "Voice is hard to experiment with",
   [
    "Scripts change silently.",
    "Results are anecdotes.",
    "Iteration is slow."
   ]
  ],
  "answer": [
   "Version, run, compare",
   "Create a second agent, change one thing and compare scores."
  ],
  "features": [
   [
    "Variants",
    "Multiple agents."
   ],
   [
    "Measured results",
    "Scores per call."
   ],
   [
    "Fast edits",
    "No engineering."
   ],
   [
    "Self-serve plays",
    "Trial conversion."
   ]
  ],
  "planned": false
 },
 {
  "slug": "solutions/revops",
  "title": "For RevOps",
  "tagline": "One definition of qualified",
  "intro": "Put process, data and guardrails somewhere auditable.",
  "problem": [
   "Process lives in slide decks",
   [
    "Inconsistent fields.",
    "Manual hygiene.",
    "Shadow tools."
   ]
  ],
  "answer": [
   "Make the rules executable",
   "Criteria and restrictions are enforced by the software."
  ],
  "features": [
   [
    "Access control",
    "Workspace isolation."
   ],
   [
    "Structured outcomes",
    "Clean data."
   ],
   [
    "Webhooks",
    "Fit your stack."
   ],
   [
    "Exports",
    "Full ownership."
   ]
  ],
  "planned": false
 },
 {
  "slug": "solutions/enterprise",
  "title": "For enterprise",
  "tagline": "Control at scale",
  "intro": "Guardrails, isolation and review for larger organisations.",
  "problem": [
   "Big teams carry bigger risk",
   [
    "Off-message agents.",
    "Data exposure.",
    "No oversight."
   ]
  ],
  "answer": [
   "Govern before you grow",
   "Start with reviewed playbooks and expand with custom terms."
  ],
  "features": [
   [
    "Row-level security",
    "Enforced in the database."
   ],
   [
    "Guardrails",
    "Per agent."
   ],
   [
    "Call review",
    "Every transcript."
   ],
   [
    "SSO",
    "Planned."
   ]
  ],
  "planned": false
 }
] as unknown as Page[];

export const findPage = (slug: string) => PAGES.find((p) => p.slug === slug);
