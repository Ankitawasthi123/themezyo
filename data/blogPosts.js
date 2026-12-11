import { technicalKnowledgePosts } from './technicalKnowledgePosts'
import { aiGuidePosts } from './aiGuidePosts'

export const blogPosts = [
  ...technicalKnowledgePosts,
  ...aiGuidePosts,
  {
    "slug": "fix-lovable-production",
    "title": "Fixing a Lovable website that breaks in production",
    "category": "AI project rescue",
    "service": "ai-rescue",
    "art": "diagnose",
    "description": "A Lovable project that works in preview can still fail on the live domain. Compare the deployed revision, environment configuration, and external services before changing application code.",
    "sections": [
      [
        "Start with the first real error",
        "Open the failed deployment’s build log and find the first error that belongs to your project. Record the revision and try the same install and production build from a clean checkout. If compilation succeeds, capture the failing URL and check browser and server logs around the same request."
      ],
      [
        "Compare preview and live configuration",
        "Match variable names, runtime settings, permitted origins, and login callback URLs. A working preview can point to a different database or use a login domain already approved by the identity provider. Keep secret values out of browser code and support messages."
      ],
      [
        "Verify the user journey, then release",
        "Use staging to retest a direct visit to the failing URL, sign-in, form submission, and any database writes. If production broke after a recent release, identify a known working revision and a recovery path before shipping the fix."
      ]
    ],
    "faq": [
      "Do I need to rebuild my Lovable app?",
      "Usually the first step is a targeted diagnosis. Rebuilding makes more sense when critical code cannot be exported or when fixing several intertwined systems would cost more than replacing them."
    ]
  },
  {
    "slug": "move-ai-builder-to-self-hosting",
    "title": "What you can take from Lovable, Bolt, or Replit to independent hosting",
    "category": "Migration",
    "service": "migration",
    "art": "launch",
    "description": "A source export is the beginning of a migration. It often leaves behind platform configuration, user accounts, storage, secrets, and deployment behavior that need their own plan.",
    "sections": [
      [
        "Inventory before you move",
        "List the repository, database, file storage, authentication provider, integrations, scheduled jobs, and domain. For each item, record who owns it and how it can be exported. Check applicable terms and third-party licenses before copying assets."
      ],
      [
        "Recreate one workflow on the new host",
        "Deploy a staging instance, configure the required runtime, and connect a test database. Start with one full workflow, such as sign-in through creating and reading a record. Separate resources that can be transferred from those that need a replacement."
      ],
      [
        "Rehearse the cutover",
        "Compare record counts and representative files, test callback URLs, and check expiry or reset behavior for existing users. Agree on when writes stop, how data is reconciled, and how traffic can return to the previous host if something fails."
      ]
    ],
    "faq": [
      "Can I move existing user passwords?",
      "It depends on the identity provider and its export format. In some migrations, users can keep their identity provider. In others, a supported password migration or reset is needed."
    ]
  },
  {
    "slug": "finish-aiflow-saas-app",
    "title": "How to turn an AIFlow prototype into a production SaaS app",
    "category": "Template implementation",
    "service": "project-completion",
    "template": "aiflow",
    "art": "build",
    "description": "AIFlow gives you a starting point for a SaaS interface. To make it a product, define which user can take each action and connect those actions to reliable backend services.",
    "sections": [
      [
        "Choose a first complete journey",
        "Write down one meaningful outcome, such as a member creating and retrieving a saved workspace. Walk through the screens, identify the dummy data and placeholder buttons, and record what the backend must return on success and failure."
      ],
      [
        "Connect account, data, and billing rules",
        "Decide whether data belongs to a person or a team. Enforce ownership and plan limits on the server. Where billing applies, map subscription status to access rules and test canceled, expired, and failed-payment states."
      ],
      [
        "Use a small launch checklist",
        "Test an empty workspace, a populated workspace, an invited user, and a denied action. Add error reporting for the critical path and record the deployment steps so the team can repeat them."
      ]
    ],
    "faq": [
      "Do I need to connect every AIFlow screen for an MVP?",
      "No. Choose the smallest complete workflow that delivers value, and hide unfinished navigation entries until those features work."
    ]
  },
  {
    "slug": "repair-or-rebuild-an-app",
    "title": "Should you repair your existing app or rebuild it?",
    "category": "AI project rescue",
    "service": "repair",
    "art": "diagnose",
    "description": "Repair is often the quickest path when failures are localized and key workflows still work. A rebuild becomes easier to justify when the current architecture repeatedly blocks changes or cannot meet essential requirements.",
    "sections": [
      [
        "Measure the repair surface",
        "List the symptoms, which customers they affect, and which parts keep working. Look for a shared cause, such as one unreliable integration, or a pattern that touches the data model, permissions, and multiple core screens."
      ],
      [
        "Include the cost of moving users",
        "A rebuild needs a migration plan, feature parity where it matters, and a rollout that users can handle. Include archived records, integrations, bookmarks, documents, and staff training in the estimate."
      ],
      [
        "Use a staged decision",
        "Time-box an investigation and repair a representative problem. Use what you learn to compare targeted fixes, gradual replacement, and a new build. Give each option a clear verification milestone before committing."
      ]
    ],
    "faq": [
      "Can you modernize part of an app first?",
      "Yes. A bounded area with clear interfaces can be a good candidate if the old and new parts can share data safely during the transition."
    ]
  },
  {
    "slug": "cloudcrave-restaurant-ordering",
    "title": "Build a restaurant ordering website with CloudCrave",
    "category": "Template implementation",
    "service": "ecommerce-development",
    "template": "cloudcrave",
    "art": "build",
    "description": "CloudCrave can provide the customer-facing layout for restaurant ordering. A working ordering site also needs reliable menu availability, delivery rules, payment confirmation, and a way for the kitchen to act on each order.",
    "sections": [
      [
        "Model the menu the kitchen actually sells",
        "Give products and modifiers stable identifiers. Represent sizes, add-ons, sold-out items, and hours explicitly. Make the server calculate the final total so stale prices or unavailable items are caught before payment."
      ],
      [
        "Decide how pickup and delivery work",
        "Collect the minimum address details needed to establish eligibility, then check the delivery zone, fees, and available times. Keep these rules consistent between the checkout screen and the order staff see."
      ],
      [
        "Follow the order into the kitchen",
        "Connect confirmed payments to an order ticket and provide a clear state for accepted, preparing, and completed orders. Test sold-out items, closed hours, duplicate payment notifications, and a rejected delivery address."
      ]
    ],
    "faq": [
      "Can I use the template with an existing point-of-sale system?",
      "Yes if the provider exposes the menu and order capabilities you need. First decide which system owns menu prices, stock, and order status."
    ]
  },
  {
    "slug": "bug-busters-inspection-booking",
    "title": "Turn Bug Busters into a pest control booking website",
    "category": "Template implementation",
    "service": "integrations",
    "template": "bug-busters",
    "art": "build",
    "description": "The Bug Busters layout can guide customers to the right pest service. A production booking flow needs to check the service area, qualify the request, and give a dispatcher enough information to act.",
    "sections": [
      [
        "Ask the questions the technician needs",
        "Collect the location, pest type if known, urgency, and contact preference. Allow customers to choose “not sure.” Offer an emergency contact option when immediate scheduling is unavailable."
      ],
      [
        "Separate the request from the confirmed visit",
        "A requested time is tentative until the calendar and technician availability agree. Record a clear status and send the customer a message when the booking is confirmed or rescheduled."
      ],
      [
        "Test how requests reach the team",
        "Use representative requests from inside and outside your service area. Verify that dispatch sees the same details as the form, urgent cases reach the right queue, and customers receive an accessible confirmation."
      ]
    ],
    "faq": [
      "Do I need live scheduling on day one?",
      "A request-and-confirm workflow can be enough if dispatch has to estimate travel time or assign specialized technicians manually."
    ]
  },
  {
    "slug": "clinic-website-online-booking",
    "title": "What a clinic website needs before adding online booking",
    "category": "Template implementation",
    "service": "design",
    "template": "workwell",
    "art": "build",
    "description": "A clinic website should make appointments easy to understand and request while keeping public website forms separate from clinical intake. WorkWell offers a starting point for presenting services and routes to booking.",
    "sections": [
      [
        "Clarify what patients can book",
        "Explain appointment types, hours, location, and what happens after a request. Give visitors a way to reach the clinic if they cannot find the right appointment type or use the online form."
      ],
      [
        "Separate contact from clinical intake",
        "Collect only the information needed to make or confirm an appointment. Route sensitive intake to an appropriate, access-controlled system and have the organization review its privacy requirements."
      ],
      [
        "Check accessibility and scheduling handoff",
        "Test the form with a keyboard and small screen, make error text clear, and verify time zone and cancellation details. Confirm that the booking reaches the staff scheduling system without exposing sensitive information."
      ]
    ],
    "faq": [
      "Should a contact form ask for symptoms?",
      "For a general website enquiry, keep inputs limited. If clinical details are required, use an intake workflow designed for that information."
    ]
  },
  {
    "slug": "staylux-direct-booking",
    "title": "Build a direct hotel booking website with StayLux",
    "category": "Template implementation",
    "service": "ecommerce-development",
    "template": "luxury-resort",
    "art": "build",
    "description": "StayLux provides a resort website layout. A direct booking flow becomes useful once room inventory, rate rules, confirmation, and cancellations stay consistent with the property’s reservation system.",
    "sections": [
      [
        "Connect room inventory and rate rules",
        "Map each room type to the system that owns availability. Define per-night rates, occupancy limits, minimum stay, taxes, and cancellation terms before presenting a checkout total."
      ],
      [
        "Handle inventory changes before payment",
        "Availability can change while a guest is browsing. Recheck it at checkout and show a clear recovery path if the selection is no longer available. Where supported, make the inventory hold expire predictably."
      ],
      [
        "Test the complete reservation",
        "Exercise booking across a date change, a failed payment, a confirmation resend, and a cancellation. Verify that front-desk staff can identify the reservation and its payment status from the same reference."
      ]
    ],
    "faq": [
      "Can I connect a channel manager?",
      "If the channel manager provides supported reservation and availability interfaces, integration is possible. Identify the source of truth before implementing synchronization."
    ]
  },
  {
    "slug": "skillora-course-platform",
    "title": "Build a course platform from the Skillora template",
    "category": "Template implementation",
    "service": "full-stack",
    "template": "online-learning",
    "art": "build",
    "description": "Skillora can shape the learner-facing experience. A live course platform also needs enrollment rules, saved progress, instructor permissions, and a clear path from enrollment to completion.",
    "sections": [
      [
        "Define learners and instructors",
        "Decide who can browse lessons, enroll, publish content, and review students. Check those permissions in the backend and test two different learners to ensure progress and submissions remain separate."
      ],
      [
        "Make progress meaningful",
        "Define whether progress depends on opening a lesson, completing a quiz, or submitting work. Save the completion event and verify that learners can resume on another device."
      ],
      [
        "Plan publishing and certificates",
        "Decide how edits affect enrolled students and what counts as completion. Test enrollments, paused courses, and expired access before automating certificate issuance."
      ]
    ],
    "faq": [
      "What should the first launch include?",
      "One complete learning path is a practical starting point: enroll, open lessons, save progress, and show completion with the right access."
    ]
  },
  {
    "slug": "eventique-wedding-enquiries",
    "title": "Turn Eventique into a wedding enquiry and planning tool",
    "category": "Template implementation",
    "service": "integrations",
    "template": "wedding-planner",
    "art": "build",
    "description": "Eventique can help couples explore wedding options. A working enquiry tool should capture enough detail to qualify the enquiry, check availability, and let the planner follow up from one place.",
    "sections": [
      [
        "Collect useful planning information",
        "Ask for an estimated date, guest count, preferred location, and services needed. Allow flexible dates and uncertain guest counts so early-stage couples can still contact the team."
      ],
      [
        "Model venue and package availability",
        "Identify which packages and dates need a real availability check. Mark estimates clearly and give planners a way to confirm options before promising a venue or vendor slot."
      ],
      [
        "Route follow-ups through a shared record",
        "Send a reference and summary to the couple, create an enquiry for the planner, and link it to later quotes or appointments. Check how duplicate enquiries and edited preferences are handled."
      ]
    ],
    "faq": [
      "Should pricing be calculated automatically?",
      "Use a range where rates depend on details such as season and guest count. Let a planner review unusual requests before sending a final quote."
    ]
  },
  {
    "slug": "kitchen-chat-menu-assistant",
    "title": "Build a menu assistant that answers from your actual menu",
    "category": "Template implementation",
    "service": "ai-applications",
    "template": "kitchen-chat",
    "art": "build",
    "description": "A menu assistant is easier to trust when it answers from current menu records and can say when information is unavailable. Kitchen Chat can serve as a reference for how the assistant interface works.",
    "sections": [
      [
        "Choose a source you can keep current",
        "Store item names, ingredients, descriptions, and availability in a maintained source. Keep a version or timestamp so the assistant can distinguish a current menu from a retired PDF or seasonal offering."
      ],
      [
        "Return an answer with a source",
        "Retrieve relevant menu entries and show a link or reference to the details behind the answer. When information is missing, direct the visitor to the restaurant. Keep allergy questions out of speculative recommendations."
      ],
      [
        "Test typical and awkward questions",
        "Try synonyms, multiple dishes with similar names, unavailable items, and questions absent from the source. Check that updates take effect and that the system avoids presenting old information as current."
      ]
    ],
    "faq": [
      "Can the assistant use a PDF menu?",
      "Yes if the text can be reliably extracted and checked. For frequent price and availability changes, structured records are generally easier to maintain."
    ]
  },
  {
    "slug": "automate-website-enquiries",
    "title": "Automate website enquiries without losing a human follow-up",
    "category": "Automation",
    "service": "ai-automation",
    "art": "build",
    "description": "A good enquiry workflow takes care of predictable routing and data entry while making it easy for staff to review ambiguous or sensitive messages.",
    "sections": [
      [
        "Start with a small routing vocabulary",
        "Agree on categories such as sales, support, and urgent review. Include a safe default for messages that are unclear. Use form fields where possible so the system does not have to infer facts the customer can provide."
      ],
      [
        "Keep the original enquiry attached",
        "Create a single CRM record and link the original message, chosen category, and assigned owner. Ask for human approval before sending replies that commit to price, delivery, or customer-specific advice."
      ],
      [
        "Test interruptions and retries",
        "Simulate a CRM outage and a duplicate form submission. Preserve the enquiry for retry and make sure the team can see failures before a promising lead is lost."
      ]
    ],
    "faq": [
      "Should the AI answer every enquiry?",
      "Automate acknowledgement and routing first. Set review rules for responses that need judgment or can commit your business to an action."
    ]
  },
  {
    "slug": "nextjs-blank-screen-checklist",
    "title": "Why a Next.js website shows a blank screen",
    "category": "AI project rescue",
    "service": "repair",
    "art": "diagnose",
    "description": "A blank screen is a symptom. Determine whether the server failed to return a usable page, an asset failed to load, or client code crashed after the page arrived.",
    "sections": [
      [
        "Compare a direct load and an in-app visit",
        "Try the failing URL in a clean browser session and reach it through internal navigation. Record the status and the first relevant console error. The two paths can reveal routing, authentication, or client-rendering differences."
      ],
      [
        "Trace from the failed layer",
        "If the page is missing, check the deployment and server logs. If script assets fail, inspect their URLs and caching. If the console reports rendering errors, isolate which component or data condition triggers the crash."
      ],
      [
        "Verify against representative inputs",
        "Retest anonymous and authenticated sessions, delayed network responses, and records with missing optional fields. Confirm that the same deployed revision works on a direct visit and from inside the app."
      ]
    ],
    "faq": [
      "Does a hydration warning always cause a blank screen?",
      "No. Check the first relevant error and test the affected route in production before attributing the failure to hydration alone."
    ]
  },
  {
    "slug": "stripe-paid-but-no-order",
    "title": "Stripe payment succeeded but no order appeared",
    "category": "Payments",
    "service": "payments",
    "art": "diagnose",
    "description": "When Stripe shows a successful payment but your application shows no order, compare the payment record, webhook delivery, and order creation logic before telling the customer to pay again.",
    "sections": [
      [
        "Match payment and order identifiers",
        "Locate the payment in the correct test or live environment. Compare its Checkout Session or payment identifier with what the application recorded. Check whether your app created a pending order before checkout."
      ],
      [
        "Verify webhook delivery and order handling",
        "Inspect event delivery, response codes, and application logs around the payment. Confirm that your handler validates events and updates payment state safely when events are repeated or arrive in a different order."
      ],
      [
        "Reconcile before rerunning fulfillment",
        "Look for a partially created order or already sent confirmation before replaying an event. Use a supported recovery path with safeguards against duplicate shipment, double fulfilment, or a second receipt."
      ]
    ],
    "faq": [
      "Should I create orders on the checkout success page?",
      "Use a trusted server-side confirmation path. Customers may close the browser before returning to the success URL."
    ],
    "sources": [
      [
        "Stripe webhook documentation",
        "https://docs.stripe.com/webhooks"
      ],
      [
        "Stripe Checkout fulfillment",
        "https://docs.stripe.com/checkout/fulfillment"
      ]
    ]
  },
  {
    "slug": "add-login-and-user-roles",
    "title": "Add login and user roles to an app that started as a template",
    "category": "Application architecture",
    "service": "authentication",
    "art": "build",
    "description": "A login screen changes what visitors see. A complete authentication system also validates sessions and controls what each user can read or change on the server.",
    "sections": [
      [
        "Write the access rules first",
        "List roles such as owner, staff, and customer. Describe what each can do with one concrete object, such as an invoice or project. Include whether they can access records outside their own organization."
      ],
      [
        "Connect account flows to trusted session handling",
        "Implement sign-in, reset, verification, and session expiry through the application’s identity system. Apply authorization to the API and data layer so a user cannot change access by manipulating a visible control."
      ],
      [
        "Test more than happy-path login",
        "Use separate users in separate organizations. Test a revoked role, an expired invitation, a password reset, and a denied request. Make errors useful without exposing information about other accounts."
      ]
    ],
    "faq": [
      "Is hiding an admin button enough?",
      "No. A user interface can guide people, but the server must enforce permission for each protected action."
    ]
  },
  {
    "slug": "brand-an-ai-generated-website",
    "title": "Make an AI-generated website look like your brand",
    "category": "Template implementation",
    "service": "design",
    "template": "pixelnovate",
    "art": "build",
    "description": "An AI-built website can look generic when every page uses the same stock layout and visual cues. Use Pixelnovate as a reference for composition, then choose typography, imagery, and copy that explain what makes your business distinct.",
    "sections": [
      [
        "Start with one priority journey",
        "Choose a page where visitors make a decision, such as requesting a quote from the homepage. Clarify the promise and what action to take. Cut generic sections that do not help visitors reach that decision."
      ],
      [
        "Build a small vocabulary of styles",
        "Choose heading sizes, body line height, color roles, spacing, buttons, and form states. Apply those decisions across the main routes so customers recognize the brand even when pages have different layouts."
      ],
      [
        "Check how it feels on a phone",
        "Review text wrapping, button tap targets, navigation, and image crops on narrow screens. Check color contrast and keyboard focus while keeping the most important content easy to find."
      ]
    ],
    "faq": [
      "Do I have to redesign every page at once?",
      "No. Start with shared components and high-traffic journeys, then apply the same design decisions to the rest of the site."
    ]
  },
  {
    "slug": "core-web-vitals-ai-website",
    "title": "Improve Core Web Vitals on an AI-built website",
    "category": "Performance",
    "service": "performance",
    "art": "diagnose",
    "description": "Start performance work with a baseline for the pages users actually visit. Check whether the biggest issue is loading the main content, responding to input, or keeping the layout stable.",
    "sections": [
      [
        "Measure before you change anything",
        "Use available field data to understand real-user experience and lab tools to reproduce delays. Compare a few important routes on similar hardware and network settings so changes can be evaluated fairly."
      ],
      [
        "Fix the bottleneck in the right layer",
        "For slow initial loading, inspect the hero image, fonts, network requests, and server response. For slow interaction, look at long JavaScript tasks. For layout movement, reserve space for images and delayed interface elements."
      ],
      [
        "Compare the same routes again",
        "Record the before-and-after measurements, test on a phone, and check that removing or delaying assets did not break navigation or analytics you depend on. Monitor the routes after deployment."
      ]
    ],
    "faq": [
      "Is a Lighthouse score the same as Core Web Vitals?",
      "No. A lab score helps diagnose a run in controlled conditions. Core Web Vitals can also be measured from real visits, which reflect different devices and conditions."
    ],
    "sources": [
      [
        "Core Web Vitals documentation",
        "https://web.dev/articles/vitals"
      ]
    ]
  },
  {
    "slug": "technical-seo-template-launch",
    "title": "Technical SEO checklist for launching a website from a template",
    "category": "Search visibility",
    "service": "seo-geo",
    "art": "search",
    "description": "Before a template-based website launches, remove demo content, give each page its own purpose, and confirm that search crawlers can reach the URLs you intend to publish.",
    "sections": [
      [
        "Replace the demo defaults",
        "Check page titles, descriptions, headings, image alternatives, business information, and social preview images. Remove test routes or demo content you do not want public. Verify that each important page has a clear topic and useful text."
      ],
      [
        "Make URL signals agree",
        "Use one preferred URL per page. Redirect old or duplicate routes where appropriate and include canonical pages in the sitemap and navigation. Check that production pages are not accidentally blocked or marked noindex."
      ],
      [
        "Validate the rendered site",
        "Inspect the mobile page and rendered HTML, verify links and status codes, and check that structured data matches the page. Use Search Console to inspect important URLs after release."
      ]
    ],
    "faq": [
      "Will submitting a sitemap guarantee indexing?",
      "No. A sitemap helps search engines discover URLs, but each search engine decides whether and when to index a page."
    ],
    "sources": [
      [
        "Google SEO Starter Guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
      ]
    ]
  },
  {
    "slug": "seo-vs-geo-service-pages",
    "title": "SEO vs. GEO for service pages: Write for search and AI answers",
    "category": "Search visibility",
    "service": "seo-geo",
    "art": "search",
    "description": "SEO helps people discover pages through search engines. GEO focuses on making content easier for AI systems to interpret, summarize, and attribute. A useful, crawlable service page supports both.",
    "sections": [
      [
        "Write the answer a customer needs",
        "Use a specific service name, then explain who it helps, what problems it addresses, what you do, and what the customer receives. Use concrete examples and label illustrative scenarios so readers can tell them apart from customer results."
      ],
      [
        "Keep technical signals aligned",
        "Make the page reachable through HTML links and keep key information visible without requiring a click or animation. Use a canonical URL, accurate title and description, and structured data that reflects the visible content."
      ],
      [
        "Review evidence rather than chasing a tactic",
        "Check crawl and index signals, queries, and enquiries over time. A guide like llms.txt can provide a concise route map for compatible tools, but no special file or markup guarantees being cited or included in AI answers."
      ]
    ],
    "faq": [
      "Do I need separate pages for SEO and GEO?",
      "Usually one strong, canonical service page can serve both. Split content only when visitors have genuinely different questions or goals."
    ],
    "sources": [
      [
        "Google Search Central on AI features",
        "https://developers.google.com/search/docs/appearance/ai-features"
      ]
    ]
  },
  {
    "slug": "ai-app-prelaunch-review",
    "title": "What to review before launching an AI-generated app with real users",
    "category": "Launch readiness",
    "service": "security",
    "art": "launch",
    "description": "Before opening an AI-built app to users, verify who can access which data, how the system fails, and how you recover from a bad release. A successful build is just one of those checks.",
    "sections": [
      [
        "Review access and configuration",
        "Confirm that secrets are stored on the server, staging and production data are separated, and users cannot see another account’s records. Review dependencies and fix known issues that affect what you deploy."
      ],
      [
        "Exercise failure and recovery paths",
        "Run representative workflows with empty data, invalid input, a slow integration, and an interrupted request. Verify backups and document who can roll back a release or restore data if necessary."
      ],
      [
        "Set a small set of launch signals",
        "Identify what you will monitor after release, such as error rate, checkout failures, or failed document uploads. Give support a way to connect a customer report to a relevant log without exposing sensitive information."
      ]
    ],
    "faq": [
      "How do I know the app is ready to launch?",
      "Agree on release criteria for the key user journeys, permissions, data handling, and recovery. Document remaining risks and who owns each follow-up."
    ]
  }
]
