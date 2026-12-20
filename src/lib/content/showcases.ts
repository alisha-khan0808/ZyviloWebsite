// "Proof of work" showcase builds. These are Zyvilo demo builds run on SYNTHETIC data —
// every panel is labelled as such on the site. They demonstrate capability; they are not
// client case studies. Never add client names, logos, testimonials or claimed results here.
import type { WorkflowStep } from "@/types";

export interface ChatMessage {
  from: "customer" | "bot" | "staff" | "system";
  text: string;
  time: string;
  /** Optional quick-reply buttons or a card shown under the message. */
  chips?: string[];
}

export interface Showcase {
  slug: string;
  title: string;
  industry: string;
  icon: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  channels: string[];
  modules: { title: string; body: string }[];
  architecture: { supervisor: string; specialists: { name: string; job: string }[]; human: string };
  workflow: WorkflowStep[];
  chat: { title: string; channel: string; contact: string; messages: ChatMessage[] };
  log: { time: string; actor: string; event: string; status?: "ok" | "wait" | "human" }[];
  dashboard: {
    title: string;
    kpis: { label: string; value: string; note: string }[];
    chart: { title: string; bars: { label: string; value: number }[] };
    table: { title: string; columns: string[]; rows: string[][] };
  };
  journey: { stage: string; detail: string; when: string }[];
  stack: string[];
  approvals: string[];
  solutionSlug: string;
}

export const showcases: Showcase[] = [
  {
    slug: "two-wheeler-showroom-task-bot",
    title: "Two-Wheeler Showroom Task Bot",
    industry: "Automotive dealership",
    icon: "Bike",
    tagline: "Sales, finance and service desk on WhatsApp — with staff tasks auto-assigned",
    summary:
      "A WhatsApp assistant for a two-wheeler dealership that answers model and on-road price questions, estimates EMIs, books test rides and service slots, and creates follow-up tasks for the right sales executive.",
    challenge:
      "Dealership phones and WhatsApp numbers are flooded with the same questions — on-road price, EMI, colours in stock, service slots. Enquiries go unanswered during rush hours, and follow-ups depend on which executive happened to pick up.",
    solution:
      "A supervisor agent reads every incoming message and hands it to the right specialist: a sales agent for models and prices, a finance agent for EMI estimates and document checklists, and a service agent for bookings and reminders. Every qualified enquiry becomes a task on the showroom board, assigned to an executive with a due time.",
    channels: ["WhatsApp Business", "Website chat", "Showroom tablet"],
    modules: [
      { title: "Model & on-road price assistant", body: "Answers variant, colour and on-road price questions from the dealer's price sheet, including RTO and insurance components." },
      { title: "EMI estimator", body: "Gives indicative EMIs for chosen tenure and down payment, clearly marked as estimates pending lender approval." },
      { title: "Test-ride booking", body: "Offers available slots by branch and model, confirms on WhatsApp and reminds the customer an hour before." },
      { title: "Service desk", body: "Books periodic services, shares estimated costs from the service menu and sends pickup-ready updates." },
      { title: "Executive task board", body: "Every hot lead becomes a task with owner, due time and full chat context; overdue tasks escalate to the manager." },
      { title: "Renewal & service reminders", body: "Scheduled reminders for free services and insurance renewal dates." },
    ],
    architecture: {
      supervisor: "Showroom Supervisor",
      specialists: [
        { name: "Sales Agent", job: "Models, variants, on-road price, availability" },
        { name: "Finance Agent", job: "EMI estimates, document checklist" },
        { name: "Service Agent", job: "Service slots, cost estimates, reminders" },
        { name: "Task Agent", job: "Creates and assigns executive follow-ups" },
      ],
      human: "Sales manager approves discounts and exchange valuations",
    },
    workflow: [
      { label: "WhatsApp Message", kind: "trigger", detail: "A customer asks about a scooter's on-road price." },
      { label: "Showroom Supervisor", kind: "supervisor", detail: "Classifies the request and routes it." },
      {
        label: "Specialists",
        kind: "agent",
        detail: "Sales and finance agents answer together.",
        branches: [
          { label: "Sales Agent", detail: "On-road price and colours." },
          { label: "Finance Agent", detail: "Indicative EMI options." },
        ],
      },
      { label: "Test Ride Booked", kind: "system", detail: "Slot confirmed at the nearest branch." },
      { label: "Executive Task", kind: "human", detail: "Follow-up task assigned to a sales executive." },
      { label: "Visit & Booking", kind: "outcome", detail: "Customer arrives for the ride with details ready." },
    ],
    chat: {
      title: "On-road price → test ride",
      channel: "WhatsApp",
      contact: "Showroom Assistant",
      messages: [
        { from: "customer", text: "Hi, what's the on-road price of the 125cc scooter, disc variant?", time: "10:02" },
        { from: "bot", text: "Hi! For the 125cc Disc variant in your city, the on-road price is ₹1,04,850 (ex-showroom ₹89,400 + RTO ₹8,950 + insurance ₹6,500). Available in Matte Grey, Pearl White and Racing Red.", time: "10:02" },
        { from: "customer", text: "EMI options with 20k down?", time: "10:03" },
        { from: "bot", text: "Indicative EMIs with ₹20,000 down payment (final rate depends on lender approval):", time: "10:03", chips: ["12 months · ₹7,520", "24 months · ₹4,060", "36 months · ₹2,910"] },
        { from: "customer", text: "Can I take a test ride tomorrow evening?", time: "10:04" },
        { from: "bot", text: "Sure — Main Road branch has 5:30 pm and 6:15 pm tomorrow. Which works?", time: "10:04", chips: ["5:30 pm", "6:15 pm"] },
        { from: "customer", text: "6:15", time: "10:05" },
        { from: "bot", text: "Booked ✅ Test ride, 125cc Disc, tomorrow 6:15 pm at Main Road branch. Please bring your driving licence. Rahul from our sales team will meet you.", time: "10:05" },
        { from: "system", text: "Task created → Rahul (Sales) · Call before test ride · due tomorrow 5:00 pm", time: "10:05" },
      ],
    },
    log: [
      { time: "10:02:11", actor: "Supervisor", event: "Intent: price_enquiry · model=125cc Disc · city=detected", status: "ok" },
      { time: "10:02:12", actor: "Sales Agent", event: "Price sheet lookup → on-road ₹1,04,850 (3 components)", status: "ok" },
      { time: "10:03:40", actor: "Finance Agent", event: "EMI estimate · down ₹20,000 · 3 tenures · marked indicative", status: "ok" },
      { time: "10:04:18", actor: "Sales Agent", event: "Branch calendar → 2 free test-ride slots", status: "ok" },
      { time: "10:05:02", actor: "Sales Agent", event: "Slot held · test ride 6:15 pm · reminder scheduled T-60 min", status: "ok" },
      { time: "10:05:03", actor: "Task Agent", event: "Task #T-1184 → Rahul · due 5:00 pm next day", status: "human" },
      { time: "10:05:03", actor: "CRM", event: "Lead stage: Enquiry → Test ride booked", status: "ok" },
    ],
    dashboard: {
      title: "Showroom operations board",
      kpis: [
        { label: "Chats handled today", value: "142", note: "sample" },
        { label: "Test rides booked", value: "23", note: "sample" },
        { label: "Open executive tasks", value: "17", note: "3 due within 1 hr" },
        { label: "Service slots booked", value: "31", note: "sample" },
      ],
      chart: {
        title: "Enquiries by topic (today)",
        bars: [
          { label: "On-road price", value: 48 },
          { label: "EMI / finance", value: 34 },
          { label: "Service booking", value: 31 },
          { label: "Test ride", value: 23 },
          { label: "Insurance renewal", value: 6 },
        ],
      },
      table: {
        title: "Executive task board",
        columns: ["Task", "Customer", "Owner", "Due", "Status"],
        rows: [
          ["Call before test ride", "Customer #A-2291", "Rahul", "Today 5:00 pm", "Open"],
          ["Share exchange valuation", "Customer #A-2287", "Priya", "Today 3:30 pm", "Needs manager"],
          ["Finance docs follow-up", "Customer #A-2279", "Imran", "Tomorrow 11:00 am", "Open"],
          ["Delivery date confirmation", "Customer #A-2264", "Rahul", "Done", "Closed"],
        ],
      },
    },
    journey: [
      { stage: "Enquiry", detail: "Price question on WhatsApp, answered in seconds", when: "Day 1 · 10:02" },
      { stage: "Finance", detail: "Indicative EMIs shared with document checklist", when: "Day 1 · 10:03" },
      { stage: "Test ride", detail: "Slot booked, reminder sent 1 hour before", when: "Day 2 · 6:15 pm" },
      { stage: "Booking", detail: "Executive closes with manager-approved offer", when: "Day 2 · 7:00 pm" },
      { stage: "Delivery & service", detail: "Delivery update, then free-service reminders", when: "Day 9 onward" },
    ],
    stack: ["WhatsApp Business Platform", "Dealer price sheet (Google Sheets)", "Branch calendars", "CRM", "Task board", "Zyvilo agents"],
    approvals: ["Discounts and exchange valuations need a manager", "Final loan terms come from the lender, never the bot"],
    solutionSlug: "zyvilo-orchestrate",
  },
  {
    slug: "healthcare-operations-automation",
    title: "Medical & Healthcare Operations Automation",
    industry: "Clinics & diagnostics",
    icon: "Stethoscope",
    tagline: "Appointments, intake, reminders and report updates — clinical decisions stay with doctors",
    summary:
      "A complete front-office automation system for a multi-doctor clinic with in-house diagnostics: voice and WhatsApp booking, digital intake, reminders, report-ready notifications, billing paperwork collection and follow-up scheduling.",
    challenge:
      "Reception teams juggle phone bookings, walk-ins, reschedules, report collection calls and insurance paperwork. Patients wait on hold for simple things, and no-shows leave gaps in doctors' schedules.",
    solution:
      "An administrative supervisor coordinates booking, intake, reminder and records agents across phone and WhatsApp. It never gives medical advice: anything clinical is routed straight to staff with a summary, and doctors approve every follow-up plan.",
    channels: ["Voice (phone line)", "WhatsApp", "Patient intake link", "Reception dashboard"],
    modules: [
      { title: "Voice & WhatsApp booking", body: "Books, reschedules and cancels by doctor, department and slot; handles family bookings." },
      { title: "Digital intake", body: "Sends a pre-visit form for demographics, reason for visit and insurance details — no clinical records requested by chat." },
      { title: "Reminders & no-show recovery", body: "Day-before and same-day reminders, plus a rebook offer if a patient misses a slot." },
      { title: "Report-ready notifications", body: "Tells patients when diagnostic reports are ready to collect or view in the patient portal." },
      { title: "Billing & pre-auth paperwork", body: "Collects documents needed for insurance pre-authorisation and flags missing items for the billing desk." },
      { title: "Doctor-approved follow-ups", body: "Proposes follow-up dates from the doctor's notes for approval before contacting the patient." },
    ],
    architecture: {
      supervisor: "Clinic Admin Supervisor",
      specialists: [
        { name: "Booking Agent", job: "Slots, reschedules, family bookings" },
        { name: "Intake Agent", job: "Pre-visit forms, insurance details" },
        { name: "Reminder Agent", job: "Reminders, no-show recovery" },
        { name: "Records Agent", job: "Report-ready updates, paperwork" },
      ],
      human: "Clinical questions always go to staff; doctors approve follow-ups",
    },
    workflow: [
      { label: "Patient Call", kind: "trigger", detail: "A patient calls to book a cardiology consult." },
      { label: "Admin Supervisor", kind: "supervisor", detail: "Checks the request is administrative, not clinical." },
      {
        label: "Specialists",
        kind: "agent",
        detail: "Booking and intake happen together.",
        branches: [
          { label: "Booking Agent", detail: "Finds a slot with the requested doctor." },
          { label: "Intake Agent", detail: "Sends the pre-visit form." },
        ],
      },
      { label: "Reminders", kind: "system", detail: "Day-before and 2-hour reminders." },
      { label: "Doctor Review", kind: "human", detail: "Doctor approves the follow-up plan." },
      { label: "Follow-up Booked", kind: "outcome", detail: "Patient receives the approved follow-up date." },
    ],
    chat: {
      title: "Booking with intake and reminder",
      channel: "WhatsApp",
      contact: "Clinic Front Desk",
      messages: [
        { from: "customer", text: "Need an appointment with the cardiologist this week for my father", time: "09:14" },
        { from: "bot", text: "I can help with that. Dr. Mehta (Cardiology) has Thursday 11:30 am or Friday 4:00 pm. Is this a first visit?", time: "09:14", chips: ["Thu 11:30 am", "Fri 4:00 pm"] },
        { from: "customer", text: "Thursday. Yes first visit. He has chest pain since morning", time: "09:15" },
        { from: "bot", text: "Chest pain needs prompt medical attention. Please call 112 now or go to the nearest emergency department. I've also alerted our duty nurse to call you.", time: "09:15" },
        { from: "system", text: "⚠ Urgent symptom detected → duty nurse alerted · booking flow paused", time: "09:15" },
        { from: "staff", text: "Hello, this is Nurse Anita from the clinic. Calling you now.", time: "09:17" },
      ],
    },
    log: [
      { time: "09:14:02", actor: "Supervisor", event: "Intent: book_appointment · dept=Cardiology · patient=family member", status: "ok" },
      { time: "09:14:03", actor: "Booking Agent", event: "Doctor calendar → 2 slots this week", status: "ok" },
      { time: "09:15:21", actor: "Supervisor", event: "Safety rule matched: urgent symptom keywords", status: "human" },
      { time: "09:15:21", actor: "Supervisor", event: "Emergency guidance sent · booking paused", status: "ok" },
      { time: "09:15:22", actor: "Escalation", event: "Duty nurse paged with conversation summary", status: "human" },
      { time: "09:17:40", actor: "Staff", event: "Nurse Anita took over the conversation", status: "human" },
    ],
    dashboard: {
      title: "Reception control panel",
      kpis: [
        { label: "Appointments today", value: "186", note: "sample" },
        { label: "Reminders sent", value: "412", note: "sample" },
        { label: "Reports ready to collect", value: "58", note: "notified" },
        { label: "Escalated to staff", value: "9", note: "all acknowledged" },
      ],
      chart: {
        title: "Requests handled by channel",
        bars: [
          { label: "WhatsApp", value: 71 },
          { label: "Phone (voice agent)", value: 64 },
          { label: "Intake link", value: 39 },
          { label: "Walk-in tablet", value: 12 },
        ],
      },
      table: {
        title: "Needs a human",
        columns: ["Reason", "Patient", "Routed to", "Waiting", "Status"],
        rows: [
          ["Urgent symptom", "Patient #P-7713", "Duty nurse", "0 min", "In progress"],
          ["Insurance pre-auth missing doc", "Patient #P-7698", "Billing desk", "12 min", "Open"],
          ["Follow-up plan approval", "Patient #P-7650", "Dr. Mehta", "1 hr", "Awaiting doctor"],
          ["Report query", "Patient #P-7642", "Lab desk", "Done", "Closed"],
        ],
      },
    },
    journey: [
      { stage: "Booking", detail: "Slot booked by phone or WhatsApp in under two minutes", when: "Mon" },
      { stage: "Intake", detail: "Pre-visit form completed before arrival", when: "Tue" },
      { stage: "Reminders", detail: "Day-before and 2-hour reminders, easy reschedule", when: "Wed–Thu" },
      { stage: "Visit & reports", detail: "Report-ready message when diagnostics are done", when: "Thu" },
      { stage: "Follow-up", detail: "Doctor-approved follow-up date sent to patient", when: "Fri" },
    ],
    stack: ["Cloud telephony (voice agent)", "WhatsApp Business Platform", "Clinic scheduling system (API)", "Secure intake forms", "Reception dashboard", "Zyvilo agents"],
    approvals: ["No medical advice — clinical questions go to staff immediately", "Doctors approve every follow-up plan", "Patient records stay in the clinic's systems"],
    solutionSlug: "zyvilo-voice",
  },
  {
    slug: "gym-operations-system",
    title: "Complete Gym Operations System",
    industry: "Fitness & gyms",
    icon: "Dumbbell",
    tagline: "Leads, trials, memberships, renewals, classes and member re-engagement",
    summary:
      "An end-to-end operating system for a gym chain: enquiry handling, free-trial bookings, membership plans and payment links, renewal reminders, class and PT bookings, and automatic re-engagement of members who stop showing up.",
    challenge:
      "Front desks handle walk-ins, calls and Instagram DMs while trying to chase renewals and fill classes. Members quietly stop coming and only get noticed when they don't renew.",
    solution:
      "A gym supervisor agent runs the member lifecycle: a sales agent converts enquiries to trials and memberships, a member-care agent manages renewals and class bookings, and an engagement agent watches attendance and reaches out before members drift away. Managers approve any discounts or freezes.",
    channels: ["WhatsApp", "Instagram DMs", "Front-desk tablet", "Member app link"],
    modules: [
      { title: "Lead to trial", body: "Answers plan and timing questions, books a free trial and reminds the visitor." },
      { title: "Membership & payments", body: "Explains plans, sends payment links and confirms activation." },
      { title: "Renewal engine", body: "Reminders 15, 7 and 1 day before expiry, with the renewal link." },
      { title: "Class & PT bookings", body: "Books group classes and personal-training sessions with waitlists." },
      { title: "Attendance watch", body: "Spots members who haven't checked in for 10+ days and sends a friendly nudge or trainer call." },
      { title: "Manager approvals", body: "Freezes, transfers and discounts go to the branch manager with one-tap approve." },
    ],
    architecture: {
      supervisor: "Gym Supervisor",
      specialists: [
        { name: "Sales Agent", job: "Enquiries, trials, plan selection" },
        { name: "Member-care Agent", job: "Renewals, freezes, class bookings" },
        { name: "Engagement Agent", job: "Attendance monitoring, win-back nudges" },
        { name: "Billing Agent", job: "Payment links, receipts, dues" },
      ],
      human: "Branch manager approves discounts, freezes and transfers",
    },
    workflow: [
      { label: "Check-in Data", kind: "trigger", detail: "A member hasn't checked in for 12 days." },
      { label: "Engagement Agent", kind: "agent", detail: "Sends a friendly nudge with this week's classes." },
      { label: "Class Booking", kind: "system", detail: "Member books a Saturday HIIT class." },
      { label: "Trainer Call", kind: "human", detail: "If no reply in 3 days, a trainer calls." },
      { label: "Renewal", kind: "outcome", detail: "Renewal link sent 15 days before expiry." },
    ],
    chat: {
      title: "Win-back nudge → class booked",
      channel: "WhatsApp",
      contact: "Gym Front Desk",
      messages: [
        { from: "bot", text: "Hey Arjun 👋 we've missed you this week! Saturday's 8 am HIIT has 4 spots left — want one?", time: "18:30", chips: ["Book Sat 8 am", "Show other classes"] },
        { from: "customer", text: "Was travelling. Book saturday", time: "19:02" },
        { from: "bot", text: "Done ✅ Saturday 8:00 am HIIT with Coach Neha. Also, your membership renews on 28th — want the renewal link now?", time: "19:02", chips: ["Send link", "Remind me later"] },
        { from: "customer", text: "Can I freeze for 2 weeks next month instead?", time: "19:03" },
        { from: "bot", text: "Freezes need the branch manager's okay. I've sent your request — you'll hear back by tomorrow.", time: "19:03" },
        { from: "system", text: "Approval request → Branch manager · 14-day freeze · member #M-5520", time: "19:03" },
      ],
    },
    log: [
      { time: "18:30:00", actor: "Engagement Agent", event: "Rule: no check-in 12 days · member #M-5520 → nudge", status: "ok" },
      { time: "19:02:15", actor: "Member-care Agent", event: "Class booked · HIIT Sat 8:00 · 3 spots left", status: "ok" },
      { time: "19:02:16", actor: "Billing Agent", event: "Renewal due 28th · offer link", status: "wait" },
      { time: "19:03:30", actor: "Supervisor", event: "Freeze request → requires manager approval", status: "human" },
      { time: "19:03:31", actor: "Approvals", event: "Request #AP-311 sent to Branch Manager", status: "human" },
    ],
    dashboard: {
      title: "Branch dashboard",
      kpis: [
        { label: "Active members", value: "1,248", note: "sample" },
        { label: "Trials booked this week", value: "37", note: "sample" },
        { label: "Renewals due (15 days)", value: "96", note: "reminders scheduled" },
        { label: "At-risk members", value: "64", note: "no check-in 10+ days" },
      ],
      chart: {
        title: "Check-ins by hour (today)",
        bars: [
          { label: "6 am", value: 82 },
          { label: "8 am", value: 64 },
          { label: "12 pm", value: 21 },
          { label: "6 pm", value: 97 },
          { label: "8 pm", value: 58 },
        ],
      },
      table: {
        title: "Approvals queue",
        columns: ["Request", "Member", "Details", "Raised", "Status"],
        rows: [
          ["Membership freeze", "#M-5520", "14 days, next month", "19:03", "Pending"],
          ["Branch transfer", "#M-4871", "To City Centre", "Yesterday", "Approved"],
          ["Student discount", "#M-5602", "Valid ID uploaded", "Today 11:20", "Pending"],
        ],
      },
    },
    journey: [
      { stage: "Enquiry", detail: "Instagram DM about plans, answered instantly", when: "Week 0" },
      { stage: "Free trial", detail: "Trial booked and reminded", when: "Week 0" },
      { stage: "Joined", detail: "Payment link, activation and welcome plan", when: "Week 1" },
      { stage: "Engaged", detail: "Class bookings and attendance nudges", when: "Months 1–3" },
      { stage: "Renewal", detail: "Reminders at 15/7/1 days with renewal link", when: "Month 3" },
    ],
    stack: ["WhatsApp Business Platform", "Instagram messaging", "Gym management software (API)", "Payment links", "Attendance data", "Zyvilo agents"],
    approvals: ["Freezes, transfers and discounts need the branch manager", "Members can always reach a person at the front desk"],
    solutionSlug: "zyvilo-teams",
  },
  {
    slug: "real-estate-interiors-customer-journey",
    title: "Real Estate & Interiors Customer Journey Platform",
    industry: "Real estate & interiors",
    icon: "Building2",
    tagline: "From first property enquiry to interiors handover — one connected journey",
    summary:
      "A customer journey platform that takes a buyer from property enquiry, site visit and booking through to interior design consultation, quotation, project milestones and handover — with the customer updated at every step.",
    challenge:
      "Property and interiors teams work in separate tools. Leads from portals get slow replies, site visits are scheduled by phone tag, and once a unit is booked the interiors team starts from scratch. Customers chase updates.",
    solution:
      "A journey supervisor tracks each customer across stages. Specialist agents qualify leads and match properties, schedule site visits, hand booked customers to the interiors desk with their unit details, prepare quotation drafts for designer approval and post milestone updates throughout the project.",
    channels: ["Property portals", "WhatsApp", "Website", "Customer project page"],
    modules: [
      { title: "Lead capture & qualification", body: "Pulls portal and ad leads, asks budget, location and timeline, and scores interest with agreed rules." },
      { title: "Property matching & site visits", body: "Suggests matching units and books site visits with the right sales manager." },
      { title: "Booking hand-off", body: "On booking, passes unit plan, budget and preferences to the interiors desk automatically." },
      { title: "Design consultation & quotes", body: "Books the consultation and drafts a quotation from the material catalogue for designer approval." },
      { title: "Project milestones", body: "Posts progress updates and photos at each milestone on a customer project page." },
      { title: "Handover & referrals", body: "Handover checklist, feedback request and referral invitation." },
    ],
    architecture: {
      supervisor: "Journey Supervisor",
      specialists: [
        { name: "Lead Agent", job: "Qualification, scoring, matching" },
        { name: "Visit Agent", job: "Site visits, reminders, feedback" },
        { name: "Interiors Agent", job: "Consultations, quote drafts" },
        { name: "Project Agent", job: "Milestones, updates, handover" },
      ],
      human: "Sales managers approve pricing; designers approve every quotation",
    },
    workflow: [
      { label: "Portal Lead", kind: "trigger", detail: "A buyer enquires about a 3 BHK." },
      { label: "Journey Supervisor", kind: "supervisor", detail: "Opens a journey and assigns the lead agent." },
      { label: "Site Visit", kind: "system", detail: "Visit booked with the sales manager." },
      { label: "Unit Booked", kind: "human", detail: "Sales manager confirms the booking." },
      {
        label: "Interiors",
        kind: "agent",
        detail: "Interiors work starts in parallel.",
        branches: [
          { label: "Interiors Agent", detail: "Consultation booked, quote drafted." },
          { label: "Project Agent", detail: "Milestone plan created." },
        ],
      },
      { label: "Handover", kind: "outcome", detail: "Keys, finished interiors and a referral invite." },
    ],
    chat: {
      title: "Booking → interiors consultation",
      channel: "WhatsApp",
      contact: "Homes & Interiors",
      messages: [
        { from: "bot", text: "Congratulations on booking Unit B-1204! 🎉 Our interiors team can plan your home while construction finishes. Would you like a free design consultation?", time: "16:10", chips: ["Yes, book it", "Later"] },
        { from: "customer", text: "Yes. Budget around 12 lakhs for full interiors", time: "16:12" },
        { from: "bot", text: "Noted. I've shared your 3 BHK floor plan with our designer. Available consultations: Sat 11 am (studio) or Sun 4 pm (video).", time: "16:12", chips: ["Sat 11 am studio", "Sun 4 pm video"] },
        { from: "customer", text: "Sunday video", time: "16:13" },
        { from: "bot", text: "Booked ✅ Sunday 4 pm video consultation with designer Kavya. You'll get a draft moodboard and quotation after the call, once Kavya approves it.", time: "16:13" },
        { from: "system", text: "Journey stage: Booked → Interiors consultation · unit plan attached", time: "16:13" },
      ],
    },
    log: [
      { time: "16:10:00", actor: "Supervisor", event: "Event: unit B-1204 booked → start interiors stage", status: "ok" },
      { time: "16:12:20", actor: "Interiors Agent", event: "Budget captured ₹12L · 3 BHK plan attached", status: "ok" },
      { time: "16:12:21", actor: "Interiors Agent", event: "Designer calendar → 2 consultation slots", status: "ok" },
      { time: "16:13:05", actor: "Interiors Agent", event: "Consultation booked · Sun 4 pm · video link created", status: "ok" },
      { time: "16:13:06", actor: "Interiors Agent", event: "Quote draft queued → needs designer approval", status: "human" },
      { time: "16:13:06", actor: "CRM", event: "Journey stage updated · customer #C-3307", status: "ok" },
    ],
    dashboard: {
      title: "Customer journey pipeline",
      kpis: [
        { label: "Active journeys", value: "412", note: "sample" },
        { label: "Site visits this week", value: "58", note: "sample" },
        { label: "Quotes awaiting designer", value: "11", note: "oldest 1 day" },
        { label: "Projects on schedule", value: "34 / 37", note: "3 flagged" },
      ],
      chart: {
        title: "Customers by journey stage",
        bars: [
          { label: "Enquiry", value: 168 },
          { label: "Site visit", value: 96 },
          { label: "Booked", value: 61 },
          { label: "Interiors design", value: 50 },
          { label: "In execution", value: 37 },
        ],
      },
      table: {
        title: "Interiors projects",
        columns: ["Unit", "Stage", "Next milestone", "Due", "Health"],
        rows: [
          ["B-1204", "Design consultation", "Moodboard & quote", "Sun", "On track"],
          ["A-0803", "Execution", "Modular kitchen install", "Thu", "On track"],
          ["C-1501", "Execution", "False ceiling", "Overdue 2 days", "Flagged"],
          ["A-0302", "Handover", "Final walkthrough", "Mon", "On track"],
        ],
      },
    },
    journey: [
      { stage: "Enquiry", detail: "Portal lead qualified within minutes", when: "Day 1" },
      { stage: "Site visit", detail: "Visit booked, reminder, post-visit feedback", when: "Day 4" },
      { stage: "Booking", detail: "Manager-confirmed booking, unit plan captured", when: "Day 18" },
      { stage: "Interiors design", detail: "Consultation, designer-approved quotation", when: "Day 22" },
      { stage: "Execution & handover", detail: "Milestone updates, handover and referral invite", when: "Months 2–4" },
    ],
    stack: ["Property portal feeds", "WhatsApp Business Platform", "CRM", "Designer calendars", "Material catalogue", "Customer project page", "Zyvilo agents"],
    approvals: ["Pricing and offers approved by sales managers", "Every quotation approved by a designer", "Milestone photos reviewed before posting"],
    solutionSlug: "zyvilo-orchestrate",
  },
  {
    slug: "coaching-admissions-assistant",
    title: "Coaching Institute Admissions Assistant",
    industry: "Education",
    icon: "GraduationCap",
    tagline: "Course counselling, demo classes, fee plans and document collection",
    summary:
      "An admissions assistant for a coaching institute that answers course and batch questions, books demo classes and counselling, explains fee instalment plans and collects admission documents for staff verification.",
    challenge:
      "Admission season brings hundreds of identical questions about batches, fees and timings. Counsellors spend their day repeating information instead of guiding students.",
    solution:
      "A course agent answers from the institute's approved brochure, a counselling agent books demo classes and sessions, and a documents agent collects and checks admission paperwork before staff verification.",
    channels: ["WhatsApp", "Website chat", "Instagram DMs"],
    modules: [
      { title: "Course & batch FAQ", body: "Batches, timings, faculty and syllabus answered from the approved brochure." },
      { title: "Demo classes", body: "Books demo classes and sends joining details." },
      { title: "Counselling booking", body: "Schedules counselling with the right counsellor by course." },
      { title: "Fee plans", body: "Explains instalment options from the published fee schedule." },
      { title: "Document collection", body: "Collects marksheets and ID, flags missing items for staff verification." },
    ],
    architecture: {
      supervisor: "Admissions Supervisor",
      specialists: [
        { name: "Course Agent", job: "Batches, syllabus, faculty" },
        { name: "Counselling Agent", job: "Demo classes, sessions" },
        { name: "Documents Agent", job: "Paperwork collection & checks" },
      ],
      human: "Counsellors verify documents and approve scholarships",
    },
    workflow: [
      { label: "Student Enquiry", kind: "trigger", detail: "A student asks about the weekend batch." },
      { label: "Course Agent", kind: "agent", detail: "Shares batch details and fee plans." },
      { label: "Demo Class", kind: "system", detail: "Demo class booked for Sunday." },
      { label: "Documents", kind: "agent", detail: "Admission documents collected." },
      { label: "Counsellor Check", kind: "human", detail: "Counsellor verifies and confirms admission." },
      { label: "Enrolled", kind: "outcome", detail: "Welcome kit and timetable sent." },
    ],
    chat: {
      title: "Batch enquiry → demo class",
      channel: "WhatsApp",
      contact: "Admissions Desk",
      messages: [
        { from: "customer", text: "Is there a weekend batch for the foundation course?", time: "20:41" },
        { from: "bot", text: "Yes — Saturday & Sunday, 9 am–1 pm, starting 6th. Fee is ₹48,000, or 3 instalments of ₹16,500. Want to attend a free demo class first?", time: "20:41", chips: ["Book demo", "Talk to counsellor"] },
        { from: "customer", text: "Book demo", time: "20:42" },
        { from: "bot", text: "Booked ✅ Demo class this Sunday 9 am, Room 2. Please bring a notebook. I'll send directions on Saturday evening.", time: "20:42" },
      ],
    },
    log: [
      { time: "20:41:05", actor: "Course Agent", event: "Brochure lookup · weekend batch · fee plan", status: "ok" },
      { time: "20:42:10", actor: "Counselling Agent", event: "Demo class booked · Sun 9:00 · Room 2", status: "ok" },
      { time: "20:42:11", actor: "Reminder", event: "Directions scheduled Sat 6:00 pm", status: "wait" },
    ],
    dashboard: {
      title: "Admissions board",
      kpis: [
        { label: "Enquiries this week", value: "318", note: "sample" },
        { label: "Demo classes booked", value: "74", note: "sample" },
        { label: "Documents pending check", value: "22", note: "staff queue" },
        { label: "Counselling sessions", value: "41", note: "sample" },
      ],
      chart: {
        title: "Enquiries by course",
        bars: [
          { label: "Foundation", value: 121 },
          { label: "Crash course", value: 88 },
          { label: "Test series", value: 64 },
          { label: "Weekend batch", value: 45 },
        ],
      },
      table: {
        title: "Document verification queue",
        columns: ["Student", "Course", "Missing", "Submitted", "Status"],
        rows: [
          ["Student #S-1902", "Foundation", "—", "Today", "Ready to verify"],
          ["Student #S-1897", "Crash course", "Photo ID", "Yesterday", "Reminder sent"],
          ["Student #S-1885", "Test series", "—", "Yesterday", "Verified"],
        ],
      },
    },
    journey: [
      { stage: "Enquiry", detail: "Batch and fee questions answered instantly", when: "Day 1" },
      { stage: "Demo class", detail: "Demo booked with reminders", when: "Day 3" },
      { stage: "Counselling", detail: "Session with a course counsellor", when: "Day 4" },
      { stage: "Admission", detail: "Documents collected, staff-verified", when: "Day 6" },
    ],
    stack: ["WhatsApp Business Platform", "Website chat", "Course brochure (approved content)", "Counsellor calendars", "Document storage", "Zyvilo agents"],
    approvals: ["Counsellors verify every document", "Scholarships and fee waivers approved by staff"],
    solutionSlug: "zyvilo-connect",
  },
  {
    slug: "restaurant-reservations-and-feedback",
    title: "Restaurant Reservations & Feedback Loop",
    industry: "Restaurants",
    icon: "UtensilsCrossed",
    tagline: "Table bookings during rush hour, event enquiries and post-visit feedback",
    summary:
      "A reservation assistant that takes table bookings by phone and WhatsApp during service, routes large-party and event enquiries to the manager, and collects feedback after each visit.",
    challenge:
      "Calls come in exactly when staff are busiest. Missed calls mean empty tables, and feedback only arrives as public reviews.",
    solution:
      "A voice and chat reservation agent checks table availability and confirms bookings, an events agent gathers party details for the manager, and a feedback agent asks guests about their visit the next morning — routing complaints to the manager privately.",
    channels: ["Phone (voice agent)", "WhatsApp", "Google Business messages"],
    modules: [
      { title: "Table reservations", body: "Party size, time and seating preferences with instant confirmation." },
      { title: "Events & large parties", body: "Collects event details and passes a summary to the manager." },
      { title: "Menu & allergen info", body: "Answers from the restaurant's approved menu information." },
      { title: "Feedback loop", body: "Next-morning feedback request; low scores go privately to the manager." },
    ],
    architecture: {
      supervisor: "Host Supervisor",
      specialists: [
        { name: "Reservation Agent", job: "Tables, timings, confirmations" },
        { name: "Events Agent", job: "Large parties, private dining" },
        { name: "Feedback Agent", job: "Post-visit feedback, alerts" },
      ],
      human: "Manager handles events, complaints and special requests",
    },
    workflow: [
      { label: "Call During Service", kind: "trigger", detail: "A guest calls at 8:15 pm." },
      { label: "Reservation Agent", kind: "agent", detail: "Checks table availability." },
      { label: "Booking", kind: "system", detail: "Table for 4 confirmed." },
      { label: "Feedback", kind: "agent", detail: "Feedback request next morning." },
      { label: "Manager Alert", kind: "human", detail: "Low scores go privately to the manager." },
    ],
    chat: {
      title: "Reservation during dinner rush",
      channel: "Voice call (transcript)",
      contact: "Restaurant Host",
      messages: [
        { from: "bot", text: "Good evening, thanks for calling. Would you like to book a table?", time: "20:15" },
        { from: "customer", text: "Yes, table for four tomorrow at 8, outdoor if possible", time: "20:15" },
        { from: "bot", text: "Outdoor for four at 8 pm tomorrow is available. Can I have a name for the booking?", time: "20:15" },
        { from: "customer", text: "Sameer", time: "20:16" },
        { from: "bot", text: "Thank you Sameer — outdoor table for four, tomorrow 8 pm. You'll get an SMS confirmation now.", time: "20:16" },
      ],
    },
    log: [
      { time: "20:15:04", actor: "Reservation Agent", event: "Availability check · 4 pax · outdoor · 20:00", status: "ok" },
      { time: "20:16:01", actor: "Reservation Agent", event: "Booking confirmed · SMS sent", status: "ok" },
      { time: "20:16:02", actor: "Feedback Agent", event: "Feedback request scheduled next day 11:00", status: "wait" },
    ],
    dashboard: {
      title: "Host stand view",
      kpis: [
        { label: "Covers booked tonight", value: "164", note: "sample" },
        { label: "Calls answered by agent", value: "57", note: "sample" },
        { label: "Event enquiries", value: "4", note: "with manager" },
        { label: "Feedback received", value: "38", note: "2 private alerts" },
      ],
      chart: {
        title: "Bookings by time slot",
        bars: [
          { label: "7 pm", value: 28 },
          { label: "8 pm", value: 52 },
          { label: "9 pm", value: 46 },
          { label: "10 pm", value: 18 },
        ],
      },
      table: {
        title: "Manager inbox",
        columns: ["Type", "Guest", "Details", "When", "Status"],
        rows: [
          ["Event enquiry", "Guest #G-882", "Birthday, 22 pax", "Sat", "Call back"],
          ["Feedback alert", "Guest #G-870", "Slow service rating", "Today", "Manager replied"],
        ],
      },
    },
    journey: [
      { stage: "Reservation", detail: "Booked by phone during service", when: "Day 1 · 8:15 pm" },
      { stage: "Reminder", detail: "SMS reminder on the day", when: "Day 2 · 5 pm" },
      { stage: "Visit", detail: "Seated at the preferred table", when: "Day 2 · 8 pm" },
      { stage: "Feedback", detail: "Private feedback, manager follow-up if needed", when: "Day 3 · 11 am" },
    ],
    stack: ["Cloud telephony (voice agent)", "Reservation system", "WhatsApp Business Platform", "SMS", "Zyvilo agents"],
    approvals: ["Events and special requests handled by the manager", "Complaints are never auto-replied"],
    solutionSlug: "zyvilo-voice",
  },
];

export const getShowcase = (slug: string) => showcases.find((s) => s.slug === slug) ?? null;
