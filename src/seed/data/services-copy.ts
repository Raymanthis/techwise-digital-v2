/* The long copy for the twelve service pages (PRD section 6.2): signs, deliverables, delivery steps, engagement
   options, technologies and SEO. Written in the brand voice (PRD section 2): plain, confident, practical, UK English.
   No claim the client has not confirmed: no prices, response times, guarantees, figures or partner tiers. The
   durations are ranges the client confirms later, so they stay hidden on the site until then. */

export type ServiceCopy = {
  /** Three or four statements in the visitor's own voice. Up to 90 characters each. */
  isThisYou: string[]
  /** Four to eight things the client gets. Title up to 40 characters, line up to 140. */
  deliverables: { title: string; line: string }[]
  /** Exactly three, adapted from the three company steps. Body up to 220 characters; duration is a range. */
  deliverySteps: { title: string; body: string; duration: string }[]
  /** Consulting and delivery services only: exactly three. Body up to 160 characters, button up to 24. */
  engagementOptions?: { title: string; body: string; cta: string }[]
  /** Only where a real, specific technology genuinely applies. */
  technologies?: string[]
  seo: { title: string; description: string }
}

const WORKSHOP = 'Discovery workshop'
const PROJECT = 'Fixed-scope project'
const RETAINER = 'Ongoing retainer'

export const SERVICE_COPY: Record<string, ServiceCopy> = {
  'user-centred-design': {
    isThisYou: [
      'Our team stopped using the new system and went back to email.',
      'We build the screens first and ask users afterwards.',
      'Nobody has watched a real customer try to use our app.',
      'Training takes weeks because the screens make no sense.',
    ],
    deliverables: [
      {
        title: 'User research summary',
        line: 'What we learned from watching and talking to your staff and customers, in plain English.',
      },
      {
        title: 'Journey maps',
        line: 'How a task really flows today, step by step, and where people get stuck.',
      },
      {
        title: 'Clickable prototype',
        line: 'Screens you can try and comment on before anyone writes code.',
      },
      {
        title: 'Usability test report',
        line: 'What happened when real users tried the prototype, with fixes ranked by importance.',
      },
      {
        title: 'Design specification',
        line: 'Final screens and notes, ready for your developers or ours to build from.',
      },
      {
        title: 'Accessibility review',
        line: 'A check of the design against WCAG 2.2 AA, so more people can use what you build.',
      },
    ],
    deliverySteps: [
      {
        title: 'Watch and listen',
        body: 'We talk to the people who use your system and watch them work. We note what slows them down and agree what a good result looks like.',
        duration: '1–3 weeks',
      },
      {
        title: 'Design and test',
        body: 'We sketch, build a clickable prototype and test it with real users. Each round fixes what people struggled with, and you see every version.',
        duration: '2–6 weeks',
      },
      {
        title: 'Hand over the design',
        body: 'We give your build team the final screens and notes, and stay on hand to answer questions while the work is built.',
        duration: '1–2 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A short, focused session with your users to find where the screens get in the way.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A set number of screens or journeys, researched, designed and tested for an agreed scope.',
        cta: 'Discuss a design project',
      },
      {
        title: RETAINER,
        body: 'A regular block of design time each month to keep improving your screens as needs change.',
        cta: 'Ask about a retainer',
      },
    ],
    seo: {
      title: 'User-Centred Design | TechWise Digital',
      description:
        'Research and design that start from how your people really work. We test screens with real users, so your staff and customers can use them without training.',
    },
  },

  'product-management': {
    isThisYou: [
      'We have a long wish list and no clear order to tackle it.',
      'Every department thinks its request is the most urgent.',
      'Projects start with energy and drift without an owner.',
      'We cannot say what our software spend has achieved.',
    ],
    deliverables: [
      {
        title: 'Product vision and goals',
        line: 'A one-page statement of what the product is for, who uses it and how you will judge success.',
      },
      {
        title: 'Prioritised roadmap',
        line: 'Your ideas in a sensible order, with the reasons written down so everyone can see why.',
      },
      {
        title: 'Backlog in Azure DevOps',
        line: 'Requests written as clear work items, sized and ready for a development team to pick up.',
      },
      {
        title: 'Stakeholder alignment sessions',
        line: 'Short workshops that get decision-makers to agree what comes first and what waits.',
      },
      {
        title: 'Release plan',
        line: 'What goes live and in what order, and what your people need to know before each release.',
      },
      {
        title: 'Success measures',
        line: 'A few simple numbers, agreed up front, that show whether a change has helped.',
      },
      {
        title: 'Plain-English progress notes',
        line: 'Regular updates on what shipped, what moved and what needs a decision from you.',
      },
    ],
    deliverySteps: [
      {
        title: 'Agree the goals',
        body: 'We meet the people who use and pay for the software, gather every request and agree what success looks like for the year ahead.',
        duration: '1–3 weeks',
      },
      {
        title: 'Build the roadmap',
        body: 'We rank the work by value and effort, set up the backlog and run the first planning sessions with your team.',
        duration: '2–4 weeks',
      },
      {
        title: 'Hand over or stay on',
        body: 'Your team takes over the roadmap with clear guidance, or we carry on as product owner while you build the skills in-house.',
        duration: '1–2 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A focused session to gather your requests, agree the goals and sketch a first roadmap.',
        cta: 'Book a roadmap workshop',
      },
      {
        title: PROJECT,
        body: 'A defined piece of product work, such as a roadmap and backlog for one system, delivered for an agreed scope.',
        cta: 'Discuss a roadmap',
      },
      {
        title: RETAINER,
        body: 'A product manager for a set number of days each month, to keep the roadmap current and the team on track.',
        cta: 'Ask about a retainer',
      },
    ],
    technologies: ['Azure DevOps'],
    seo: {
      title: 'Product Management | TechWise Digital',
      description:
        'A clear roadmap, a sensible order of work and one person who owns both. We help you decide what to build next and keep every change tied to a clear goal.',
    },
  },

  'software-development-integrations': {
    isThisYou: [
      'Our finance and sales systems do not talk to each other.',
      'Someone exports a spreadsheet every week just to move data.',
      'Off-the-shelf software does most of what we need, but not all.',
      'Our supplier sends us files and we retype them.',
    ],
    deliverables: [
      {
        title: 'Custom application',
        line: 'Software built to your agreed requirements, tested and released in stages you can try.',
      },
      {
        title: 'System integrations',
        line: 'Connections that pass data between your systems automatically, so nobody retypes it.',
      },
      {
        title: 'APIs and data feeds',
        line: 'Clear, documented interfaces so your systems and partners can exchange data safely.',
      },
      {
        title: 'Automated tests',
        line: 'Checks that run on every change, so a new release does not break what already works.',
      },
      {
        title: 'Release pipeline',
        line: 'A repeatable way to build, test and release changes through Azure DevOps.',
      },
      {
        title: 'Data migration',
        line: 'Your existing records moved into the new system, then checked against the originals.',
      },
      {
        title: 'Technical documentation',
        line: 'How it works, how to run it and how to change it, written for the next developer.',
      },
    ],
    deliverySteps: [
      {
        title: 'Agree what to build',
        body: 'We map how your systems and people work today, list what the software must do and agree the order to build it in.',
        duration: '2–4 weeks',
      },
      {
        title: 'Build in stages',
        body: 'We build and release in short stages. You try each one, we adjust, and the integrations are tested against real data.',
        duration: '6–16 weeks',
      },
      {
        title: 'Release and hand over',
        body: 'We release carefully, move your data across and hand over documentation and training. Support afterwards is your choice.',
        duration: '2–4 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A working session to map your systems, find the gaps and agree what is worth building.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A defined piece of software or integration, built for an agreed scope and handed over with documentation.',
        cta: 'Discuss a build',
      },
      {
        title: RETAINER,
        body: 'A development team on call for a set number of days each month, for changes and new integrations.',
        cta: 'Ask about a retainer',
      },
    ],
    seo: {
      title: 'Software Development & Integrations | TechWise Digital',
      description:
        'Custom software and integrations on .NET and Azure that fit how you work. We connect your systems so data moves on its own and nobody types it in twice.',
    },
  },

  'web-development-support': {
    isThisYou: [
      'Our website takes ages to load on a phone.',
      'Only one person knows how to change anything on it.',
      'We have never checked it works with a screen reader.',
      'Customers cannot find what they need from our menu.',
    ],
    deliverables: [
      {
        title: 'Website design and build',
        line: 'A fast, clear site built around what your visitors want to do, on any screen size.',
      },
      {
        title: 'Editing screen for your team',
        line: 'A content system your own people can use to change pages without calling a developer.',
      },
      {
        title: 'Accessibility checks',
        line: 'The site tested against WCAG 2.2 AA, including keyboard use and screen readers.',
      },
      {
        title: 'Speed tuning',
        line: 'Images, code and hosting set up so pages load quickly, including on a mobile connection.',
      },
      {
        title: 'Search-friendly structure',
        line: 'Page titles, descriptions and headings that help search engines understand each page.',
      },
      {
        title: 'Azure hosting set-up',
        line: 'Secure hosting, backups and a safe way to publish changes.',
      },
      {
        title: 'Editor training',
        line: 'A hands-on session and a short guide, so your team can look after the site with confidence.',
      },
      {
        title: 'Updates and fixes after launch',
        line: 'Security updates, bug fixes and small changes once the site is live, if you want us to carry on.',
      },
    ],
    deliverySteps: [
      {
        title: 'Plan the site',
        body: 'We look at what visitors need, review your current site and agree the pages, the content and how it will be managed.',
        duration: '2–4 weeks',
      },
      {
        title: 'Design and build',
        body: 'We design the key pages, build the site and load your content. You review it on real devices before it goes anywhere near the public.',
        duration: '4–10 weeks',
      },
      {
        title: 'Launch and look after it',
        body: 'We launch, train your editors and hand over the documentation. If you want, we stay on to update and support the site.',
        duration: '1–3 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A session to review your site, agree what it needs to do and list what to fix first.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A new site or a major rebuild, delivered for an agreed scope with training for your editors.',
        cta: 'Discuss a website',
      },
      {
        title: RETAINER,
        body: 'A set amount of developer time each month for updates, fixes and improvements to your live site.',
        cta: 'Ask about site support',
      },
    ],
    seo: {
      title: 'Web Development & Support | TechWise Digital',
      description:
        'Fast, accessible websites that your own team can keep up to date. We build on Azure and .NET, test for accessibility and stay on hand once the site is live.',
    },
  },

  'mobile-web-apps': {
    isThisYou: [
      'Our engineers fill in paper forms, then photograph them.',
      'Customers ring us for things they could do themselves.',
      'We need an app but not a big, expensive build team.',
      'Staff on site lose their work when the signal drops.',
    ],
    deliverables: [
      {
        title: 'Mobile app for your team',
        line: 'An app that puts the job, the form or the checklist in your people’s hands, on site or on the move.',
      },
      {
        title: 'Customer web app',
        line: 'A self-service site where customers can book, order or check progress without phoning you.',
      },
      {
        title: 'Offline working',
        line: 'Where it is needed, the app keeps working with no signal and updates your systems when it reconnects.',
      },
      {
        title: 'Sign-in and permissions',
        line: 'The right people see the right things, using the accounts they already have.',
      },
      {
        title: 'Connection to your systems',
        line: 'The app reads from and writes to the systems you already run, so nothing is typed twice.',
      },
      {
        title: 'Release to your devices',
        line: 'The app delivered to your team’s phones and tablets, through the app stores or your own managed set-up.',
      },
      {
        title: 'Admin and user guides',
        line: 'Short, clear guides for the people who use the app and the people who look after it.',
      },
    ],
    deliverySteps: [
      {
        title: 'Understand the job',
        body: 'We go out with the people who will use the app and see the job as they do it. Then we agree what the first version must do.',
        duration: '1–3 weeks',
      },
      {
        title: 'Build and test on devices',
        body: 'We build in short stages and put each one on real phones, so you can try it in the places it will be used.',
        duration: '4–12 weeks',
      },
      {
        title: 'Roll out and support',
        body: 'We release to your team, train them and hand over the guides. If you want us to carry on, we agree how support will work.',
        duration: '1–3 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A session with the people who would use the app, to agree what it should do and how it should work.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A first version of your app, built and released for an agreed scope.',
        cta: 'Discuss an app',
      },
      {
        title: RETAINER,
        body: 'Developer time each month to add features and keep your app up to date as phones and systems change.',
        cta: 'Ask about a retainer',
      },
    ],
    technologies: ['Power Apps', '.NET', 'Azure'],
    seo: {
      title: 'Mobile & Web Apps | TechWise Digital',
      description:
        'Apps that put the right task in the right hand, on site or on the move. We build with Power Apps or custom code on Azure and test them on real devices.',
    },
  },

  'ai-automation': {
    isThisYou: [
      'Our team copies data between emails and spreadsheets all day.',
      'We would use AI, but we worry about where our data goes.',
      'Approvals sit in someone’s inbox until they are chased.',
      'We have seen a chatbot demo and never got one into use.',
    ],
    deliverables: [
      {
        title: 'Automation shortlist',
        line: 'Your repetitive jobs ranked by time saved against effort, so you start with the ones that pay back first.',
      },
      {
        title: 'Power Automate flows',
        line: 'Flows that move data, send reminders and file documents without anyone doing it by hand.',
      },
      {
        title: 'Approval workflows',
        line: 'Requests that reach the right person, show where they are and chase themselves.',
      },
      {
        title: 'Copilot set-up with controls',
        line: 'Microsoft Copilot switched on for the right people, with the right settings for your data.',
      },
      {
        title: 'Custom agent',
        line: 'A Copilot Studio agent that answers staff or customer questions from the documents you choose.',
      },
      {
        title: 'Data protection review',
        line: 'A check of what your data can reach, and who can see it, before AI is switched on.',
      },
      {
        title: 'Error alerts and monitoring',
        line: 'You are told when a flow fails, so a quiet fault does not become a missed job.',
      },
      {
        title: 'Team guidance',
        line: 'Short guides on what the automations do and how to use AI at work sensibly.',
      },
    ],
    deliverySteps: [
      {
        title: 'Find the right jobs',
        body: 'We sit with your team, list the repetitive work and check where your data lives. Then we agree which jobs to automate first.',
        duration: '1–3 weeks',
      },
      {
        title: 'Build and test',
        body: 'We build flows and agents in small pieces, test them on real examples and tune them with the people who use them.',
        duration: '3–8 weeks',
      },
      {
        title: 'Switch on and support',
        body: 'We go live in stages, train your team and set up alerts. If you want, we keep an eye on the flows afterwards.',
        duration: '1–3 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A session to find the jobs worth automating and check your data is ready for AI.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A set of automations or an agent, built and tested for an agreed scope.',
        cta: 'Discuss an automation',
      },
      {
        title: RETAINER,
        body: 'Time each month to add automations, tune agents and keep up with changes to the tools.',
        cta: 'Ask about a retainer',
      },
    ],
    technologies: ['Microsoft Copilot', 'Copilot Studio', 'Power Automate', 'Azure'],
    seo: {
      title: 'AI & Automation | TechWise Digital',
      description:
        'Hand repetitive work to Copilot, agents and flows and get your time back. We start with the jobs that pay back first and set the right controls for your data.',
    },
  },

  'learning-skills': {
    isThisYou: [
      'We rolled out a new tool and people carried on the old way.',
      'Managers ask for reports because nobody can build their own.',
      'New starters learn the systems by asking whoever sits nearby.',
      'Our team only uses a fraction of what Microsoft 365 can do.',
    ],
    deliverables: [
      {
        title: 'Skills and adoption check',
        line: 'A short review of how your team uses its tools today and where the gaps are.',
      },
      {
        title: 'Tailored training plan',
        line: 'Who needs what, in what order, matched to the jobs people actually do.',
      },
      {
        title: 'Live workshops',
        line: 'Hands-on sessions for your team, in person or online, using your own examples.',
      },
      {
        title: 'Role-based quick guides',
        line: 'One-page guides for each role that cover the tasks people do every week.',
      },
      {
        title: 'Champions network',
        line: 'A few confident colleagues trained to help their teams, so help is close at hand.',
      },
      {
        title: 'Manager briefings',
        line: 'A short session for managers on what is changing and how to support their teams.',
      },
      {
        title: 'Follow-up sessions',
        line: 'A check-in after a few weeks to answer questions and fix habits that have crept back.',
      },
    ],
    deliverySteps: [
      {
        title: 'Find out where you are',
        body: 'We talk to staff and managers, look at how the tools are used and agree what good use looks like for each role.',
        duration: '1–2 weeks',
      },
      {
        title: 'Train and support',
        body: 'We run the workshops, hand out the quick guides and train your champions. Sessions are short and use your own work.',
        duration: '2–8 weeks',
      },
      {
        title: 'Check it has stuck',
        body: 'We come back after a few weeks to see what is being used, answer questions and plan any extra sessions.',
        duration: '1–2 weeks',
      },
    ],
    engagementOptions: [
      {
        title: WORKSHOP,
        body: 'A single hands-on session for a team, on one tool or one set of tasks.',
        cta: 'Ask about a workshop',
      },
      {
        title: PROJECT,
        body: 'A full adoption programme for a rollout, with assessment, training, guides and follow-up.',
        cta: 'Discuss a programme',
      },
      {
        title: RETAINER,
        body: 'Regular sessions through the year, so new starters and new features are covered as they arrive.',
        cta: 'Ask about training',
      },
    ],
    seo: {
      title: 'Learning & Skills | TechWise Digital',
      description:
        'Adoption and change training that gets your team using the tools you already pay for. Short, hands-on sessions built around the work your people really do.',
    },
  },

  'cloud-infrastructure-support': {
    isThisYou: [
      'Nobody is sure which of our servers still need patching.',
      'We found out about the outage when customers rang us.',
      'Our cloud bill keeps climbing and nobody can say why.',
      'The person who set up our network left, and took the notes.',
    ],
    deliverables: [
      {
        title: 'Environment health check',
        line: 'A first review of your Azure and on-site set-up, with a plain list of what needs attention.',
      },
      {
        title: 'Patching and updates',
        line: 'Servers and devices kept up to date on an agreed schedule, with changes planned around your working day.',
      },
      {
        title: 'Monitoring and alerts',
        line: 'Your systems watched for faults and low resources, so problems are spotted early.',
      },
      {
        title: 'Backup and recovery checks',
        line: 'Backups tested, not just switched on, so you know you can get your data back.',
      },
      {
        title: 'Azure cost review',
        line: 'Your spend explained, with unused resources flagged for you to decide on.',
      },
      {
        title: 'Security baseline',
        line: 'Sensible settings for sign-in, access and updates, checked against what is in place.',
      },
      {
        title: 'Network and system records',
        line: 'An up-to-date record of what you have, how it connects and who looks after it.',
      },
    ],
    deliverySteps: [
      {
        title: 'Take stock',
        body: 'We review your cloud and on-site systems, record what is there and list what needs fixing first. Then we agree how support will run.',
        duration: '1–3 weeks',
      },
      {
        title: 'Put routines in place',
        body: 'We set up monitoring, patching and backup checks, and agree who is told what when something needs attention.',
        duration: '2–4 weeks',
      },
      {
        title: 'Run and improve',
        body: 'We look after the day-to-day, report on what we found and suggest improvements. You choose which to go ahead with.',
        duration: '1–2 weeks',
      },
    ],
    technologies: ['Azure', 'Azure Monitor', 'Microsoft Intune'],
    seo: {
      title: 'Cloud & Infrastructure Support | TechWise Digital',
      description:
        'Azure and on-site systems kept patched, monitored and ready to use for your team. We find faults early, test your backups and keep your cloud spend in view.',
    },
  },

  'data-platform-support': {
    isThisYou: [
      'The sales figures in two of our reports never match.',
      'A refresh failed overnight and we found out in the meeting.',
      'Only one analyst understands how our dashboard is built.',
      'Our reports are so slow that people export to Excel instead.',
    ],
    deliverables: [
      {
        title: 'Refresh monitoring',
        line: 'Scheduled data refreshes watched, so a failure is spotted and fixed before people open a report.',
      },
      {
        title: 'Report fixes and changes',
        line: 'Broken measures, wrong totals and new requests dealt with, with a note of what changed.',
      },
      {
        title: 'Data quality checks',
        line: 'Simple checks that flag missing, duplicate or odd values before they reach a report.',
      },
      {
        title: 'Pipeline care',
        line: 'The jobs that move data between systems kept running and tidied as your sources change.',
      },
      {
        title: 'Access and sharing review',
        line: 'A check of who can see which reports and data, with anything unneeded removed.',
      },
      {
        title: 'Report speed tuning',
        line: 'Models and queries reworked so reports open quickly and refresh in good time.',
      },
      {
        title: 'Report catalogue',
        line: 'A list of what exists, who owns it and who uses it, so nothing is a mystery.',
      },
    ],
    deliverySteps: [
      {
        title: 'Map your data',
        body: 'We list your reports, data sources and refresh schedules, and agree which reports matter most to the business.',
        duration: '1–3 weeks',
      },
      {
        title: 'Set up monitoring and checks',
        body: 'We put refresh monitoring and data quality checks in place, and fix the issues they find first.',
        duration: '2–4 weeks',
      },
      {
        title: 'Keep it accurate',
        body: 'We handle fixes and changes as they come in, and report on what we have found and what we suggest next.',
        duration: '1–2 weeks',
      },
    ],
    technologies: ['Power BI', 'Azure'],
    seo: {
      title: 'Data Platform Support | TechWise Digital',
      description:
        'Reports and data pipelines that stay accurate, so you can rely on the numbers. We watch your refreshes, fix what breaks and tidy your data as it grows.',
    },
  },

  'microsoft-365-support': {
    isThisYou: [
      'New starters wait days for an email account and a laptop.',
      'Nobody owns our Teams and SharePoint set-up, so it sprawls.',
      'We are not sure who can see what in our shared files.',
      'Staff get odd sign-in messages and we cannot tell if they matter.',
    ],
    deliverables: [
      {
        title: 'Help desk for your staff',
        line: 'A route for your people to ask for help, with someone who knows your set-up on the other end.',
      },
      {
        title: 'Joiners, movers and leavers',
        line: 'Accounts, licences and access set up, changed and closed as people join, move and leave.',
      },
      {
        title: 'Teams and SharePoint housekeeping',
        line: 'Sites and teams kept tidy, with owners named and old ones archived.',
      },
      {
        title: 'Email protection settings',
        line: 'Spam, phishing and sharing settings reviewed and kept in line with good practice.',
      },
      {
        title: 'Sign-in security',
        line: 'Multifactor authentication and Microsoft Entra ID settings set up and checked.',
      },
      {
        title: 'Device management',
        line: 'Laptops and phones set up and kept up to date through Microsoft Intune.',
      },
      {
        title: 'Licence review',
        line: 'A regular look at who has which licence, so you are not paying for what nobody uses.',
      },
      {
        title: 'Admin records',
        line: 'Your settings and decisions written down, so you are never relying on one person’s memory.',
      },
    ],
    deliverySteps: [
      {
        title: 'Review your tenant',
        body: 'We look at how Microsoft 365 is set up today, who has access to what and what is not working. You get a short list of fixes.',
        duration: '1–3 weeks',
      },
      {
        title: 'Tidy and set the routines',
        body: 'We fix the urgent items, agree how your staff will ask for help and set up the regular checks we will run.',
        duration: '2–4 weeks',
      },
      {
        title: 'Look after it',
        body: 'We handle requests and routine care, review licences and settings regularly and tell you what we would improve.',
        duration: '1–2 weeks',
      },
    ],
    technologies: [
      'Microsoft 365',
      'Microsoft Teams',
      'SharePoint',
      'Microsoft Intune',
      'Microsoft Entra ID',
    ],
    seo: {
      title: 'Microsoft 365 Support | TechWise Digital',
      description:
        'Email, Teams, SharePoint and security looked after, with someone to call. We handle accounts, licences and settings so your staff can get on with their work.',
    },
  },

  'dynamics-365-support': {
    isThisYou: [
      'Our CRM is full of duplicates and out-of-date contacts.',
      'We ask for one new field and wait months for it.',
      'Microsoft sends updates and we are not sure what they change.',
      'Our sales team has stopped trusting what is in the system.',
    ],
    deliverables: [
      {
        title: 'Fixes and small changes',
        line: 'Bugs sorted, and new fields, views and forms added, in plain-English requests you can track.',
      },
      {
        title: 'Microsoft update reviews',
        line: 'We read what Microsoft is changing and tell you what matters for your set-up and what to test.',
      },
      {
        title: 'Users and security roles',
        line: 'New starters set up, leavers closed and access kept to what each role needs.',
      },
      {
        title: 'Data clean-up',
        line: 'Duplicates merged, old records tidied and rules put in place to keep the data clean.',
      },
      {
        title: 'Reports and dashboards',
        line: 'The views your managers use, kept correct and changed when the business changes.',
      },
      {
        title: 'Integration checks',
        line: 'The links between your CRM or ERP and other systems watched, with failures fixed.',
      },
      {
        title: 'Refresher training',
        line: 'Short sessions for users on the parts of the system they have drifted away from.',
      },
      {
        title: 'Improvement list',
        line: 'A running list of what would make the system more useful, ranked so you can choose.',
      },
    ],
    deliverySteps: [
      {
        title: 'Learn your set-up',
        body: 'We review your configuration, customisations and users, and note what is working, what is not and what is at risk.',
        duration: '1–3 weeks',
      },
      {
        title: 'Agree how support runs',
        body: 'We agree how you will raise requests, who approves changes and how updates are tested before they reach your users.',
        duration: '1–2 weeks',
      },
      {
        title: 'Support and improve',
        body: 'We handle requests, keep the data and security in order and bring you a short list of improvements to consider.',
        duration: '1–2 weeks',
      },
    ],
    technologies: [
      'Dynamics 365 Sales',
      'Dynamics 365 Customer Service',
      'Business Central',
      'Power Automate',
    ],
    seo: {
      title: 'Dynamics 365 Support | TechWise Digital',
      description:
        'Your CRM and ERP kept running and improving by people who know your set-up. We fix problems, make small changes and keep your data and users in order.',
    },
  },

  'application-support': {
    isThisYou: [
      'The developer who wrote our app has left.',
      'A small bug has been on our list for months.',
      'We are stuck on an old version because upgrading feels risky.',
      'Nobody has written down how our app is hosted or released.',
    ],
    deliverables: [
      {
        title: 'Bug fixes',
        line: 'Faults found, explained in plain English and fixed, with the change tested before it goes live.',
      },
      {
        title: 'Small enhancements',
        line: 'New fields, screens and reports added in small steps, without a rewrite.',
      },
      {
        title: 'Security and library updates',
        line: 'The frameworks and packages your app depends on kept current and tested.',
      },
      {
        title: 'Hosting and release care',
        line: 'Your hosting kept tidy and your releases made in a repeatable, safe way.',
      },
      {
        title: 'Application records',
        line: 'How the app works, where it runs and how it is released, written down for whoever comes next.',
      },
      {
        title: 'Knowledge transfer',
        line: 'We learn your app so that it no longer depends on one person who happens to know it.',
      },
      {
        title: 'Upgrade options',
        line: 'A clear view of what it would take to modernise, with choices from small steps to a rebuild.',
      },
    ],
    deliverySteps: [
      {
        title: 'Get to know the app',
        body: 'We read the code, see how it is hosted and talk to its users. Then we write down what we find and what carries risk.',
        duration: '1–4 weeks',
      },
      {
        title: 'Make it safe to change',
        body: 'We set up a proper release process and add tests around the riskiest parts, so changes can be made with confidence.',
        duration: '2–6 weeks',
      },
      {
        title: 'Fix, improve, repeat',
        body: 'We work through bugs and small changes in order of importance, and bring you options when something bigger is needed.',
        duration: '1–2 weeks',
      },
    ],
    technologies: ['.NET', 'Azure', 'Power Apps', 'SharePoint'],
    seo: {
      title: 'Application Support | TechWise Digital',
      description:
        'Fixes and small changes to the apps you rely on, without a rewrite. We learn your .NET, Power Apps or SharePoint application and keep it safe to change.',
    },
  },
}
