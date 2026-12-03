export const blogImplementationSections = {
  "fix-lovable-production": [
    "Run a production smoke test before changing traffic",
    "Write a short test that starts on the public landing page, signs in with a staging account, creates one record, and returns to it after a refresh. Run the same test on the preview and on a staging deployment configured like production. If the first failure happens at login, compare callback and cookie settings before editing the UI. If it happens at record creation, check the backend response and which database the deployment reached. Record the failing step and expected result in the repair ticket. Once the fix passes, confirm the original problem is gone on the public URL after the release."
  ],
  "move-ai-builder-to-self-hosting": [
    "Make a handover checklist for accounts you control",
    "Put the target repository, hosting account, domain registration, and billing contacts in one handover document. For each integration, record which account owns it, what configuration was recreated, and who is responsible for rotating credentials. Ask a teammate to deploy the same revision from a clean checkout in staging using the documented steps. This often exposes one-off environment settings that the original maintainer forgot to describe. Before moving the domain, confirm the old host can still serve a recovery version and that the new host handles redirects and authentication callbacks. Keep a clear record of when the old services can safely be retired."
  ],
  "finish-aiflow-saas-app": [
    "Scope the first customer workspace",
    "A concrete MVP might let a new customer create a workspace, invite a teammate, run one tool, and find the result after signing in again. Draw the data that changes at each step and note who owns it. Then test the second account separately so a workspace member cannot view a different company’s results through a shared link, project ID, or dashboard filter. Give support staff a way to distinguish a failed tool run from a request still in progress. Cut the demo charts and navigation links that do not serve this journey until there is real data and a reason to expose them."
  ],
  "repair-or-rebuild-an-app": [
    "Turn the decision into a migration cost comparison",
    "Pick two workflows that the business cannot lose, such as sending invoices and onboarding a new customer. Estimate what it would take to restore those workflows in the current app and to reproduce them in a new one. Include permissions, data conversion, third-party contracts, support training, and verification time. A repair estimate that includes regression testing can be more dependable than a rebuild estimate that assumes every existing behavior is already documented. If both plans look close, set a checkpoint after a small repair or a migration prototype and use actual implementation evidence to decide how much more to commit."
  ],
  "cloudcrave-restaurant-ordering": [
    "Make the kitchen ticket usable during a busy service",
    "Follow a test order from the menu to the staff screen during a realistic rush. The ticket should identify the pickup or delivery window, each item and modifier, and whether payment was confirmed. The same modifier can mean different things for different dishes, so present it next to the correct item rather than in an ungrouped note. Try changing the availability of a popular dish while a basket is open and check what the customer sees. Decide how the kitchen will acknowledge or decline an order and make sure staff can still handle brief device or network interruptions without accepting the order twice."
  ],
  "bug-busters-inspection-booking": [
    "Prepare a day-one dispatch test",
    "Create test enquiries for an apartment, a commercial building, an address outside the service area, and a customer who cannot identify the pest. The dispatcher should receive the property details, preferred contact time, and any urgency flag in one visible record. Verify that customer confirmations describe the next action accurately, especially when the technician still needs to assess the job. If multiple staff members work the inbox, choose who assigns the request and who updates the visit status. This keeps the contact form from becoming a second booking system that nobody checks and lets you compare response times once the site goes live."
  ],
  "clinic-website-online-booking": [
    "Review the difference between booking and clinical intake",
    "Walk through the site as a first-time patient who only knows the type of clinic they need. Can they find location, access information, appointment options, and a phone number before being asked to create an account? Ask the clinic which information belongs in scheduling and which belongs in its clinical workflow. Verify that the scheduling confirmation gives the patient a reference and tells them what happens next without exposing confidential information in routine notifications. Include an accessible alternative to the online form and make sure staff know how to resolve duplicate requests, cancellations, or enquiries that need a different service."
  ],
  "staylux-direct-booking": [
    "Test room availability on both sides of the booking",
    "Book a representative stay in the staging environment, including a rate change across nights and a guest request that affects occupancy. Verify that the reservation system and the website agree on the room, dates, and total. Then try the same room after changing the available inventory and confirm that the site can gracefully recover if it sells out before payment. Check the staff view, guest confirmation, and cancellation flow against the same reference. A booking prototype is ready for operational review when front-desk staff can recognize and manage the reservation without relying on a developer to explain how it was created."
  ],
  "skillora-course-platform": [
    "Test the first lesson as three different users",
    "Use accounts for an enrolled learner, a prospective student, and an instructor. The enrolled learner should see the lesson, record progress, and pick up on another device. The prospect should understand how to enroll without gaining access to private content. The instructor should be able to publish or edit the course without seeing records outside their responsibility. Try an interrupted download or submission as well as an expired enrollment. Document how those states appear in the dashboard. This is more useful than checking that every template screen exists because it proves people can complete a course under normal operating conditions."
  ],
  "eventique-wedding-enquiries": [
    "Translate inspiration into an enquiry the planner can use",
    "Keep venue and package inspiration easy to browse, then preserve that selection when a visitor moves to the enquiry form. Ask for priorities such as ceremony setting, approximate guest count, and whether the date is flexible. When someone submits, send the planner a structured summary with the source package or venue attached. Test an enquiry with no date and another for a venue that is unavailable. Instead of confirming something the team cannot deliver, the form should make clear whether the next step is a callback, an availability check, or a quote that needs more details from the couple."
  ],
  "kitchen-chat-menu-assistant": [
    "Create a small evaluation set before publishing the chat",
    "Write ten representative questions and the menu entries a staff member would use to answer them. Include a sold-out dish, a seasonal menu, a misspelled item, and a question that the menu cannot answer. Compare what the assistant returns to the expected sources and review what it does when evidence is incomplete. Keep menu version information visible to whoever maintains the integration. After uploading a replacement document, rerun the evaluation and check an item that changed price or availability. This turns a promising chat demo into a workflow the restaurant can maintain with a simple, repeatable review."
  ],
  "automate-website-enquiries": [
    "Decide who acts when the workflow is unsure",
    "Set an owner for the review queue, a reasonable response window, and a fallback if the usual owner is away. A clearly labeled support enquiry can go to a known destination, while a message containing several requests should be routed for review with the original context attached. Test a prospect who submits twice and an integration that is temporarily unavailable. Confirm that the acknowledgement does not claim a request is resolved when it has only been received. When you review the first week of operation, compare the actions the automation took with the choices staff would have made and adjust ambiguous categories accordingly."
  ],
  "nextjs-blank-screen-checklist": [
    "Collect a bug report that identifies the first failing request",
    "Save the route, time, browser, and deployed revision before changing anything. Check whether the browser received the page HTML and whether its scripts loaded. A message about one failing chunk can point toward a stale asset or deployment mismatch, while an exception after loading data may require reproducing a particular record or session state. Test a direct visit and an internal navigation from a working page, because they can expose different failures. Keep the minimal failing example and the confirming test in the ticket so another developer can tell when the original issue was resolved."
  ],
  "stripe-paid-but-no-order": [
    "Create a reconciliation record support can follow",
    "Give support a secure way to associate an order reference with the relevant payment record and the time of the last successful processing attempt. When an order is missing, look for related fulfilment or receipt events before retrying anything. The workflow should make the difference between a paid but pending order and an unpaid session clear. Test that a repeat notification produces the same final state rather than another stock change or email. After the repair, document who reviews unresolved payments and how customers receive an update if manual reconciliation is required. Keep provider credentials and raw personal data out of the support ticket."
  ],
  "add-login-and-user-roles": [
    "Build a permissions matrix from real business actions",
    "Make the test examples concrete. A company owner might invite staff and export billing records, while a staff user can edit a project and a customer can only see their own order. For each action, record a permitted and a denied example and run both against the API as well as the user interface. Try removing a role during an active session and check whether it takes effect in the expected way. A matrix like this helps you review new features later, because a new export or team-sharing action can be mapped to an agreed policy before it goes live."
  ],
  "brand-an-ai-generated-website": [
    "Use one landing page as a visual test piece",
    "Choose an existing landing page and apply the new design decisions to its headline, proof, navigation, and enquiry form before rebuilding secondary pages. Compare how the old and new versions answer three questions: what is offered, who it helps, and what to do next. Check that visitors can read the first useful sentence on a phone without waiting for animation or scrolling past a decorative image. Reuse the final typography, buttons, and form states in shared components. When the rest of the site adopts the same rules, the result will feel like one brand without repeating the same composition across every page."
  ],
  "core-web-vitals-ai-website": [
    "Use a repeatable performance comparison",
    "Pick a landing page, a listing, and a detail page, then record a typical loading run for each before changing assets or code. Include one slower device or connection and take note of whether the problem happens on repeat visits too. After the change, compare the same URLs under comparable settings and look at the element or action affected, not just a single score. Also confirm that the optimization did not move useful content behind a click or stop forms from responding. If the live site has traffic, check real-user data later to see whether the improvement reaches the people who actually use it."
  ],
  "technical-seo-template-launch": [
    "Run a final review on the public domain",
    "Compare the live domain with your staging copy after launch. Open representative canonical pages, verify that the server returns the expected statuses, and follow redirects from any URLs that were moved. Review the sitemap for temporary domains, placeholder names, and pages that you do not want indexed. Check that important pages can be reached through normal navigation instead of requiring a site search. Have a second person read the page titles and descriptions without the page open and see if they can distinguish one offering from another. The exercise catches generic template copy that can otherwise survive a technically successful deployment."
  ],
  "seo-vs-geo-service-pages": [
    "Show evidence that supports each service description",
    "For a migration page, list what the migration covers, which platform dependencies need checking, and what the customer receives at handover. Include an example with a clearly stated starting point and avoid presenting hypothetical traffic or revenue gains as observed results. Put the explanation next to the relevant heading and link to supporting guides where they answer a narrower question. When you update the offering, revise related copy and structured data together. This makes the page more useful to someone comparing providers and makes it easier for a system to distinguish your actual scope from a generic marketing promise."
  ],
  "ai-app-prelaunch-review": [
    "Make release ownership obvious before the first customer signs up",
    "Write down who owns the release, where issues are reported, and how a rollback decision is made. In staging, rehearse a realistic failure, such as a document upload stopping midway or an external AI service timing out. Confirm that the customer gets understandable feedback and that support can see the failure without needing access to the uploaded content. Verify that account boundaries and deleted-data behavior still work when a request fails. At the end of the rehearsal, record the remaining limitations that matter to customers and decide which must be fixed before launch and which can wait for a monitored follow-up."
  ]
}
