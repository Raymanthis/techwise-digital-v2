import type { SeedDoc } from '../core'
import { markdownToLexical } from './lexical'

/* Four to six questions for each of the twelve services (PRD section 6.2), eleven platforms (6.3) and ten industries (6.4). Answers are one paragraph of 40 to 90 words,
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

export const PLATFORM_FAQ_COPY: Record<string, FaqCopy[]> = {
  'microsoft-365': [
    {
      question: 'Can you take over Microsoft 365 from our current IT provider?',
      answer:
        'Yes. We start with a review of your tenant: who has access, how sign-in is protected, how files are shared and which licences are in use. We tell you plainly what we find. Then we agree how support will run, with a handover that does not interrupt your people.',
    },
    {
      question: 'Is our data safe in Microsoft 365?',
      answer:
        'Microsoft secures the service, but your settings decide who can see and share what. Most problems come from sharing set too widely or accounts without extra sign-in protection. We review those settings, fix the gaps in order of risk and write down what we changed, so you know where you stand.',
    },
    {
      question: 'Do we need to buy extra licences for security features?',
      answer:
        'It depends on the plan you hold, because Microsoft includes different features in different plans and changes them over time. We check what you already own before suggesting anything new, and point you to Microsoft’s own comparison pages for the current detail rather than quoting figures here.',
    },
    {
      question: 'Can you move us from a file server into SharePoint and OneDrive?',
      answer:
        'Yes, and the planning matters more than the copying. We look at what is on the server, agree what to keep, tidy the folder structure and carry access over where it makes sense. Staff then get a short guide to the new places, so the move does not feel like a surprise.',
    },
    {
      question: 'How do you handle new starters and leavers?',
      answer:
        'We use a set routine for each. A new starter gets an account, the right licence, group membership and a managed device. A leaver’s access is closed on the day they go, and their mailbox and files are passed to a manager. Each step is recorded, so it can be checked later.',
    },
  ],

  'microsoft-copilot': [
    {
      question: 'Can Copilot see all of our files?',
      answer:
        'Microsoft says Microsoft 365 Copilot only draws on content a person already has permission to see. That is helpful, but it means any folder shared too widely can now be found much faster. We review permissions and labels first, so that what Copilot can reach matches what you intend.',
    },
    {
      question: 'What do we need in place before we switch Copilot on?',
      answer:
        'You need an eligible Microsoft 365 subscription, work accounts in Microsoft Entra ID and up-to-date apps. Licensing and requirements change, so check [Microsoft’s requirements page](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements) for the current position. We then check permissions, labels and chosen tasks before any rollout.',
    },
    {
      question: 'Can we trust what Copilot writes?',
      answer:
        'Treat it as a good first draft, not a final answer. Microsoft is clear that responses are not guaranteed to be accurate, and people should check them before they share them. We help you decide where a person must review the output, such as anything with figures or anything that goes to a customer.',
    },
    {
      question: 'What is Copilot Studio, and do we need it?',
      answer:
        'Copilot Studio is the Microsoft tool for building your own agents, for example one that answers staff questions from your policy documents. You do not need it to use Copilot in Word, Outlook and Teams. We would only suggest it where a specific, repeated question would save people real time.',
    },
    {
      question: 'Should we start with everyone or a small group?',
      answer:
        'Start small. Pick a handful of people and three to five everyday tasks, and agree how you will judge whether it saved time. A small pilot shows what works and what needs fixing, such as permissions or training, before you spend more. You can then widen it with confidence.',
    },
  ],

  sharepoint: [
    {
      question: 'What is the difference between SharePoint, Teams and OneDrive?',
      answer:
        'OneDrive holds one person’s files. SharePoint holds shared files and sites for a team or the whole business. Teams is the place people talk and meet, and its shared files are stored in SharePoint behind the scenes. Knowing which to use for what avoids the duplicate copies that cause confusion.',
    },
    {
      question: 'Can you build us a company intranet?',
      answer:
        'Yes. We start by finding out what staff look for and how they look for it, then plan the navigation and the news. We build it so your own team can edit the pages without a developer. Each page gets a named owner, which is what stops an intranet going stale.',
    },
    {
      question: 'Our permissions are a mess. Can you sort them out?',
      answer:
        'Usually, yes. We map who can reach what today, find content shared too widely and propose a small number of groups to replace the tangle. Changes are made in stages and recorded, so nothing is removed that people still need. You end up with access you can explain in a sentence.',
    },
    {
      question: 'Can you fix a SharePoint site or form that someone built and left?',
      answer:
        'Yes. We read how it works, write down what we find and fix what is broken. These solutions are often tied to one person’s account, so we also check who owns them. After that, small changes can be made safely and the site no longer depends on one person.',
    },
  ],

  'dynamics-365': [
    {
      question: 'Do we need Dynamics 365, or would a simpler CRM do?',
      answer:
        'Sometimes a simpler tool is the right answer, and we will say so. Dynamics 365 earns its place when you need several teams to share customer data, connect to other Microsoft tools or build processes around your own way of working. We start with the problem, not the product.',
    },
    {
      question: 'Which Dynamics 365 apps would we use?',
      answer:
        'That depends on what you need. Dynamics 365 Sales supports leads and deals, and Customer Service supports cases and support teams. Microsoft changes how it packages and names these, so we check the current options with you rather than assuming. We recommend only the apps that solve your actual problems.',
    },
    {
      question: 'Can you bring in data from our spreadsheets and old system?',
      answer:
        'Yes. We look at what you hold, agree what is worth keeping and clean it before it goes in. Afterwards we check the new records against the originals, so you can trust what you see on day one. Duplicates and gaps are far easier to fix before the move than after it.',
    },
    {
      question: 'How long will it take, and what will it cost?',
      answer:
        'It depends on how many processes it must support and how clean your data is. We do not quote before we understand that. A short workshop gives you a clear scope, an order of work and a sensible first release, so you can compare options and decide what to start with.',
    },
  ],

  'business-central': [
    {
      question: 'Is Business Central right for a company our size?',
      answer:
        'Microsoft designed it for small and medium-sized businesses that want finance, sales, purchasing and stock in one place. Whether it suits you depends on your processes, not your headcount. We check your needs against standard features first, and tell you plainly if it is not the right fit.',
    },
    {
      question: 'Can you move our data from Sage or another accounts package?',
      answer:
        'Yes, though we plan the data before anything moves. We agree what to bring across, such as customers, suppliers, items and opening balances, clean it and load it. We then check the totals against the old system with your finance team, so the first month end starts from numbers you trust.',
    },
    {
      question: 'Should we customise it or use it as it comes?',
      answer:
        'Use standard features wherever you can. Extensions add cost and need looking after, so they should earn their place. Where your process is genuinely different, an extension may be right. We agree this with you early and write down every change, so a later update does not catch you out.',
    },
    {
      question: 'How do Microsoft’s updates affect Business Central?',
      answer:
        'Microsoft updates the online service on a set cycle, and details change. We review each update, tell you what matters for your set-up and test extensions before they reach your users. Dates and rules change, so we point to Microsoft’s own page: [Business Central update cycles](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/update-rollout-timeline).',
    },
  ],

  'power-platform': [
    {
      question: 'What is in Power Platform?',
      answer:
        'Power Apps builds apps, Power Automate builds automated flows, Power BI builds reports and Copilot Studio builds agents. They share a data store called Dataverse and can connect to many other systems. You rarely need all four at once. We start with the one that solves your biggest problem.',
    },
    {
      question: 'Who needs a licence?',
      answer:
        'It depends on the products and features each person uses, and Microsoft changes the details. Some use is covered by Microsoft 365 licences and some needs separate plans. We work out what your design needs before you commit, and link to Microsoft’s own pages for current terms. Please ask us before you buy.',
    },
    {
      question: 'Could our own staff build with it?',
      answer:
        'Yes, and many organisations do. The risk is a growing set of apps with no owner and no rules. We help you set up environments, data policies and a simple way to approve and document what gets built, so your staff can create things without putting your data at risk.',
    },
    {
      question: 'How do you stop a flow failing without anyone noticing?',
      answer:
        'We build alerts into every flow, so a person is told when one fails. We also record what each flow does and who owns it. Run history shows what happened, so faults can be traced. A quiet failure is the usual way a useful automation becomes a source of missed work.',
    },
  ],

  'power-apps': [
    {
      question: 'Is Power Apps right for us, or should we keep the spreadsheet?',
      answer:
        'Sometimes the spreadsheet is the right tool. An app earns its place when several people edit the same data, when you need rules and permissions, or when the work happens away from a desk. We will tell you honestly which side your case falls on before anything is built.',
    },
    {
      question: 'What is the difference between a canvas app and a model-driven app?',
      answer:
        'A canvas app is designed screen by screen, which suits tailored forms and mobile use. A model-driven app is built around your data tables and gives you standard views and forms quickly, which suits record-heavy work. Both can sit in the same solution. We choose based on how people will use it.',
    },
    {
      question: 'Will it work on phones and without a signal?',
      answer:
        'Power Apps runs on phones and tablets through the Power Apps mobile app, and apps can be built to work offline for some tasks. Offline needs design from the start, because the data has to sync on reconnection. We test on real devices in the places your team will use them.',
    },
    {
      question: 'What happens when the person who built our app leaves?',
      answer:
        'It becomes a risk if the app is tied to one personal account. We move apps into shared solutions with named owners, and document how each one works and where its data lives. After that, we or your team can keep it running without relying on anyone’s memory.',
    },
  ],

  'power-bi': [
    {
      question: 'Why do two of our reports give different answers?',
      answer:
        'Usually each report calculates the figure in its own way, from its own copy of the data. We trace both back to the source, agree which definition is right and move the calculation into one shared model. Every report then uses the same measure, so the argument about whose number is correct stops.',
    },
    {
      question: 'Can you connect Power BI to our systems?',
      answer:
        'Yes, for most common systems, including Dynamics 365, SQL databases, SharePoint, Excel and many cloud services. Where there is no ready-made connector, we can build a data feed. We check how fresh the data needs to be and how often it can safely refresh, then set it up and monitor it.',
    },
    {
      question: 'Can we limit who sees which figures?',
      answer:
        'Yes. Power BI has row-level security, so a regional manager sees their own region while a director sees everything. We also review who can view and share each report. The rules sit in the data model, so they apply everywhere the report is used, not just on one page.',
    },
    {
      question: 'What if a report is slow or has stopped refreshing?',
      answer:
        'We start with the cause. A slow report is usually down to the model or the queries, and a failed refresh is usually down to a changed source or an expired sign-in. We fix the cause, add monitoring so a failure is flagged early and note what we changed, so the problem does not return.',
    },
  ],

  azure: [
    {
      question: 'Do we need Azure, or is our current hosting fine?',
      answer:
        'If your current hosting is reliable, secure and affordable, there may be no reason to move. Azure helps when you want services that scale, tight links to Microsoft 365, or tools such as AI and data services. We look at what you run today and tell you honestly whether a move is worth it.',
    },
    {
      question: 'How do you keep Azure costs under control?',
      answer:
        'We start by showing what is running and what each part costs, then flag anything unused for you to decide on. We set budgets and alerts so a surprise shows up early. Prices change often, so we point to [Microsoft’s Azure pricing pages](https://azure.microsoft.com/en-gb/pricing/) rather than quote figures here.',
    },
    {
      question: 'Can you run AI services on our own data in Azure?',
      answer:
        'Yes. Azure offers AI services that you can use inside your own subscription. Before we build anything, we check what the data can reach and who can see the results. We would also agree where a person must review the output. Many uses work well with small, well-chosen sets of documents.',
    },
    {
      question: 'Can you take over an Azure environment someone else built?',
      answer:
        'Yes. We start with a health check: what is running, who has access, what is backed up and what it costs. You get a plain list of what needs attention. From there we can fix the most urgent items and agree how it will be monitored and supported day to day.',
    },
    {
      question: 'Is your Azure App Service training suitable for beginners?',
      answer:
        'Our Azure App Service workshop is a two-hour live session aimed at people who build or look after web apps. It covers what serverless means, deploying an app, and reading logs and costs. You can see the outline and dates on the training pages before you book a place.',
    },
  ],

  'azure-devops': [
    {
      question: 'We already use GitHub. Do we need Azure DevOps too?',
      answer:
        'Not necessarily. Both can hold code and run pipelines, and many teams use one or the other. Azure DevOps suits teams that want boards, test plans and pipelines in one place alongside Microsoft tools. We look at what you use now and recommend the simplest option that fits.',
    },
    {
      question: 'Do you set up pipelines for existing applications?',
      answer:
        'Yes. We start by writing down how a release works today, then turn those steps into a pipeline that builds, tests and deploys the same way each time. Existing applications often need a few tests added first, so a failing change is caught before it reaches users.',
    },
    {
      question: 'Can you run our backlog for us?',
      answer:
        'Yes, as part of our product management work. We write requests as clear work items, size them and keep them in order, so your developers know what to build next. You get a short progress note each cycle, covering what shipped, what moved and what needs a decision from you.',
    },
    {
      question: 'Is Azure DevOps only for software teams?',
      answer:
        'Mostly, yes. Its boards, repositories and pipelines are built for planning and shipping software. Other teams can use boards to track work, but a simple task tool may suit them better. We would not recommend it for a team with no software to build or release.',
    },
  ],

  dotnet: [
    {
      question: 'Why choose .NET for our application?',
      answer:
        'It is a mature, well-supported platform for business software, with strong tools and a large pool of developers. It runs on Azure, on Windows and on Linux, and works well with Microsoft services such as Entra ID. We choose it where long-term maintenance matters more than novelty.',
    },
    {
      question: 'Can you work on an older .NET Framework application?',
      answer:
        'Yes. We read the code, see how it is hosted and add tests around the riskiest parts first. Then we fix and improve it in small steps. If an upgrade to current .NET is worth doing, we show you the options, from a gradual move to a rebuild, and what each involves.',
    },
    {
      question: 'How long is a version of .NET supported?',
      answer:
        'Microsoft sets a support period for each version, and it varies between long-term and standard releases. Because dates change, we point to [Microsoft’s .NET support policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core). We use it to plan upgrades, so your application stays on a version that still receives security updates.',
    },
    {
      question: 'Who owns the code you write for us?',
      answer:
        'Ownership is set in the contract, and we agree it before work starts. Whatever the terms, you should always have the source code, the build steps and the documentation, so you are never dependent on us. We write the technical documentation as part of the work, for whoever picks it up next.',
    },
  ],
}

export const INDUSTRY_FAQ_COPY: Record<string, FaqCopy[]> = {
  'finance-banking': [
    {
      question: 'Do you understand the rules we work under?',
      answer:
        'We know the main ones, such as FCA expectations and UK GDPR, and we build and support systems with them in mind. We are not your compliance adviser. Your compliance team decides what evidence you need, and we make sure the systems can produce it and keep it safe.',
    },
    {
      question: 'Where is our data held in Microsoft 365 and Azure?',
      answer:
        'Microsoft lets you choose where much of your data is stored, and publishes where each service keeps it. The detail depends on your plan and settings. We check your set-up against what your compliance team needs, and link to Microsoft’s own pages for current detail rather than relying on a summary.',
    },
    {
      question: 'Can you help us show an auditor who did what?',
      answer:
        'Often, yes. Microsoft 365 and Azure keep activity logs, and workflows such as Power Automate approvals record who decided what and when. We set these up, agree how long records are kept and show you how to find them. That turns a search through inboxes into a report.',
    },
    {
      question: 'Can you keep client data off personal devices?',
      answer:
        'Yes. We can set up device management with Microsoft Intune, require extra sign-in protection and control which apps can open work files. Staff keep working on the devices they need, and company data stays inside managed apps. We agree the rules with you first, so they match your policy.',
    },
  ],

  insurance: [
    {
      question: 'Can you connect our quote, policy and claims systems?',
      answer:
        'Usually, yes. If the systems offer an interface, we can pass data between them automatically. If not, we look at other routes, such as file feeds. We start by mapping where each detail is typed today, so we remove the retyping that causes the most delays and mistakes.',
    },
    {
      question: 'Can brokers see the progress of a claim without calling us?',
      answer:
        'Yes. A simple portal can show the stage of each claim and the next step, with sign-in limited to the broker’s own cases. Your staff update one record, and the portal reads from it. We agree what to show with you first, so it stays useful and safe.',
    },
    {
      question: 'How do you protect sensitive customer information?',
      answer:
        'We limit who can see each file, label sensitive documents, set sign-in protections and review sharing regularly. We also help you decide how long different records are kept. Your data protection lead owns the policy. We set up the tools so staff follow it as part of normal work.',
    },
    {
      question: 'Can you work with the systems we already have?',
      answer:
        'Yes. Most insurers and brokers run a mix of specialist systems and Microsoft tools, and we rarely replace the specialist ones. We connect them, put reporting on top and tidy up the Microsoft side. If a system is the real problem, we say so and set out the options.',
    },
  ],

  'legal-professional': [
    {
      question: 'Can you keep each matter’s documents separate?',
      answer:
        'Yes. We can give each matter its own site or team, with membership limited to the people on the case. When someone leaves the matter, their access goes with them. For sensitive cases, we can add further restrictions. We agree the pattern with your compliance officer before we build it.',
    },
    {
      question: 'Can we send documents to clients more safely than by email?',
      answer:
        'Yes. Rather than attach files, you can share a link to a SharePoint library with limited access, an expiry date and a record of who opened what. Access can be switched off when the matter closes. Clients get a simple way in, and you keep control of the document.',
    },
    {
      question: 'Do you work with practice management software?',
      answer:
        'We work alongside it. Most firms keep their case management system and use Microsoft 365 for documents, email and teamwork. We make sure the two fit together, so staff are not saving the same file twice. If your system offers an interface, we can connect it to flows and reports.',
    },
    {
      question: 'How do you handle confidentiality among our own staff?',
      answer:
        'We set access by matter and by role, review it regularly and record changes. For particular cases, we can add extra restrictions so only named people can see the files. Your compliance officer decides who must be kept apart. We set up the system so those decisions are applied and can be shown.',
    },
  ],

  'leisure-hospitality': [
    {
      question: 'Can you build a rota app that our staff can use on their phones?',
      answer:
        'Yes. A Power Apps rota can show each person’s shifts, take swap requests and let a manager confirm cover. It works on phones and tablets, and staff sign in with an account the business controls. We build it around how your venues schedule people, and test it with your team.',
    },
    {
      question: 'Can you link our booking channels into one diary?',
      answer:
        'Often, yes. If each booking source offers a way to pass data on, a flow can copy confirmed bookings into one shared calendar and alert you to clashes. Where a source has no such option, we look for alternatives. We start by checking what each channel allows.',
    },
    {
      question: 'We have no IT team. Can you look after everything?',
      answer:
        'Yes. Many of our smaller clients have no one in house. We set up accounts and devices, keep Microsoft 365 tidy and secure, and give your staff a number to ring when something stops working. We agree what is covered at the start, so you know what to expect.',
    },
    {
      question: 'Can you help with card payment security?',
      answer:
        'We can help with the parts that sit in your systems, such as keeping card details out of email and spreadsheets and keeping devices up to date. What you must do to meet PCI DSS depends on how you take payments, and your card provider can tell you what applies.',
    },
  ],

  retail: [
    {
      question: 'Can you connect our website to our stock and accounts?',
      answer:
        'Usually, yes. If the website platform and the accounting system offer interfaces, we can pass orders and stock levels between them automatically and flag exceptions for a person to fix. We start by mapping where figures are retyped today, then connect the steps that waste most time.',
    },
    {
      question: 'We are a small shop with a website. Is Business Central too much?',
      answer:
        'It can be. If your accounts and stock are simple, a lighter tool may do the job. Business Central earns its place when you hold stock in several places, sell through several channels, or need your figures to agree. We compare it with your needs and tell you honestly.',
    },
    {
      question: 'Can you give store managers a simple sales report?',
      answer:
        'Yes. We can bring sales, stock and returns into one Power BI report that refreshes each morning, with a view for each store. Managers open one page to see what sold and what needs reordering. We design it with them, so it answers the questions they actually ask.',
    },
    {
      question: 'How do you prepare us for seasonal peaks?',
      answer:
        'We plan ahead. That means checking that your website hosting can cope with extra visitors, setting up temporary staff accounts from a ready checklist and closing them after the season. We also agree who to call if something goes wrong, so a fault on a busy day is dealt with quickly.',
    },
  ],

  manufacturing: [
    {
      question: 'Can you connect shop-floor data to our office systems?',
      answer:
        'Often, yes. Operators can log job stages on a tablet app, and that data can feed Business Central or a Power BI report. Connecting directly to machines depends on what they offer, and older equipment may need a different approach. We start by looking at what you have.',
    },
    {
      question: 'Can you work with our older machines and software?',
      answer:
        'Yes, carefully. We do not touch equipment that works, and we keep older systems apart from the wider network where we can. We record what is running and who looks after it. Where an upgrade makes sense, we set out the options and the risks, and you choose.',
    },
    {
      question: 'Can you help us prepare for Cyber Essentials?',
      answer:
        'Yes. We review your firewalls, device settings, user access and update routines against the scheme’s requirements and fix the gaps. The certificate itself is awarded by a certification body, not by us. We can work with the body you choose, and keep your records ready for the assessment.',
    },
    {
      question: 'We quote from spreadsheets. Can that be improved?',
      answer:
        'Yes. We can move the costs, rates and past quotes into a shared app or into Business Central, with the calculation in one place. Estimators still decide the price, but everyone works from the same data. That means a quote does not wait because one person is away.',
    },
  ],

  'energy-utilities': [
    {
      question: 'Can your field apps work without a signal?',
      answer:
        'Yes, for the tasks where it matters. A Power Apps app can store a job’s readings, photos and signature on the device, then send them when the phone reconnects. Offline working needs careful design, so we agree which tasks must work offline and test them in the places your engineers go.',
    },
    {
      question: 'How do you work with systems that cannot go down?',
      answer:
        'Carefully. We agree maintenance windows with you, test changes first and have a plan to reverse each one. We keep an up-to-date record of what runs where and who looks after it. For anything critical, we take guidance from your operations team before we change a thing.',
    },
    {
      question: 'Can you help us prepare reports for the regulator?',
      answer:
        'We can help bring the data together. We join figures from billing, metering and asset systems into one model and add checks for missing and odd values, so problems show up before a return is sent. Your regulatory team decides what the return must contain and signs it off.',
    },
    {
      question: 'How do you manage contractor access?',
      answer:
        'We give contractors accounts that expire by default and limit them to the systems they need. We review the list regularly, so access ends when the work does. Everything is recorded, so you can show who had access to what and when, if a customer or a regulator asks.',
    },
  ],

  'public-sector-government': [
    {
      question: 'Do you build accessible services?',
      answer:
        'Yes. We design for keyboard use, screen readers, clear colour contrast and readable text, and we test against WCAG 2.2 AA. We can also help you draft an accessibility statement. Accessibility is cheaper to build in at the start than to add later, so we begin with it.',
    },
    {
      question: 'Can you work within our procurement rules?',
      answer:
        'We can work within a framework or a tender, and we are glad to answer questions in writing. We do not claim a place on any framework unless we hold one, and we will tell you plainly what we can and cannot offer. Your procurement team decides how work is bought.',
    },
    {
      question: 'Can you help us find records for a freedom of information request?',
      answer:
        'We can set up your documents so they are easier to find. That means keeping them in shared libraries, with consistent labels, named owners and clear retention settings. Search then does most of the work. Your information governance team decides what must be kept, and what can be released.',
    },
    {
      question: 'Can you reduce what we spend on licences?',
      answer:
        'Often, yes. We review who holds each Microsoft licence, find those nobody uses and check whether people are on a higher plan than they need. You get a clear list of what you pay for and why. Licensing rules change, so we point to Microsoft’s own pages for the current terms.',
    },
  ],

  healthcare: [
    {
      question: 'Can you work with the clinical systems we already use?',
      answer:
        'We work around them. Clinical systems are usually specialist and stay as they are. We connect to them where they offer an interface, and we improve the Microsoft tools around them, such as email, documents and forms. We do not change anything that affects clinical safety without your clinical lead.',
    },
    {
      question: 'How do you protect patient information?',
      answer:
        'We limit who can see each file, require extra sign-in protection, manage devices and review sharing regularly. We also help set retention rules. Your information governance lead decides the policy. We make sure the systems enforce it, so staff follow it as part of normal work.',
    },
    {
      question: 'Can you help with the Data Security and Protection Toolkit?',
      answer:
        'We can help with the technical parts, such as access control, updates, backups and a record of your systems. Your organisation completes and submits the toolkit, and your information governance lead owns the answers. We provide the evidence about the systems we look after.',
    },
    {
      question: 'Can you save our admin team time?',
      answer:
        'Often, yes. Repeated tasks such as appointment letters, referral tracking and rota changes can be handled with forms and flows, with a person checking the result. We start with the job that takes the most hours, build it with the people who do it and measure the change.',
    },
  ],

  education: [
    {
      question: 'Can you automate accounts for the start of the school year?',
      answer:
        'Yes. We can create accounts from your records system, place pupils and staff in the right groups and close leavers on a set date. The first set-up takes careful planning, and after that each September is a routine job rather than a scramble for your IT team.',
    },
    {
      question: 'Can you help us meet the filtering and monitoring expectations?',
      answer:
        'We can help with the technical side, such as managing devices, keeping records of what is in place and checking settings regularly. The Department for Education’s guidance sets the expectations, and your safeguarding lead owns the policy. We make sure the systems support the decisions you have made.',
    },
    {
      question: 'Do you train teachers as well as support IT?',
      answer:
        'Yes. We run short, practical sessions on tools such as Teams and OneNote, using your own timetables and materials, and we train a few champions in each team to help colleagues. Sessions fit around the school day, because teachers rarely have long to spare.',
    },
    {
      question: 'We have a small IT team. How can you help?',
      answer:
        'We take on the routine work, such as updates, licence reviews and help desk requests, so your team can focus on teaching support and bigger projects. We agree what is covered at the start and keep records, so your team always knows what has been done and by whom.',
    },
  ],
}

export const faqKey = (slug: string, index: number) => `faq:${slug}:${index + 1}`

type FaqScope = 'service' | 'platform' | 'industry' | 'training'

/** Services keep the plain `faq:<slug>:<n>` key they were seeded with; platforms and industries are prefixed. */
export const scopedFaqKey = (scope: FaqScope, slug: string, index: number) =>
  scope === 'service' ? faqKey(slug, index) : `faq:${scope}:${slug}:${index + 1}`

function faqDocs(scope: FaqScope, copy: Record<string, FaqCopy[]>): SeedDoc[] {
  return Object.entries(copy).flatMap(([slug, items]) =>
    items.map<SeedDoc>((item, index) => ({
      key: scopedFaqKey(scope, slug, index),
      data: {
        question: item.question,
        answer: markdownToLexical(item.answer),
        scope: [`${scope}:${slug}`],
        order: index + 1,
        provenance: {
          origin: 'new',
          note: `Written for the launch site in the PRD section ${scope === 'service' ? '6.2' : scope === 'platform' ? '6.3' : scope === 'training' ? '6.5' : '6.4'} style.`,
        },
      },
    })),
  )
}

export function buildFaqs(): SeedDoc[] {
  return [
    ...faqDocs('service', FAQ_COPY),
    ...faqDocs('platform', PLATFORM_FAQ_COPY),
    ...faqDocs('industry', INDUSTRY_FAQ_COPY),
    ...faqDocs('training', TRAINING_FAQ_COPY),
  ]
}

/*
 * Training questions (PRD section 6.5: booking, refunds, joining links, equipment, certificates, invoices for companies).
 * They state no refund figures or deadlines: those are the client's to set, in the training terms, so the answers point there.
 */
export const TRAINING_FAQ_COPY: Record<string, FaqCopy[]> = {
  booking: [
    {
      question: 'How do I book a place?',
      answer:
        'Pick a date on the course page and choose Enrol now. Enter the name and email of everyone who is coming, then confirm. We hold the places straight away and email you the payment details and joining instructions. You can book for yourself or for several people from your team in one go.',
    },
    {
      question: 'What if I need to cancel or change my date?',
      answer:
        'Tell us as soon as you can and we will move you to another date where there is space, or send someone else in your place. Refunds depend on how much notice you give, as set out in our [training terms](/training-terms). If we ever have to cancel a session, you choose between a new date and a full refund.',
    },
    {
      question: 'How do I join a live online session?',
      answer:
        'We email your joining link and anything to prepare a few days before the session, and again on the morning it starts. Sessions run on Microsoft Teams, so you can join from the desktop app or a browser. If the link has not arrived the day before, email us and we will resend it.',
    },
    {
      question: 'What do I need on the day?',
      answer:
        'A laptop or desktop computer, a reliable internet connection, a headset or speakers with a microphone, and ideally a second screen so you can follow along and practise at the same time. If a course needs a Microsoft account or a trial licence, we tell you in advance and explain how to set it up.',
    },
    {
      question: 'Will I get a certificate?',
      answer:
        'Yes. Everyone who completes a course receives a TechWise certificate of completion by email. It shows what you covered and when. Our courses prepare you for Microsoft exams where they are relevant, but the exams themselves are booked separately with Microsoft.',
    },
    {
      question: 'Can my company pay by invoice?',
      answer:
        'Yes. Add your company name and tick the invoice option when you book, and give us a purchase order number if your finance team needs one. We send a VAT invoice to the address you give us. If you are booking a whole team, a private session may work out better: see [team training](/training/teams).',
    },
  ],
}

/** The seed keys of the training questions, in order. */
export const trainingFaqKeys = (): string[] => (TRAINING_FAQ_COPY.booking ?? []).map((_, index) => scopedFaqKey('training', 'booking', index))

/** The seed keys of a service's FAQs, in order. */
export const faqKeys = (slug: string): string[] => (FAQ_COPY[slug] ?? []).map((_, index) => faqKey(slug, index))
export const platformFaqKeys = (slug: string): string[] =>
  (PLATFORM_FAQ_COPY[slug] ?? []).map((_, index) => scopedFaqKey('platform', slug, index))
export const industryFaqKeys = (slug: string): string[] =>
  (INDUSTRY_FAQ_COPY[slug] ?? []).map((_, index) => scopedFaqKey('industry', slug, index))
