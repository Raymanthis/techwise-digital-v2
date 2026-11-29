import type { SeedDoc } from '../core'
import { markdownToLexical } from './lexical'

/* Five questions for each of the twelve services (PRD section 6.2). Answers are one paragraph of 40 to 90 words,
   written as the small Markdown subset in lexical.ts. Where an answer touches licensing, data handling or Microsoft's
   updates it describes and links to Microsoft rather than stating a price, a date or a promise. */

export type FaqCopy = { question: string; answer: string }

export const FAQ_COPY: Record<string, FaqCopy[]> = {
  'user-centred-design': [
    {
      question: 'Do you talk to our customers as well as our staff?',
      answer:
        'Where the design is for customers, yes, and we agree with you who to speak to first. Short conversations and watching people use the current system teach us more than a long survey. We keep sessions small and respect people’s time. You see what we heard, in plain English, before any design starts.',
    },
    {
      question: 'How many people do you need for usability testing?',
      answer:
        'Fewer than most people expect. A handful of people from each user group will show the biggest problems, so we test in small rounds and fix what we find between each one. If your users fall into very different groups, we test with a few from each. We agree the groups with you at the start.',
    },
    {
      question: 'Can you design inside Power Apps or Dynamics 365?',
      answer:
        'Yes, if that is where the system will live. We design within the limits of the tool, so what you approve is something that can really be built. If you are building custom software instead, we design without those limits and hand the specification to your developers or ours.',
    },
    {
      question: 'Do you check that the design is accessible?',
      answer:
        'Yes. We design for keyboard use, screen readers, clear colour contrast and readable text, and we check the final design against WCAG 2.2 AA. It is easier to build accessibility in at the design stage than to add it later. If you have a legal or contractual requirement, tell us early and we will work to it.',
    },
    {
      question: 'Can you improve screens we have already built?',
      answer:
        'Yes. We start by watching people use what you have, find the points where they struggle and redesign those first. You do not have to start again. Often a few changes to the key screens make the biggest difference, and we can hand them to your developers or build them ourselves.',
    },
  ],

  'product-management': [
    {
      question: 'What does a product manager do for us?',
      answer:
        'They keep one list of what the software should do, put it in order and make sure each piece of work ties back to a goal. They also take the hard conversations about what waits. You get a clear roadmap and one person who answers for it, rather than a list that grows without anyone owning it.',
    },
    {
      question: 'We already have a project manager. Do we need this too?',
      answer:
        'The two jobs are different. A project manager makes sure agreed work is delivered on time and on budget. A product manager decides which work is worth doing in the first place, and whether it has helped once it is live. Plenty of organisations have the first and are missing the second.',
    },
    {
      question: 'Can you work with our own developers?',
      answer:
        'Yes. We often work alongside in-house teams or other suppliers. We write the backlog, run planning with them and answer their questions, so they spend their time building rather than guessing what is wanted. If you do not have developers, TechWise can build the work too.',
    },
    {
      question: 'How do you decide what comes first?',
      answer:
        'We score each request on the value it brings, the effort it takes and the risk of leaving it. We agree the scoring with your decision-makers first, so the order is not one person’s opinion. The reasons are written down, which makes it easier to explain a decision to the people who did not get what they asked for.',
    },
    {
      question: 'Do you use Azure DevOps to manage the work?',
      answer:
        'We use it if you already have it or want it. Azure DevOps holds the backlog, the plan and the releases in one place, so everyone sees the same picture. If your team already uses another tool, we are happy to work there instead. See [Azure DevOps on Microsoft Learn](https://learn.microsoft.com/en-us/azure/devops/) for what it does.',
    },
  ],

  'software-development-integrations': [
    {
      question: 'Do you build with .NET and Azure?',
      answer:
        'Yes, that is where most of our custom software is built. .NET is dependable and well supported, and Azure gives us secure hosting and the services around it. We pick tools to suit your needs, so if another approach is better for a particular job, we will say so and explain why.',
    },
    {
      question: 'Can you connect systems that have no API?',
      answer:
        'Often, yes. Many older systems can still export files, share a database or be read through other routes. We look at what each system offers and choose the safest option. We will tell you plainly if a connection would be fragile, and what the alternatives are, before you commit.',
    },
    {
      question: 'Who owns the software you build?',
      answer:
        'Ownership and licensing of custom software are set out in your contract, and we talk them through before any work starts. You should never be left unsure whether you can keep using, change or move what has been built for you. We also hand over documentation, so the work is not tied to us.',
    },
    {
      question: 'How do you stop a new release breaking something?',
      answer:
        'We add automated tests that run on every change, release in small steps and try each release in a separate environment first. If something does go wrong, going back to the previous version is part of the plan. Small, frequent releases are easier to check and to undo than one large one.',
    },
    {
      question: 'Can you take over software another supplier built?',
      answer:
        'Yes. We start with a short review of the code, the hosting and the documentation, and tell you plainly what shape it is in. Then you can choose between support, careful improvement or a rebuild. We do not assume it has to be replaced. Many systems are fine once they are documented and tested.',
    },
  ],

  'web-development-support': [
    {
      question: 'Can our own team edit the website?',
      answer:
        'Yes. We build sites on a content system with a simple editing screen, so your team can change text, images and pages without a developer. We train your editors and leave a short guide. Anything that needs a developer, such as new page layouts, is agreed with you and kept to a minimum.',
    },
    {
      question: 'Will the website be accessible?',
      answer:
        'We build for accessibility from the first design. That means keyboard use, screen readers, clear contrast and readable text. We test against WCAG 2.2 AA before launch and fix what we find. Content added later can undo good work, so we also show your editors how to keep it accessible.',
    },
    {
      question: 'Do you build on SharePoint or on Azure?',
      answer:
        'Both. A SharePoint site suits an intranet or a team portal. A public website usually works better on Azure with a content system built for the job. We will recommend one based on who uses the site and how often it changes. If you want to keep your existing platform, we can work with it.',
    },
    {
      question: 'What happens after the site goes live?',
      answer:
        'It needs looking after: security updates, backups, fixes and small changes. We can do this for you, for a set amount of time each month, or hand everything over so your team or another supplier can take it on. Either way you get documentation, so nobody is locked in.',
    },
    {
      question: 'Can you improve our existing site instead of replacing it?',
      answer:
        'Often, yes. We start by checking speed, accessibility and how visitors move through the site. Fixing those can make a real difference without a rebuild. If the platform is the problem, we will say so and show you the options. You choose, and we explain the cost of each in plain terms.',
    },
  ],

  'mobile-web-apps': [
    {
      question: 'Should our app be built in Power Apps or in custom code?',
      answer:
        'Power Apps suits forms, checklists and internal tools that connect to Microsoft data. It is quicker to build and easy for your team to adjust. Custom code on .NET and Azure suits apps with complex rules, unusual screens or large numbers of public users. We recommend one after hearing what the app must do.',
    },
    {
      question: 'Will the app work without a phone signal?',
      answer:
        'It can, if we plan for it. Power Apps canvas apps can work offline in the Power Apps mobile app, though not in a web browser. Custom apps can store work on the device and send it later. We tell you early which approach suits your use. See [offline canvas apps on Microsoft Learn](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/offline-apps).',
    },
    {
      question: 'How does the app get onto our team’s phones?',
      answer:
        'There are a few routes. Custom apps can go through the public app stores or be shared privately within your organisation, and Power Apps are opened through the Power Apps mobile app. We choose the route with you, based on who the users are and how you manage devices, and we set it up.',
    },
    {
      question: 'Can the app connect to the systems we already use?',
      answer:
        'Yes. An app is only useful if it shares data with the rest of your business. We connect to systems such as Dynamics 365, SharePoint and your own databases, so records are updated once and everyone sees them. We check what each system allows before we promise a design.',
    },
    {
      question: 'Do we need a mobile app, or will a website do?',
      answer:
        'Often a well-built website is enough, and it is simpler to keep up to date. An app earns its place when you need offline use, the camera, location or notifications. We will tell you honestly which suits you. If a website will do, we will say so, even though it is a smaller job.',
    },
  ],

  'ai-automation': [
    {
      question: 'Is our data safe if we use Copilot?',
      answer:
        'Microsoft states that Copilot only shows people data they already have permission to see, and that your prompts and data are not used to train its models. That makes your permissions important, so we review them first. Read the detail in [Microsoft’s Copilot data and privacy page](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy).',
    },
    {
      question: 'What is the difference between Copilot, Copilot Studio and Power Automate?',
      answer:
        'Copilot is the AI assistant inside the Microsoft tools your team already uses. Copilot Studio is where we build custom agents that answer questions or complete tasks using your content. Power Automate runs the flows that move data and trigger steps between systems. Many solutions use more than one, and we explain how.',
    },
    {
      question: 'What licences do we need?',
      answer:
        'It depends on what you build and who uses it. Some Microsoft 365 plans include limited Power Automate rights, and Copilot and Copilot Studio have their own licensing. Prices and terms change, so we do not quote them here. Start with [Microsoft’s Power Platform licensing overview](https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus) and we will check your case.',
    },
    {
      question: 'Which jobs should we automate first?',
      answer:
        'Start with work that is frequent, rule-based and annoying: copying data between systems, chasing approvals, filing documents and sending standard replies. We list these with your team, estimate the time each one takes and choose the ones where a small build saves the most. Complicated, rarely done jobs usually come later.',
    },
    {
      question: 'Can we trust what an AI agent tells us?',
      answer:
        'Treat it as a good first draft, not a final answer. Microsoft says Copilot’s responses are not guaranteed to be factual, and that people should review them. We limit agents to documents you choose, test them on real questions and make it easy to see the source. A person stays in charge of anything important.',
    },
  ],

  'learning-skills': [
    {
      question: 'Is the training in person or online?',
      answer:
        'Either, or a mix. In-person sessions work well for a team that is in one place and wants to practise together. Online sessions suit people in different offices or working from home. We agree the format with you and keep sessions short, so people can fit them around their work.',
    },
    {
      question: 'Do you use our own documents and examples?',
      answer:
        'Yes, wherever we can. People learn faster when the exercise is a task they really do, such as building next month’s report or setting up a Teams channel for their project. We ask for a few examples beforehand and tidy them, so no sensitive information is shown to anyone who should not see it.',
    },
    {
      question: 'How do you cope with very different skill levels?',
      answer:
        'We find out first. A short check shows who is confident and who is not, and we group people to match. Confident users get deeper material and are asked to help colleagues, which also builds your champions. Nobody sits through a session that is too easy or too hard for them.',
    },
    {
      question: 'Do you cover Copilot and Power Platform as well as Microsoft 365?',
      answer:
        'Yes. We train on Microsoft 365 and Teams, Copilot, Power Apps, Power Automate and Power BI. For Copilot we cover how to write a good request, how to check the answer and what not to share. Tools change often, so we teach the habits that stay useful as well as the buttons.',
    },
    {
      question: 'How is this different from your public training courses?',
      answer:
        'Our public courses run on set dates for people from different organisations. Learning and skills work is shaped around your team, your tools and your examples, and starts with a plan we agree with you. The two fit together: you can send an individual to a course and have us train the wider team.',
    },
  ],

  'cloud-infrastructure-support': [
    {
      question: 'Do you support Azure only, or our on-site servers too?',
      answer:
        'Both. Many organisations run a mixture of Azure, Microsoft 365 and servers or devices in their own offices. We look after the whole picture, so nothing falls into the gap between suppliers. If you are planning to move more to the cloud, we can help you decide what to move and when.',
    },
    {
      question: 'How quickly will you respond when something breaks?',
      answer:
        'Response targets depend on the support tier you choose and are agreed per contract, so we do not state them here. The tiers on this page show what each one includes, such as hours of cover, monitoring and reviews. We will talk you through the differences and recommend the one that suits your risk.',
    },
    {
      question: 'Can you take over from our current IT supplier?',
      answer:
        'Yes. We start with a review of what is in place, who has access and what is documented, then agree a handover plan with your current supplier. We do not change anything until we know what it does. You will have a clear list of what we found and what we recommend fixing first.',
    },
    {
      question: 'Will you change things without asking us?',
      answer:
        'No. Routine updates follow a schedule we agree with you, and anything that could affect your staff, such as a restart or a change in settings, is planned around your working day. Larger changes need your approval first. You can always see what has been done and why.',
    },
    {
      question: 'Can you help us understand and control our Azure costs?',
      answer:
        'Yes. We review what you are running and what it costs, explain it in plain terms and flag anything that looks unused or oversized. You decide what to change. We do not shut anything down without your say-so, and we can set up alerts so a rising bill does not come as a surprise.',
    },
  ],

  'data-platform-support': [
    {
      question: 'Which reporting and data tools do you support?',
      answer:
        'We focus on Power BI and the Azure services that feed it, along with the Dynamics 365 and SQL data behind your reports. If you use a mix of tools, we will tell you honestly during the first review which we can support well and where a specialist or a change of approach would suit you better.',
    },
    {
      question: 'Can you look after reports we did not build?',
      answer:
        'Yes. Reports are often built by someone who has since moved on. We start by cataloguing what exists, how it is refreshed and who uses it. Then we fix what is broken and write down how it works, so it no longer relies on one person’s memory.',
    },
    {
      question: 'How will we know if a data refresh fails?',
      answer:
        'Power BI refreshes data on a schedule, and its refresh history records the result of each attempt. We monitor these, set up alerts and fix failures, often before anyone opens a report. See [scheduled refresh on Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh) for how it works.',
    },
    {
      question: 'Do you look after the data itself, or only the reports?',
      answer:
        'Both. A report is only as good as the data under it, so we look at the sources, the pipelines that move data and the checks that catch bad values. We do not change your source systems without agreement, but we will tell you where problems start so they can be fixed at the root.',
    },
    {
      question: 'Can you help us trust our numbers again?',
      answer:
        'Yes. We start with the report people trust least. We trace each figure back to its source, find where the totals diverge and fix the cause rather than the symptom. Then we add checks so it does not drift again. Getting one important report right helps rebuild confidence in the rest.',
    },
  ],

  'microsoft-365-support': [
    {
      question: 'Do you replace our in-house IT person?',
      answer:
        'Not unless you want us to. Some organisations keep someone in-house for day-to-day needs and use us for specialist work, holiday cover and the things nobody has time for. Others have no IT staff, and we act as their IT team. We agree the split with you at the start.',
    },
    {
      question: 'How do our staff ask for help?',
      answer:
        'We agree a simple route with you at set-up, such as email, a form or a message in Teams, and tell your staff how to use it. Each request is logged, so you can see what was asked and what was done. Response targets are agreed per contract and depend on the support tier.',
    },
    {
      question: 'Do you manage our licences?',
      answer:
        'We can. We keep track of who has which licence, assign them as people join and move, and review them regularly so you are not paying for licences nobody uses. Prices come from Microsoft or your reseller, not from us, and they change, so we do not quote them here.',
    },
    {
      question: 'Can you help with security and sign-in?',
      answer:
        'Yes. We set up and check multifactor authentication, sign-in rules in Microsoft Entra ID, email protection and device settings. We also explain what each setting does in plain terms. Security is a habit as much as a setting, so we include simple guidance for your staff on spotting suspicious messages.',
    },
    {
      question: 'Do you support Copilot as well?',
      answer:
        'Yes. We check your permissions and sharing settings first, because Microsoft states that Copilot only surfaces data a person already has permission to see. Then we help you switch it on for the right people. See [Microsoft’s Copilot data and privacy page](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) for detail.',
    },
  ],

  'dynamics-365-support': [
    {
      question: 'Do you support Business Central as well as CRM?',
      answer:
        'Yes. We support Dynamics 365 Sales and Customer Service for CRM and Business Central for finance and operations, along with the Power Platform tools built around them. Many businesses use both, and we look after the links between them so customer and finance records stay in step.',
    },
    {
      question: 'Can you take over a system someone else built?',
      answer:
        'Yes. We start with a review of your set-up: what is standard, what is customised, who has access and what is documented. We tell you plainly what we find and what carries risk. Then we agree how support will run. You do not need to start again, and many systems can be put in order.',
    },
    {
      question: 'How do Microsoft’s updates affect our system?',
      answer:
        'Microsoft updates Dynamics 365 on its own schedule, and the details vary by product. We read the plans, tell you what matters for your set-up and test the changes that could affect your users. Dates change, so we point to Microsoft’s own page: [Dynamics 365 and Power Platform release schedules](https://learn.microsoft.com/en-us/dynamics365/get-started/release-schedule).',
    },
    {
      question: 'Can our own staff make changes to the system?',
      answer:
        'Some, yes. Simple changes such as a view or a report can often be made by a confident user in your team, and we can train them. We recommend that anything touching security, data or integrations goes through us, so one change does not quietly break something elsewhere.',
    },
    {
      question: 'Does support include new development?',
      answer:
        'Small changes, such as new fields and forms, are part of normal support. Larger pieces of work, such as a new process or integration, are scoped and agreed separately, so you know what you are getting before it starts. We keep an improvement list, so you can choose what to take forward and when.',
    },
  ],

  'application-support': [
    {
      question: 'Can you support an app you did not build?',
      answer:
        'Yes. We start by reading the code, seeing how it is hosted and talking to the people who use it. We then write down what we have found, including anything risky. After that, we can fix and improve it with confidence, and it no longer depends on one person.',
    },
    {
      question: 'What if the original code is in a poor state?',
      answer:
        'We tell you honestly. Messy code can still be safe to run and cheap to keep going, so we do not assume it must be replaced. We add tests and documentation around the riskiest parts first, then improve it in steps. If a rebuild really is the best option, we show you why.',
    },
    {
      question: 'Do you support Power Apps and SharePoint applications?',
      answer:
        'Yes. Alongside .NET applications, we look after Power Apps, Power Automate flows and solutions built on SharePoint. These are often built by one enthusiastic person and then left. We document them, fix what is broken and make sure they are not tied to someone’s personal account.',
    },
    {
      question: 'What is the difference between support and a rewrite?',
      answer:
        'Support keeps what you have working and improves it in small steps, which carries little risk. A rewrite replaces it, which takes longer and costs more, but may be right if the technology is out of date. We help you weigh the two, and often a mix of both is best.',
    },
    {
      question: 'What do you need from us to get started?',
      answer:
        'Access to the source code, the hosting and any documentation you have, plus a conversation with the people who use the app every day. If you do not have the code or the logins, we can help you track them down. We agree the first set of fixes once we have seen what is there.',
    },
  ],
}

export const faqKey = (slug: string, index: number) => `faq:${slug}:${index + 1}`

export function buildFaqs(): SeedDoc[] {
  return Object.entries(FAQ_COPY).flatMap(([slug, items]) =>
    items.map<SeedDoc>((item, index) => ({
      key: faqKey(slug, index),
      data: {
        question: item.question,
        answer: markdownToLexical(item.answer),
        scope: [`service:${slug}`],
        order: index + 1,
        provenance: {
          origin: 'new',
          note: 'Written for the launch site in the PRD section 6.2 style.',
        },
      },
    })),
  )
}

/** The seed keys of a service's FAQs, in order. */
export const faqKeys = (slug: string): string[] =>
  (FAQ_COPY[slug] ?? []).map((_, index) => faqKey(slug, index))
