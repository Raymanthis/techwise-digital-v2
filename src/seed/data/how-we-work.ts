import type { Inputs } from '../inputs'

/** The three steps: what happens, what you get, how long, who is involved. Keyed by the order of the live site's steps. */
const STEP_COPY = [
  {
    summary: 'We start by listening: what you want to achieve, what gets in the way and what a good result looks like. Then we agree a plan.',
    whatHappens:
      'We meet your team and look at how work gets done today. We write down what you want to change. Where it helps, we run a workshop or build a small proof of concept, so you can test an idea before you commit to it.',
    whatYouGet: 'A written plan in plain English: what we will do, in what order, and how we will know it has worked.',
    howLong: 'It depends on the size of the work. We agree the timeline with you before anything is built.',
    whoIsInvolved: 'You and the people who use the system every day, plus a TechWise lead and a technical specialist.',
  },
  {
    summary: 'We build or set up the solution in stages, check each stage with you and tell you early if anything changes.',
    whatHappens:
      'We deliver in short stages and show you progress as we go. Each decision is checked against the goals you set at the start, and we flag risks as soon as we see them.',
    whatYouGet: 'Something you can try at each stage, and regular reports on progress, cost and risk.',
    howLong: 'It depends on what we are building. The plan from step one sets out the stages and when you will see each one.',
    whoIsInvolved: 'A TechWise delivery lead and engineers, with a named contact on your side to answer questions and test.',
  },
  {
    summary: 'We hand over with clear documentation and training for your team, and stay on hand afterwards if you want us to.',
    whatHappens:
      'We finish the project with documentation and training guides, so your team feels confident using what we built. If you want ongoing help, we agree how support will work.',
    whatYouGet: 'Documentation, training for your team and a clear way to reach us when you need help.',
    howLong: 'Handover is planned from the start. Ongoing support runs for as long as you want it.',
    whoIsInvolved: 'Your team, the TechWise delivery lead and, if you choose support, your account manager.',
  },
]

/** One line on each of the six support add-ons. Up to 80 characters. */
const ADD_ON_LINES: Record<string, string> = {
  'Dedicated Account Management': 'One named person who knows your business and your setup.',
  'Proactive Monitoring & Incident Response': 'We watch for problems and step in when something goes wrong.',
  'Quarterly Performance & Improvement Reviews': 'A regular check on how things are going and what to improve next.',
  'SLA-Backed Support Tiers': 'Support with agreed response times, set out in your contract.',
  'Security, Compliance & Risk Audits': 'A review of your security and compliance, with a clear list of fixes.',
  'Managed Platform & Infrastructure Services': 'We run and look after your platforms and servers day to day.',
}

export const HOW_WE_WORK_COPY = { steps: STEP_COPY, addOnLines: ADD_ON_LINES }

/** The three live process steps and six support add-ons, titles word for word, with the copy written for the launch site. */
export function buildHowWeWork(inputs: Inputs): Record<string, unknown> {
  return {
    steps: inputs.taxonomy.processSteps.map((step, index) => ({ title: step.title, ...STEP_COPY[index] })),
    addOns: inputs.taxonomy.supportAddOns.items.map((title) => {
      const line = ADD_ON_LINES[title]
      if (!line) throw new Error(`how-we-work.ts has no line for the add-on "${title}"`)
      return { title, line }
    }),
  }
}
