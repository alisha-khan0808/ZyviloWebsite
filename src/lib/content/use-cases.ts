// Starter use cases (editable in Admin → Content → Use cases). Illustrative — no client claims or statistics.
import type { UseCase } from "@/types";

export type UseCaseSeed = Omit<UseCase, "id" | "updated_at" | "updated_by" | "published" | "sort_order">;

export const seedUseCases: UseCaseSeed[] = [
  {
    slug: "after-hours-enquiries",
    title: "Never miss an after-hours enquiry",
    summary: "An AI assistant answers website and WhatsApp messages day and night, captures details and books follow-ups.",
    icon: "MessageCircle",
    audience: "Small businesses, clinics, salons, agencies",
    problem:
      "Customers message in the evening and at weekends, when nobody is around to reply. By the morning many have already contacted someone else, and the ones who wait have to repeat themselves.",
    approach:
      "A Zyvilo assistant replies within seconds using information you approve — services, opening hours, price ranges, policies. It asks a few questions to understand what the customer needs, saves their details to your CRM and offers a callback or booking slot. Anything it can't answer is handed to your team first thing, with the full conversation attached.",
    example:
      "At 10:40pm a parent asks a tutoring centre about weekend maths classes. The assistant explains the options, collects the child's year group and books a trial-class call for Monday at 11am. The centre manager sees a short summary when they log in.",
    before: ["Messages wait until the next working day", "Staff start every morning clearing an inbox", "Details are scattered across chats"],
    after: ["Every message gets a helpful reply in seconds", "Your team starts the day with organised, qualified enquiries", "Contact details and conversations are saved in one place"],
    benefits: ["Respond at any hour without extra staff", "Consistent answers from your approved information", "Clear hand-over to people when it matters"],
    solution_slugs: ["zyvilo-connect", "zyvilo-voice"],
    industry_slugs: ["salons-spas", "education", "real-estate", "healthcare-administration"],
    workflow_json: [
      { label: "Customer Message", kind: "trigger", detail: "A message arrives on your website chat or WhatsApp outside office hours." },
      { label: "Reception Agent", kind: "agent", detail: "Replies instantly and asks what the customer needs." },
      { label: "CRM", kind: "system", detail: "Saves the contact and a summary of the conversation." },
      { label: "Book Callback", kind: "system", detail: "Offers available times and books a callback or appointment." },
      { label: "Morning Summary", kind: "outcome", detail: "Your team sees every new enquiry, already organised." },
    ],
    seo_json: { title: "Use case: 24/7 enquiry handling with AI", description: "How an AI assistant answers after-hours enquiries, captures details and books follow-ups." },
  },
  {
    slug: "lead-qualification-and-booking",
    title: "Qualify new leads and book sales calls",
    summary: "New form and ad leads get an instant, friendly follow-up that asks your qualifying questions and books the right salesperson.",
    icon: "Target",
    audience: "Growing SMEs, B2B services, real estate, education",
    problem:
      "Leads arrive from forms, ads and portals, but follow-up depends on who is free. Good leads go cold while the team chases ones that were never a fit, and the CRM is always a step behind.",
    approach:
      "A qualification agent contacts each new lead straight away, asks the questions you define (budget, timing, need), scores interest using simple rules you agree with, and updates your CRM. Qualified leads are offered a meeting with the right person; the rest are added to a nurture list.",
    example:
      "A buyer submits a property portal enquiry. Within a minute the assistant asks about budget, area and move-in date, matches two suitable listings and books a site visit with the agent covering that area.",
    before: ["Hours or days before first contact", "Inconsistent qualification between team members", "Manual CRM data entry"],
    after: ["First contact within minutes", "Every lead asked the same qualifying questions", "CRM updated automatically with answers"],
    benefits: ["Spend sales time on serious buyers", "Transparent, rule-based qualification you control", "Fewer leads lost to slow follow-up"],
    solution_slugs: ["zyvilo-sales", "zyvilo-connect"],
    industry_slugs: ["real-estate", "education", "professional-services", "it-saas"],
    workflow_json: [
      { label: "New Lead", kind: "trigger", detail: "A form, ad or portal enquiry arrives." },
      { label: "Qualification Agent", kind: "agent", detail: "Asks your qualifying questions in a friendly conversation." },
      { label: "CRM Update", kind: "system", detail: "Creates or updates the contact with answers and a score." },
      { label: "Calendar", kind: "system", detail: "Books a meeting with the right salesperson." },
      { label: "Sales Summary", kind: "outcome", detail: "The salesperson receives a brief before the call." },
    ],
    seo_json: { title: "Use case: AI lead qualification & meeting booking", description: "Respond to every new lead in minutes, qualify consistently and book sales calls automatically." },
  },
  {
    slug: "appointments-and-reminders",
    title: "Bookings, reschedules and reminders on autopilot",
    summary: "Customers book, move or cancel appointments by chat or phone, and get reminders that reduce no-shows.",
    icon: "Phone",
    audience: "Salons & spas, clinics (admin only), restaurants, consultants",
    problem:
      "Staff stop what they're doing to answer booking calls and messages. Rescheduling takes several back-and-forth messages, and missed appointments leave gaps in the day.",
    approach:
      "A booking assistant on your phone line, website and WhatsApp checks real availability, confirms appointments, handles reschedules and cancellations, and sends reminders before each visit. Urgent or unusual requests are transferred to a person.",
    example:
      "A client calls a salon during a busy afternoon. The voice assistant books a colour appointment for Thursday at 3pm, texts a confirmation, and sends a reminder the day before with a one-tap reschedule link.",
    before: ["Phones ring during appointments", "Rescheduling by long message threads", "No-shows discovered too late"],
    after: ["Bookings handled while your team keeps working", "Reschedules done in one conversation", "Automatic reminders before every visit"],
    benefits: ["Fewer interruptions for staff", "Fuller calendars", "A record of every booking conversation"],
    solution_slugs: ["zyvilo-voice", "zyvilo-connect"],
    industry_slugs: ["salons-spas", "restaurants", "healthcare-administration"],
    workflow_json: [
      { label: "Call or Message", kind: "trigger", detail: "A customer wants to book, move or cancel." },
      { label: "Booking Agent", kind: "agent", detail: "Understands the request and the service needed." },
      { label: "Availability", kind: "system", detail: "Checks your booking calendar in real time." },
      { label: "Confirm", kind: "system", detail: "Books the slot and sends a confirmation." },
      { label: "Reminder", kind: "outcome", detail: "Sends a reminder with an easy reschedule option." },
    ],
    seo_json: { title: "Use case: automated booking & reminders", description: "Let customers book, reschedule and get reminders automatically by phone, chat or WhatsApp." },
  },
  {
    slug: "support-triage-and-escalation",
    title: "Answer routine support questions, escalate the rest",
    summary: "A support agent resolves common questions from your help content and passes complex cases to your team with full context.",
    icon: "LifeBuoy",
    audience: "E-commerce, SaaS, service businesses",
    problem:
      "Support queues fill with the same questions — order status, returns, how-to. Customers wait for simple answers, and complex issues get stuck behind them, often missing key details.",
    approach:
      "A support agent answers routine questions using your knowledge base and policies, looks up order or account information where you allow it, and collects the details your team needs. Sensitive or unusual cases are escalated to a person with a clear summary — never guessed at.",
    example:
      "A shopper asks where their order is. The agent checks the carrier, shares the tracking update and explains the return window. When another customer reports a damaged item, the agent gathers photos and order details and opens a ticket for staff.",
    before: ["Long queues of repeat questions", "Customers waiting hours for simple answers", "Escalations missing order details"],
    after: ["Routine questions answered instantly", "Your team focuses on cases that need judgement", "Every escalation arrives with a full summary"],
    benefits: ["Shorter wait times", "Consistent, policy-based answers", "Better hand-offs to people"],
    solution_slugs: ["zyvilo-support", "zyvilo-insights"],
    industry_slugs: ["e-commerce", "it-saas", "travel"],
    workflow_json: [
      { label: "Customer Question", kind: "trigger", detail: "A customer asks for help by chat or email." },
      { label: "Support Agent", kind: "agent", detail: "Understands the issue and checks your help content." },
      { label: "Lookup", kind: "system", detail: "Checks order or account status where permitted." },
      {
        label: "Resolve or Escalate",
        kind: "human",
        detail: "Routine questions are answered; complex ones go to a person.",
        branches: [
          { label: "Answer", detail: "Clear, approved answer sent." },
          { label: "Human Escalation", detail: "A team member takes over with full context." },
        ],
      },
      { label: "Logged", kind: "outcome", detail: "The conversation and outcome are recorded." },
    ],
    seo_json: { title: "Use case: AI support triage & escalation", description: "Resolve routine support questions instantly and escalate complex cases with full context." },
  },
  {
    slug: "document-intake",
    title: "Collect and check documents without the chasing",
    summary: "An intake team of AI agents requests the right documents, checks they're complete and prepares them for review.",
    icon: "Briefcase",
    audience: "Professional services, recruitment, education admissions",
    problem:
      "Onboarding a client, candidate or student means requesting documents, chasing missing ones and checking each file by hand before the real work can start.",
    approach:
      "A small team of agents handles intake: one sends a tailored checklist, one checks uploads for missing or mismatched information, and one sends polite reminders. Your staff review a complete, organised file and approve the next step.",
    example:
      "A new accounting client signs up. The intake agents request ID, last year's return and bank statements, spot that one statement month is missing, follow up automatically and notify the accountant once the file is complete.",
    before: ["Repeated reminder emails", "Incomplete files discovered late", "Documents spread across inboxes"],
    after: ["Clear checklist sent automatically", "Gaps flagged as soon as files arrive", "One complete file ready for review"],
    benefits: ["Faster onboarding", "Less admin for skilled staff", "People approve every file before work begins"],
    solution_slugs: ["zyvilo-teams", "zyvilo-flow"],
    industry_slugs: ["professional-services", "recruitment", "education"],
    workflow_json: [
      { label: "New Client", kind: "trigger", detail: "A client, candidate or student is onboarded." },
      {
        label: "Intake Team",
        kind: "agent",
        detail: "Specialist agents work in parallel.",
        branches: [
          { label: "Checklist Agent", detail: "Sends the right document list." },
          { label: "Checking Agent", detail: "Checks uploads for gaps." },
          { label: "Reminder Agent", detail: "Follows up on missing items." },
        ],
      },
      { label: "Staff Review", kind: "human", detail: "A team member reviews the complete file." },
      { label: "Ready to Start", kind: "outcome", detail: "Work begins with everything in place." },
    ],
    seo_json: { title: "Use case: automated document intake", description: "AI agents request, check and chase documents so your team reviews complete files." },
  },
  {
    slug: "quote-to-booking",
    title: "From quote request to confirmed booking",
    summary: "A supervisor agent coordinates specialists to check availability, prepare a quote and schedule a call — with human approval before anything is sent.",
    icon: "Network",
    audience: "Travel, events, operations-heavy SMEs",
    problem:
      "A single quote request touches several people and tools: checking availability, pricing, preparing a proposal and arranging a call. Hand-offs cause delays and things fall through the cracks.",
    approach:
      "A supervisor agent receives the request and assigns parts of it to specialist agents that work in parallel — availability, pricing and scheduling. It combines their results into a draft quote, which a team member approves before it goes to the customer.",
    example:
      "A company asks a travel agency for a 30-person offsite quote. The supervisor sends availability checks to the hotel agent, builds a cost estimate with the pricing agent and finds call slots with the scheduling agent. The account manager reviews the draft and sends it the same day.",
    before: ["Requests passed between several people", "Quotes take days to assemble", "No single view of where a request is stuck"],
    after: ["Specialists work on each part at the same time", "Draft quotes ready for review quickly", "Every step tracked from request to booking"],
    benefits: ["Faster turnaround on complex requests", "People approve pricing before it's sent", "Visibility into every step"],
    solution_slugs: ["zyvilo-orchestrate", "zyvilo-teams"],
    industry_slugs: ["travel", "it-saas", "professional-services"],
    workflow_json: [
      { label: "Quote Request", kind: "trigger", detail: "A customer asks for a quote." },
      { label: "Supervisor Agent", kind: "supervisor", detail: "Splits the request and assigns specialists." },
      {
        label: "Specialists",
        kind: "agent",
        detail: "Three specialists work at the same time.",
        branches: [
          { label: "Availability Agent", detail: "Checks capacity and dates." },
          { label: "Pricing Agent", detail: "Builds the estimate." },
          { label: "Scheduling Agent", detail: "Finds call times." },
        ],
      },
      { label: "Manager Approval", kind: "human", detail: "A team member reviews and approves the quote." },
      { label: "Quote & Call Booked", kind: "outcome", detail: "The customer receives the quote and a confirmed call." },
    ],
    seo_json: { title: "Use case: supervisor-led quote to booking", description: "A supervisor agent coordinates specialists to turn quote requests into confirmed bookings, with human approval." },
  },
];
