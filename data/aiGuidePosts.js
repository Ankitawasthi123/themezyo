import { aiGuideExercises } from './aiGuideEditorial.js'

const guides = [
  ['use-ai-in-everyday-life', 'How to use AI effectively in everyday life', 'AI for Beginners', 'ai-applications',
    'Use AI to plan routine tasks, compare options, and draft messages. Learn what to include in a request and how to verify the answer.',
    [
      ['Give AI a small, clear job', 'Start with a task you already know how to judge. For dinner planning, enter the ingredients you have, your time limit, and the number of people. Ask for three meals and a short list of anything missing. Avoid giving it the entire week to plan until you know whether its suggestions fit your schedule.'],
      ['Ask for an output you can use', 'For an appointment email, ask for a subject line and three sentences. Leave the appointment date as a placeholder if you have not picked one. For a packing list, ask it to group items into carry-on, checked luggage, and items to buy later.'],
      ['Verify details before acting', 'Check opening hours, prices, travel rules, and availability with the organization responsible for them. For decisions with serious consequences, use AI to prepare questions for a qualified person. Review drafts for facts and tone before sending them.'],
    ], [
      ['Do I need to pay for an AI tool to get started?', 'Try a basic text task with a tool you can access. Consider paying only after you identify a recurring task and a specific capability you need.'],
      ['What should I leave out of an everyday prompt?', 'Leave out credentials, identity numbers, private messages, and details about other people that are unnecessary for the task. Replace names and exact addresses with placeholders.'],
    ]],
  ['automate-small-business-with-ai', 'How to automate your small business using AI', 'AI for Business', 'ai-automation',
    'Map an enquiry workflow, use AI to organize requests, and measure whether automation saves time without losing customer messages.',
    [
      ['Map ten real enquiries', 'For each enquiry, record the channel, first action, time spent, and what caused extra work. A repair shop might find that deciding which jobs are in scope takes longer than typing replies. Automate that sorting step before tackling scheduling or payments.'],
      ['Use rules and AI together', 'Let a rule reject incomplete form submissions. Then ask AI to assign a category and draft a reply using your service list. Put uncertain cases into a review queue. Give staff access to the original message and let them correct the category before they send the reply.'],
      ['Measure verified savings', 'Compare the median handling time before and after the pilot. Track missed enquiries, corrected drafts, and follow-up messages. Keep the original inbox available during rollout and assign one owner to clear the review queue when the workflow is unavailable.'],
    ], [
      ['What should a small business automate first?', 'Choose a frequent, reversible task such as classifying enquiries or drafting a standard acknowledgement. Start with a task a person can review quickly.'],
      ['How do I know whether automation is worth keeping?', 'Subtract review and correction time from the time saved. Check quality as well. A faster inbox is a poor outcome if urgent requests are repeatedly misclassified.'],
    ]],
  ['reduce-repetitive-office-work-with-ai', 'How to use AI at work to automate repetitive office tasks', 'AI for Employees', 'ai-automation',
    'Use AI at work to turn meeting notes into action items and draft weekly reports. Verify assignments and deadlines before sharing.',
    [
      ['Turn approved notes into an action register', 'Give an approved tool the notes it needs and request four columns: action, owner, deadline, and supporting note. Ask it to write “unassigned” or “date not stated” when the source is silent. Confirm each row before updating your project tracker.'],
      ['Create a reusable weekly report', 'Keep a short template with completed work, upcoming decisions, and blockers. Feed the tool only verified tracker entries. Ask it to group repeated updates and preserve the ticket numbers so your manager can trace a summary back to its source.'],
      ['Pilot the process with your team', 'Have a colleague review the first few reports. Check for missing tasks, invented dates, and changed commitments. Save the approved instructions and a sample output so someone else can repeat the workflow when you are away.'],
    ], [
      ['Can AI turn a meeting into accurate minutes?', 'It can draft minutes from approved notes or a transcript. A participant should verify names, decisions, and commitments before the minutes become an official record.'],
      ['Should an office assistant send messages automatically?', 'Start with drafts. Require review for messages that carry commitments, confidential information, or instructions someone might act on.'],
    ]],
  ['build-applications-with-ai-agents', 'How to build applications using AI agents', 'AI for Developers', 'ai-applications',
    'Design a bounded AI agent with typed tools, approval gates, repeatable tests, and safe recovery from failed actions.',
    [
      ['Define the smallest useful agent', 'Build a support assistant that can read an order, explain the status, and draft a reply. Represent tools as typed functions with explicit inputs and results. Give the application a clear completion condition, such as “draft ready” or “needs staff review,” and cap tool calls and execution time.'],
      ['Enforce permissions in the application', 'Authenticate the user and check ownership on every order lookup. Validate tool arguments on the server. Keep read tools separate from write tools, require approval before sending a reply, and use a stable action identifier so a retry cannot send the same message twice. Treat retrieved messages as data because they may contain instructions intended to redirect the agent.'],
      ['Test the path where something fails', 'Create fixtures for missing orders, duplicate events, unauthorized records, conflicting tool results, and timeouts. Assert which tools may run and whether anything changed, in addition to inspecting the final text. Record timings and error categories without logging confidential order data.'],
    ], [
      ['When should I use an agent instead of a fixed workflow?', 'Use a fixed workflow when the steps and rules are known. An agent can help when it must select from several approved tools based on the request and the available evidence.'],
      ['How can I stop an agent from running indefinitely?', 'Set explicit time, token, and tool-call budgets. Return a clear status when the budget is reached and let a person decide whether to continue.'],
    ]],
  ['create-lesson-plans-and-assessments-with-ai', 'How to create lesson plans and assessments with AI', 'AI for Teachers', 'ai-applications',
    'Use one learning objective to draft a lesson, an exit ticket, and a rubric, then check accuracy, accessibility, and student privacy.',
    [
      ['Start with evidence of learning', 'Write an objective students can demonstrate, such as comparing two fractions with different denominators and explaining the reasoning. Give AI the grade level, time limit, and available materials. Ask for a worked example, guided practice, and independent practice that use the same objective.'],
      ['Pair questions with a scoring guide', 'Ask for an exit ticket with one comparison and one explanation. Request a rubric that distinguishes a correct answer with sound reasoning from a correct guess. Work through every problem yourself and check that partial credit captures alternative valid methods.'],
      ['Adapt the draft for your classroom', 'Replace examples that assume background knowledge your students may lack. Request a version with shorter instructions and a vocabulary box. Follow school policy for AI use and describe learning needs in general terms instead of uploading identifiable student records.'],
    ], [
      ['Can AI grade student work?', 'It can suggest feedback or help draft a rubric. Teachers should review consequential grades and follow school rules for handling student work.'],
      ['How do I spot a weak AI-generated assessment?', 'Solve each item yourself. Look for ambiguous wording, more than one valid answer, and questions that test reading speed or vocabulary instead of the intended skill.'],
    ]],
  ['use-ai-for-learning-and-research', 'How to use AI for learning and research', 'AI for Students', 'ai-applications',
    'Use AI for active recall, targeted hints, and search planning while checking citations and following assignment rules.',
    [
      ['Practice before asking for a solution', 'Explain a topic from memory, then ask the tool to identify one gap and pose a follow-up question. For a difficult problem, ask for the next hint only. Close the chat and solve a similar problem independently to see whether the idea stuck.'],
      ['Turn a broad question into a search plan', 'For a project on shade and urban temperature, ask for alternative keywords and possible measurements. Search a library database or relevant public repository yourself. Open each source before citing it and record which claim the source actually supports.'],
      ['Keep a record of how you used AI', 'Save a short note of the tasks you delegated, the sources you verified, and what you revised. Follow the course policy on disclosure. Draft your own argument from your evidence notes so you can explain why each source belongs in the assignment.'],
    ], [
      ['Can I cite a paper that an AI assistant suggested?', 'Open the paper and confirm its bibliographic details and relevance first. Cite the original source using your course’s format. An AI-generated title or quotation can be wrong.'],
      ['How do I use AI without letting it do the assignment?', 'Ask for questions, hints, or feedback on your own draft. Keep the reasoning, research decisions, and final writing within your assignment’s rules.'],
    ]],
  ['automate-marketing-content-with-ai', 'How to automate marketing and content creation with AI', 'AI for Marketing', 'ai-automation',
    'Build a draft-and-review workflow that turns verified product notes into distinct channel content and measures useful outcomes.',
    [
      ['Make a claims sheet before generating copy', 'For a local workshop, list verified dates, venue access, refund terms, price, and audience. Mark anything pending. Use this sheet as the source for drafts and leave placeholders for pending details instead of asking the model to fill gaps.'],
      ['Give every channel a different job', 'Use the landing page for details, the email for a clear invitation, and the social post for one useful preview. Ask for variations based on audience questions. Review each image and claim, then route approved drafts to a scheduler in a separate step.'],
      ['Measure outcomes beyond posting frequency', 'Tag campaign links and track actions that matter, such as registrations or qualified requests. Compare variants that change one thing at a time. Keep messages that help people decide and remove content that repeats an existing page without adding information.'],
    ], [
      ['What marketing content can AI draft safely?', 'Start with variants based on approved product facts, newsletter outlines, or summaries of your own published material. Check claims, permissions, and channel rules before publication.'],
      ['How do I avoid generic AI content?', 'Start with specific customer questions, first-hand observations, or an example from your own work. Give each page a distinct purpose and edit the draft to remove unsupported claims and repetition.'],
    ]],
  ['simplify-recruitment-with-ai', 'How to simplify recruitment using AI', 'AI for HR', 'ai-automation',
    'Use AI for recruiting administration, consistent interview preparation, and clear candidate communication while keeping hiring decisions human.',
    [
      ['Automate the administrative work first', 'Draft scheduling emails from approved templates, turn role notes into a job-posting outline, and prepare a checklist for the interview panel. Verify dates and requirements manually. Use an approved workplace system and send only the information needed for the task.'],
      ['Build structured interview materials', 'Ask hiring managers to identify job-related skills and define evidence for each. AI can suggest questions and draft scoring anchors, such as what a clear incident handoff sounds like. Have the panel revise these together and use the same core questions across candidates for the same role.'],
      ['Review outcomes and protect candidate data', 'Restrict access to applications and avoid sending candidate records to unapproved tools. Give recruiters a way to correct generated notes. Keep hiring decisions with accountable people and review any proposed scoring or ranking process with the relevant HR and compliance teams before it is used.'],
    ], [
      ['Should AI reject candidates automatically?', 'Keep hiring decisions with accountable people. Use AI for administrative work unless your organization has separately reviewed and approved a selection process.'],
      ['What candidate information should go into a prompt?', 'Use the minimum necessary information in an approved system. For drafting interview questions, the job description and a competency list are usually enough.'],
    ]],
  ['use-ai-for-freelance-productivity', 'How to use AI to improve productivity as a freelancer', 'AI for Freelancers', 'ai-automation',
    'Draft scopes, split work into checkpoints, and streamline client updates without outsourcing estimates or exposing client material.',
    [
      ['Turn a brief into a list of decisions', 'Ask AI to separate deliverables, assumptions, exclusions, and open questions. For a portfolio site, clarify who supplies images, how many pages are included, and what happens if the client changes the layout after approval. Set prices yourself using comparable work and known constraints.'],
      ['Plan checkpoints around approval', 'Work backward from delivery. Identify which work depends on assets, access, or client approval. Draft one message that states the decision needed, who should make it, and the downstream effect of a delay. Review the message before sending it.'],
      ['Make handover a repeatable task', 'Give the tool a sanitized list of delivered features and verified tests. Ask it to draft a handover that separates setup, routine maintenance, known limits, and unresolved items. Keep passwords and access transfers in the approved channel.'],
    ], [
      ['Can AI help write a proposal from a client call?', 'Yes, if you have permission to use the notes and the tool is suitable for the data. Check deadlines, deliverables, and fees yourself before sending the proposal.'],
      ['Which tasks usually save time first?', 'Try scope checklists, draft status updates, or handover notes. These tasks have clear inputs and outputs you can review quickly.'],
    ]],
  ['analyze-excel-spreadsheets-with-ai', 'How to analyze Excel spreadsheets with AI', 'AI for Excel', 'ai-applications',
    'Use AI for Excel data analysis and formulas. Try a SUMIFS example and verify the result against source rows before relying on it.',
    [
      ['Describe the table before asking for analysis', 'Give the tool column names, a few synthetic rows, and the meaning of each row. For monthly sales, specify whether refunds are negative, whether dates use local time, and which currency applies. Ask which columns contain missing values or mixed types before requesting a chart.'],
      ['Test formulas on a tiny copy', 'For monthly totals, ask for a formula or pivot-table setup with a start date and an exclusive end date. Test cases on the last day of the month, the first day of the next month, and a refund row. Compare the result with a manual sum on the sample.'],
      ['Check the result from another angle', 'Reconcile the grand total, count included rows, and inspect several source records. Define whether the analysis is about revenue, units, or profit. Keep the submitted workbook in an approved environment and use anonymized examples when asking for formula help elsewhere.'],
    ], [
      ['Can AI analyze my spreadsheet without uploading it?', 'Yes. Share column names and fictional sample rows to get a formula or analysis plan, then run it locally against your workbook.'],
      ['How do I know whether a generated Excel formula is correct?', 'Test it with rows whose expected results you know, including blanks, duplicates, and boundary dates. Reconcile the final totals against the underlying records.'],
    ]],
  ['write-effective-ai-prompts', 'How to write effective AI prompts with examples', 'AI Prompt Engineering', 'ai-applications',
    'Learn prompt engineering basics with a copyable AI prompt example. Include context, constraints, and an output you can verify.',
    [
      ['Describe the job and the reader', 'Replace “make this better” with “rewrite these release notes for a customer who has never used the admin panel.” Say which features must remain and what the reader should be able to do afterward. Give the source notes a clearly marked block.'],
      ['Specify what to do with unknowns', 'For a support reply, require three fields: customer issue, suggested next step, and missing information. Give one example of a missing order number. Tell the tool to ask a question instead of inventing a fact that would change the answer.'],
      ['Improve prompts with a small test set', 'Save several typical inputs and two difficult ones, such as incomplete facts and conflicting directions in a quoted message. Change one instruction, compare the outputs against the same checklist, and keep the version that performs consistently.'],
    ], [
      ['Does a longer prompt produce better results?', 'Length helps only when it adds usable context. Start with a clear task, relevant facts, constraints, and the expected output. Remove instructions you cannot evaluate.'],
      ['How can I get more consistent answers?', 'Use a stable format and show one representative example. Test against realistic inputs and validate the output when software will act on it.'],
    ]],
  ['choose-the-right-ai-tool-for-work', 'Choosing the right AI tool for your work', 'AI Tools & Comparisons', 'ai-applications',
    'Compare AI tools on your own tasks using output quality, verification effort, data controls, total cost, and exit options.',
    [
      ['Match the tool to the task', 'List three jobs you repeat, such as summarizing approved documents, querying a spreadsheet, or drafting support replies. Note which jobs require citations, integrations, export, or team permissions. A tool can be a good fit for one job and too difficult to verify for another.'],
      ['Run the same sample with each candidate', 'Use identical synthetic inputs, including an incomplete example. Score completeness, errors, speed, and time spent checking the result. Separate deal-breakers such as missing access controls from preferences such as the appearance of the interface.'],
      ['Compare ownership and operating cost', 'Record who can administer the workspace, how results can be exported, and how access is revoked when someone leaves. Check the provider’s current terms and pricing before purchase. Include setup, review, and switching costs in the comparison.'],
    ], [
      ['Is there one best AI tool for every job?', 'Choose based on the task, the data it uses, and the cost of a mistake. A tool evaluated on your own sample is easier to judge than a general ranking.'],
      ['What belongs in a fair AI tool comparison?', 'Use the same inputs, expected outputs, and scoring rules for each tool. Record review time and hard requirements alongside output quality.'],
    ]],
  ['use-ai-without-exposing-confidential-data', 'How to use AI without exposing confidential data', 'AI Security', 'security',
    'Reduce exposure when using AI by classifying inputs, replacing sensitive details, limiting access, and checking where data flows.',
    [
      ['Classify what you plan to share', 'Decide whether your input is public, internal, or restricted under workplace rules. For drafting a customer reply, replace names, order numbers, and addresses with placeholders. Check that combinations of details cannot identify the customer or reveal a private deal.'],
      ['Review the whole data path', 'Check which tool or integration receives the input, which people can open the conversation, and whether logging or retention is configurable. Include attachments, connected drives, and exports in the review. Grant only the access required for the task and use an approved account.'],
      ['Respond quickly to accidental sharing', 'Stop sharing the material and follow the workplace incident process. If a credential was exposed, notify its owner so it can be revoked or rotated. Record what was shared and where without spreading the sensitive contents in extra messages.'],
    ], [
      ['Is removing customer names enough?', 'Sometimes other fields can still identify a person, such as an unusual order, date, or address. Prefer fictional examples and remove details that do not affect the result.'],
      ['Can I paste private source code into an AI tool?', 'Check your organization’s policy, contract, and the sensitivity of the code. For general debugging, use a small, sanitized reproduction with credentials and private identifiers removed.'],
    ]],
  ['integrate-ai-into-an-existing-website', 'How to integrate AI into an existing website', 'AI for Website Owners', 'integrations',
    'Add one useful AI feature to an existing site with server-side controls, a fallback, and a way to measure whether it helps visitors.',
    [
      ['Choose a narrow visitor task', 'If visitors repeatedly ask about returns, start with answers drawn from approved policy pages. Show supporting links and offer contact when information is missing. Keep the existing navigation and help page available so visitors can finish the task if AI is unavailable.'],
      ['Keep controls on the server', 'Use a backend route to validate requests, apply rate limits, and call the configured provider. Keep credentials out of browser code. Limit access to approved documents and check permissions before retrieving account-specific information. Set timeouts and return a useful fallback.'],
      ['Test in staging before launch', 'Try common questions, outdated documents, invalid requests, and traffic bursts. Check keyboard access and mobile behavior. After launch, measure whether people reach an answer or a human handoff, and keep a switch to turn the feature off.'],
    ], [
      ['Do I need to rebuild my website to add AI?', 'A narrow feature often fits behind a new server endpoint or a separately hosted backend. The right approach depends on your existing platform and access controls.'],
      ['Can an AI assistant answer from private pages?', 'Only retrieve pages the current user is authorized to see. Enforce permissions in the backend before supplying content to the model.'],
    ]],
  ['step-by-step-ai-workflow-automation', 'Step-by-step guide to automating workflows with AI', 'AI Automation Tutorials', 'ai-automation',
    'Build a workflow from trigger to review with validation, duplicate protection, retry rules, and a small test set.',
    [
      ['Step 1: Define the event and expected result', 'Use a new project enquiry as the trigger. Require an enquiry identifier and a message, and define the output as a validated category plus a draft internal task. Keep an example for each valid category and a separate example that should go to manual review.'],
      ['Step 2: Validate, classify, and review', 'Validate required fields before calling AI. Require a category from an approved list and reject anything outside it. Create one review item per enquiry identifier so repeated events cannot create duplicates. Include the source link and allow a reviewer to correct the category.'],
      ['Step 3: Test failures and release gradually', 'Test duplicate events, missing input, provider timeouts, and invalid responses. Retry temporary failures with a limit and route persistent failures to an owner. Start in draft-only mode, compare against manual work, and expand only once the team knows how to recover a failed run.'],
    ], [
      ['How do I avoid duplicate actions when a workflow restarts?', 'Store a stable event or action identifier and check it before writing or sending anything. Test by submitting the same event twice and inspecting the destination.'],
      ['When should the workflow ask for human review?', 'Use review for invalid or ambiguous input, actions with significant downstream effects, and repeated failures. Show the evidence and the next decision to the reviewer.'],
    ]],
]

const coverThemes = {
  'AI for Beginners': 'everyday',
  'AI for Developers': 'development',
  'AI for Teachers': 'learning',
  'AI for Students': 'learning',
  'AI for Excel': 'data',
  'AI Prompt Engineering': 'everyday',
  'AI Tools & Comparisons': 'data',
  'AI Security': 'security',
  'AI for Website Owners': 'development',
  'AI Automation Tutorials': 'development',
}

const coverDescriptions = {
  everyday: 'A person at a kitchen table comparing a notebook with an open laptop',
  work: 'A small business owner reviewing order slips beside a laptop',
  development: 'A developer reviewing a workflow at a workstation',
  learning: 'A learner working with books, notes, and a laptop in a library',
  data: 'An analyst comparing a spreadsheet with printed figures',
  security: 'A professional reviewing a redacted document next to a laptop',
}

export const aiGuidePosts = guides.map(([slug, title, category, service, description, sections, questions]) => {
  const theme = coverThemes[category] || 'work'
  return {
    slug,
    title,
    category,
    service,
    description,
    sections: [...sections, aiGuideExercises[slug]],
    questions,
    cover: { src: '/blog/ai-guides/' + theme + '.webp', alt: coverDescriptions[theme] },
    authoredOn: '2026-12-11',
    publishedOn: '2026-12-11',
  }
})
