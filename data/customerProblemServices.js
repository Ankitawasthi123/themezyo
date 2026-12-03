const customerProblems = [
  {
    "slug": "lovable-website-repair",
    "title": "Lovable website repair",
    "description": "Repair a Lovable project that stopped deploying, lost working features, or has inconsistent data between preview and production.",
    "visual": "diagnose",
    "problems": [
      "Lovable preview works but the public domain fails",
      "A form appears to submit without saving",
      "A later generated change removed working behavior"
    ],
    "why": "Lovable previews may use a different project configuration from the deployed site. An exported repository can also be missing settings that were implicit in the builder. Generated edits may replace an existing data call or permissions rule while keeping the screen visually intact.",
    "how": "We trace the live failure to a clean build, compare the last working revision, and verify the deployment configuration and connected data separately. For a form that stops saving, the test follows the submission through the backend and checks whether the corresponding record exists in the correct environment.",
    "deliverables": [
      "Issue and environment comparison",
      "Targeted code or deployment repairs",
      "Regression check for the original customer journey"
    ],
    "question": "Can you work on an exported Lovable project?",
    "answer": "Yes, provided you can grant appropriate repository and environment access. We review which integrations can move independently and which need to stay on their current account.",
    "guide": "fix-lovable-production"
  },
  {
    "slug": "bolt-application-repair",
    "title": "Bolt application repair",
    "description": "Diagnose Bolt app build failures, mismatched dependencies, and features that work in the workspace but fail after deployment.",
    "visual": "diagnose",
    "problems": [
      "A clean install fails",
      "The generated project calls a missing backend route",
      "Changes run in preview but fail on the host"
    ],
    "why": "The workspace can retain packages or variables that a clean build does not have. An incremental edit may also assume an API or library exists even when it is absent from the export.",
    "how": "We rebuild the project from its lockfile, identify missing dependencies or stale imports, and compare requests in preview and staging. Once the build is reproducible, we test the broken feature in the environment where customers actually use it.",
    "deliverables": [
      "Reproducible install and build",
      "Fixed integration or feature within agreed scope",
      "Deployment and regression notes"
    ],
    "question": "What should I share for a Bolt repair?",
    "answer": "A repository or export, the requested behavior, and the first build or browser error help us estimate the repair. Share configuration names without posting secret values.",
    "guide": "move-ai-builder-to-self-hosting"
  },
  {
    "slug": "replit-application-repair",
    "title": "Replit application repair",
    "description": "Fix Replit apps with broken startup commands, deployment configuration, or inconsistent database and file behavior.",
    "visual": "launch",
    "problems": [
      "The workspace starts but deployment exits",
      "Uploaded files disappear after restart",
      "The deployed app connects to the wrong data source"
    ],
    "why": "A running workspace and a deployment can start the app differently. File persistence, service credentials, and the network port may also differ. Testing only in the workspace can hide these dependencies.",
    "how": "We check the start command, logs, persistence assumptions, and connection settings for the target deployment. We verify the fix by starting a production-like instance, writing a test record or upload where applicable, and confirming it survives a restart.",
    "deliverables": [
      "Startup and deployment diagnosis",
      "Configuration or persistence fixes",
      "Reproduction and restart verification"
    ],
    "question": "Do I need to move away from Replit to fix it?",
    "answer": "Not necessarily. We first check whether the deployed setup can support the workflow. A migration is useful only when the requirements exceed the current environment or ownership goals.",
    "guide": "move-ai-builder-to-self-hosting"
  },
  {
    "slug": "cursor-ai-code-repair",
    "title": "Cursor AI code repair",
    "description": "Repair regressions after Cursor-assisted code edits by identifying accidental changes and testing the affected workflow.",
    "visual": "diagnose",
    "problems": [
      "A generated refactor broke working routes",
      "Several files were rewritten for a small request",
      "New code duplicates existing business rules"
    ],
    "why": "AI-assisted refactors can introduce incompatible assumptions across files. A change that looks reasonable in isolation can alter handler input, permission checks, or the state a dependent screen expects.",
    "how": "We compare the changes against the last known behavior and isolate the smallest failing path. We preserve unrelated work, repair the contract at the appropriate layer, and add or update a regression check when it can protect the repaired behavior.",
    "deliverables": [
      "Review of affected changes",
      "Focused fixes with rationale",
      "Test evidence for repaired behavior"
    ],
    "question": "Will you rewrite the whole project?",
    "answer": "We start with the affected change and its dependencies. A larger refactor is scoped separately when the evidence shows it is needed.",
    "guide": "repair-or-rebuild-an-app"
  },
  {
    "slug": "react-application-repair",
    "title": "Broken React application repair",
    "description": "Restore React applications with rendering crashes, state regressions, broken forms, or unreliable client-side navigation.",
    "visual": "diagnose",
    "problems": [
      "A screen crashes on certain records",
      "React components show stale data after an update",
      "Forms reset or submit twice"
    ],
    "why": "React UI failures often depend on a specific state transition: a request finishes after navigation, a value is missing, or a component remounts unexpectedly. A static screenshot rarely reproduces the underlying interaction.",
    "how": "We reproduce the exact state transition, inspect props and request timing, and repair the logic that owns the state. We test empty, loading, successful, and failed states as well as the interaction that originally broke.",
    "deliverables": [
      "Reproduction steps and root-cause notes",
      "Component or state-management repair",
      "Verification of affected interactions"
    ],
    "question": "Can you repair one feature in an older React app?",
    "answer": "Yes, when it can be reproduced and tested in the existing architecture. We note dependencies that affect the fix rather than expanding the work by default.",
    "guide": "repair-or-rebuild-an-app"
  },
  {
    "slug": "nextjs-application-repair",
    "title": "Next.js application repair",
    "description": "Fix Next.js blank screens, hydration mismatches, route errors, and production build failures.",
    "visual": "diagnose",
    "problems": [
      "Direct routes fail but client navigation works",
      "A page fails to hydrate or load its assets",
      "The production build fails while dev works"
    ],
    "why": "Next.js pages may render on the server, client, or both. Environment-dependent values, incompatible server-only imports, stale assets, and unexpected data can break one path without breaking the others.",
    "how": "We compare direct loads and client navigation, identify the rendering or deployment boundary at fault, and repair it. We run a production build and test the route with realistic session, data, and cache states.",
    "deliverables": [
      "Build and route diagnosis",
      "Rendering or deployment fix",
      "Checks for direct navigation and reload"
    ],
    "question": "Does every hydration warning require a rewrite?",
    "answer": "No. We isolate the mismatch first. A narrowly scoped rendering change can be sufficient if the rest of the route behaves correctly.",
    "guide": "nextjs-blank-screen-checklist"
  },
  {
    "slug": "ai-production-readiness",
    "title": "AI application production readiness",
    "description": "Prepare an AI prototype for launch with representative evaluations, access checks, failure handling, monitoring, and release criteria.",
    "visual": "launch",
    "problems": [
      "The demo works only with familiar inputs",
      "Timeouts have no user-facing recovery",
      "The team has no launch or rollback checklist"
    ],
    "why": "Prototypes are often tested with a small, predictable set of examples. Real usage adds incomplete source data, different permissions, slow providers, and unanswered questions. Those conditions need explicit operating behavior.",
    "how": "We define the essential user journeys, build a representative evaluation set, and test fallbacks and permission boundaries. We agree measurable acceptance criteria and document how the team detects failures and restores a working release.",
    "deliverables": [
      "Readiness findings and prioritized gaps",
      "Evaluation and launch checklist",
      "Deployment and recovery handover"
    ],
    "question": "Does readiness review guarantee accurate AI answers?",
    "answer": "No. It can identify known failure patterns, set quality checks, and make uncertainty visible. Results still depend on the workload, data, and model behavior.",
    "guide": "ai-app-prelaunch-review"
  },
  {
    "slug": "ai-code-quality-review",
    "title": "AI-generated code quality review",
    "description": "Review generated source for duplication, maintainability, missing tests, access assumptions, and deployment risks.",
    "visual": "diagnose",
    "problems": [
      "The app grows harder to change after every AI edit",
      "Similar rules are copied across several components",
      "Tests do not cover the parts the business depends on"
    ],
    "why": "Generators can create multiple versions of the same behavior or introduce code paths that look complete but are untested. The maintenance problem becomes visible when a later change reaches only one version.",
    "how": "We review agreed source and configuration, trace selected workflows, and document issues with examples and their likely impact. Remediation focuses on the changes that reduce support risk, with targeted checks to preserve working behavior.",
    "deliverables": [
      "Prioritized findings and rationale",
      "Refactor or remediation plan",
      "Recommended verification for affected workflows"
    ],
    "question": "Can you review code without making changes?",
    "answer": "Yes. An authorized review can end with findings and a prioritized plan, with implementation agreed separately.",
    "guide": "ai-app-prelaunch-review"
  },
  {
    "slug": "website-maintenance",
    "title": "Website and application maintenance",
    "description": "Keep existing websites and applications reliable through scoped updates, dependency review, monitoring, and incremental fixes.",
    "visual": "launch",
    "problems": [
      "Updates regularly break established flows",
      "No one owns alerts or recovery",
      "Small content or integration changes take too long"
    ],
    "why": "A website can become fragile when releases depend on manual steps, monitoring is incomplete, or ownership changes without a handover. Accumulated dependency changes also increase the cost of each release.",
    "how": "We identify the workflows that need ongoing protection, agree how changes are reviewed and released, and document recovery steps. Maintenance can include dependency updates, integration adjustments, responsive fixes, and regular checks of the agreed critical routes.",
    "deliverables": [
      "Maintenance scope and ownership notes",
      "Prioritized change and dependency review",
      "Release verification and recovery playbook"
    ],
    "question": "Can maintenance include existing AI-built apps?",
    "answer": "Yes. We first confirm the current deployment, repository access, and critical integrations so we can agree what ongoing support will cover.",
    "guide": "repair-or-rebuild-an-app"
  }
]

export const customerProblemServices = customerProblems.map(({ slug, title, description, problems, deliverables, guide }) => ({ slug, title, description, problems, deliverables, guide }))

export const customerProblemEditorial = Object.fromEntries(customerProblems.map(({ slug, visual, why, how, question, answer }) => [slug, { visual, why, how, question, answer }]))
