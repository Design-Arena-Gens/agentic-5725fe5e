import { FeatureCard } from '@/components/FeatureCard';

const features = [
  {
    title: 'Location-Aware Routing',
    description:
      'Auto-assign every inbound lead to the teammate responsible for the territory stored in Google Sheets.',
    highlights: [
      'Reads the AssignmentMatrix tab to map location → assignee → WhatsApp number',
      'Falls back to a default escalation team when no direct match exists',
      'Persists the resolved assignment with a timestamp in the Leads tab'
    ]
  },
  {
    title: 'Two-Way WhatsApp Sync',
    description:
      'Send templated WhatsApp notifications to assignees and capture their replies or delivery events.',
    highlights: [
      'Initial alert is sent with the WhatsApp Cloud API template `lead_assignment`',
      'Inbound replies or message statuses update Google Sheets automatically',
      'Team members can close leads by replying “close”; the sheet is updated instantly'
    ]
  },
  {
    title: 'Trackable Timeline',
    description:
      'Monitor every touchpoint and status change with append-only logs in Google Sheets.',
    highlights: [
      'Leads tab tracks owner, latest status, and escalation path',
      'Interactions tab captures raw WhatsApp replies for auditing',
      'Workflow returns structured JSON so upstream CRMs can stay in sync'
    ]
  }
];

const steps = [
  {
    title: 'Prepare Google Sheets',
    details: [
      'Create a spreadsheet with tabs `AssignmentMatrix`, `Leads`, and `Interactions`.',
      'AssignmentMatrix requires columns: `territory`, `assignee`, `whatsapp`, `escalation_team` (add a row with `territory = default`).',
      'Leads tab headers (row 1): `leadId`, `submittedAt`, `fullName`, `email`, `phone`, `location`, `productInterest`, `source`, `assignedTo`, `status`, `assignmentSource`.',
      'Interactions tab headers: `timestamp`, `leadId`, `actor`, `role`, `message`, `status`.'
    ]
  },
  {
    title: 'Create Credentials in n8n',
    details: [
      'Google Sheets OAuth2 credential named `Google Sheets OAuth2` with access to the spreadsheet.',
      'HTTP Basic Auth credential `WhatsApp Cloud API` using your WhatsApp Cloud API token as the password.',
      'Replace placeholder IDs inside the workflow (`GOOGLE_SHEET_ID_*`, `WHATSAPP_PHONE_NUMBER_ID`).'
    ]
  },
  {
    title: 'Deploy Webhooks',
    details: [
      'Set the lead intake URL `/leads/ingest` as the target for your forms or CRM.',
      'Configure WhatsApp Webhooks callback to `/leads/whatsapp/callback` in Meta Developer settings.',
      'Publish the workflow in n8n so both webhooks are reachable from the public internet.'
    ]
  },
  {
    title: 'Roll Out to Teams',
    details: [
      'Share the lead routing template text with teammates so they can close leads by replying “close”.',
      'Monitor the `Leads` sheet to ensure statuses move from `New` → `In Progress` → `Closed Won`.',
      'Use the `Interactions` tab for QA and training on team responses.'
    ]
  }
];

const automationFlow = [
  {
    title: 'Webhook Intake',
    copy:
      'Receives lead payloads via POST, normalizes fields, and enriches them with timestamps and generated IDs.'
  },
  {
    title: 'Assignment Resolution',
    copy:
      'Reads the AssignmentMatrix sheet, matches the location to a teammate, and chooses a fallback assignee if necessary.'
  },
  {
    title: 'Persistence & Notification',
    copy:
      'Appends the finalized lead into the Leads tab, pushes a WhatsApp template message to the assignee, and responds upstream.'
  },
  {
    title: 'Two-Way Sync',
    copy:
      'A secondary webhook captures WhatsApp delivery events or replies, updates lead status, logs the conversation, and closes the loop when the teammate confirms completion.'
  }
];

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16 md:px-10">
      <section className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-500/40 bg-primary-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-primary-200">
          N8N + Google Sheets + WhatsApp
        </span>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Lead assignment workflow with two-way WhatsApp updates
        </h1>
        <p className="max-w-3xl text-lg text-slate-300">
          Drop this workflow into n8n to auto-route incoming leads based on location, ping reps on
          WhatsApp, and sync their replies back into Google Sheets until each opportunity is closed.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/workflows/lead-assignment.json"
            download
            className="inline-flex items-center justify-center rounded-xl bg-primary-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-primary-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
          >
            Download n8n Workflow JSON
          </a>
          <a
            href="#setup"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-primary-400 hover:text-primary-200"
          >
            Follow implementation guide
          </a>
        </div>
        <div className="grid gap-4 text-sm text-slate-300 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <p className="font-semibold text-primary-200">Trigger Endpoints</p>
            <p className="mt-2 font-mono text-xs text-slate-400">POST /leads/ingest</p>
            <p className="font-mono text-xs text-slate-400">POST /leads/whatsapp/callback</p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <p className="font-semibold text-primary-200">Sheets Tabs</p>
            <p className="mt-2 text-sm text-slate-300">AssignmentMatrix · Leads · Interactions</p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <p className="font-semibold text-primary-200">WhatsApp Template</p>
            <p className="mt-2 text-sm text-slate-300">lead_assignment (customizable)</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
            highlights={feature.highlights}
          />
        ))}
      </section>

      <section id="setup" className="space-y-6">
        <h2 className="text-2xl font-semibold text-slate-100">Implementation steps</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {steps.map(({ title, details }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/30"
            >
              <h3 className="text-lg font-semibold text-primary-100">{title}</h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-300">
                {details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">Workflow overview</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {automationFlow.map(({ title, copy }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-6"
            >
              <h3 className="text-base font-semibold text-primary-200">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{copy}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-sm text-slate-300">
          <p className="font-semibold text-primary-200">Google Sheets ranges to update</p>
          <pre className="mt-3 overflow-auto rounded-xl bg-slate-900/80 p-4 text-xs text-primary-100">
AssignmentMatrix!A:E
Leads!A:K
Interactions!A:F
          </pre>
          <p className="mt-4">
            Swap the placeholder spreadsheet IDs (`GOOGLE_SHEET_ID_ASSIGNMENTS`, `GOOGLE_SHEET_ID_LEADS`)
            in the workflow before activating it. Keep column order consistent with the expressions.
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold text-slate-100">WhatsApp template suggestion</h2>
        <div className="rounded-2xl border border-primary-500/30 bg-primary-500/10 p-6 text-sm text-primary-50">
          <p className="font-semibold uppercase tracking-[0.2em] text-xs text-primary-200">
            Template: lead_assignment
          </p>
          <pre className="mt-3 whitespace-pre-wrap font-mono text-xs leading-6 text-primary-50">
Hello {'{{1}}'}, you have been assigned a new lead in {'{{2}}'}.
Product interest: {'{{3}}'}
Lead ID: {'{{4}}'}
Reply with an update or send &quot;close&quot; once the deal is done.
          </pre>
        </div>
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 text-sm text-slate-300">
          <p className="font-semibold text-primary-200">Two-way flow</p>
          <ul className="mt-3 space-y-2">
            <li>
              1. Team member responds in WhatsApp → webhook captures reply → lead sheet updates status.
            </li>
            <li>
              2. Reply logs into the Interactions tab for historical context and QA.
            </li>
            <li>
              3. When they reply “close”, the workflow marks the opportunity as Closed Won.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-100">Environment variables to configure</h2>
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 text-sm text-slate-300">
          <ul className="space-y-2">
            <li>
              <span className="font-semibold text-primary-200">WHATSAPP_PHONE_NUMBER_ID:</span> for the
              Cloud API endpoint path.
            </li>
            <li>
              <span className="font-semibold text-primary-200">GOOGLE_SHEET_ID_ASSIGNMENTS:</span> ID of the
              assignment matrix spreadsheet.
            </li>
            <li>
              <span className="font-semibold text-primary-200">GOOGLE_SHEET_ID_LEADS:</span> ID of the lead
              tracking spreadsheet.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
