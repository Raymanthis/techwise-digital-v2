/* The long copy for the eleven platform pages (PRD section 6.3): what each product is for, what TechWise does with it,
   one fixed first step, related courses and articles, and SEO. Written in the brand voice (PRD section 2): plain,
   confident, practical, UK English. No claim the client has not confirmed: no prices, response times, guarantees,
   figures, partner tiers or release dates. The FAQs for each platform are in faqs.ts. */

export type PlatformVerb = 'implement' | 'migrate' | 'build' | 'support' | 'train'

export type PlatformCopy = {
  /** Three to five business problems the product solves. Problem up to 80 characters, line up to 140. */
  uses: { problem: string; line: string }[]
  /** Three to five rows, each verb at most once. Line up to 120 characters; `service` is a service slug. */
  whatWeDo: { verb: PlatformVerb; line: string; service: string }[]
  /** One fixed first step. Title up to 50 characters, body up to 220, button up to 24. */
  whereToStart: { title: string; body: string; ctaLabel: string }
  /** Seed keys of the courses (slug in courses.json) that genuinely teach this platform. */
  courses: string[]
  /** Slugs of the launch articles that genuinely fit. */
  articles: string[]
  seo: { title: string; description: string; focusPhrase: string }
}

const COPILOT_ARTICLE = 'is-your-business-ready-for-copilot'
const POWER_APPS_ARTICLE = 'power-apps-or-the-spreadsheet'
const BC_ARTICLE = 'choosing-business-central'
const POWER_PLATFORM_COURSE = 'microsoft-power-platform-fundamentals'
const AZURE_COURSE = 'serverless-computing-azure-app-service'

export const PLATFORM_COPY: Record<string, PlatformCopy> = {
  'microsoft-365': {
    uses: [
      {
        problem: 'Files sit on laptops and in email attachments',
        line: 'OneDrive, SharePoint and Teams give each file one home, so everyone works on the current version.',
      },
      {
        problem: 'New starters wait days for the right access',
        line: 'Accounts, licences and groups set up in one routine, and closed again when someone leaves.',
      },
      {
        problem: 'Phishing and spam keep reaching inboxes',
        line: 'Email protection settings tuned to how your business actually sends and receives mail.',
      },
      {
        problem: 'Meetings and chat are split across four tools',
        line: 'Teams puts chat, calls and meetings in one place, with notes and files kept where the team can find them.',
      },
      {
        problem: 'Sign-in depends on a password and good luck',
        line: 'Multifactor authentication set up so it protects accounts without getting in the way of work.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Check your set-up against a sensible security baseline, then fix the gaps in order of risk.',
        service: 'cloud-infrastructure-support',
      },
      {
        verb: 'build',
        line: 'Automate approvals and reminders across Teams, Outlook and SharePoint with Power Automate.',
        service: 'ai-automation',
      },
      {
        verb: 'support',
        line: 'A help desk, joiner and leaver routines, licence reviews and everyday administration.',
        service: 'microsoft-365-support',
      },
      {
        verb: 'train',
        line: 'Role-based training so people use Teams, SharePoint and Outlook well, not just the basics.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Tenant health check',
      body: 'We review your sign-in security, sharing settings, email protection and licences, then give you a plain list of what to fix first. You decide what to take forward.',
      ctaLabel: 'Book a health check',
    },
    courses: [],
    articles: [COPILOT_ARTICLE],
    seo: {
      title: 'Microsoft 365 Support and Set-up | TechWise Digital',
      description:
        'Email, Teams and files set up so your people can work together from anywhere. We secure your Microsoft 365 tenant, support your users and train your team.',
      focusPhrase: 'Microsoft 365 support Manchester',
    },
  },

  'microsoft-copilot': {
    uses: [
      {
        problem: 'Staff paste company information into public AI tools',
        line: 'Copilot works inside your Microsoft 365 account, where you set the rules and the permissions.',
      },
      {
        problem: 'Catching up on long threads and meetings takes hours',
        line: 'Copilot can summarise email threads, meetings and documents, so people spend their time on decisions.',
      },
      {
        problem: 'Every proposal and report starts from a blank page',
        line: 'Copilot drafts a first version from your own documents. A person then checks it and makes it right.',
      },
      {
        problem: 'Nobody can find the answer in the policy folder',
        line: 'A Copilot Studio agent can answer staff questions from the documents you choose.',
      },
      {
        problem: 'We do not know what Copilot would be able to see',
        line: 'A review of permissions and labels, so oversharing is fixed before anything is switched on.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Switch Copilot on for the right people, with settings that suit your data and your rules.',
        service: 'ai-automation',
      },
      {
        verb: 'build',
        line: 'Build a Copilot Studio agent that answers questions from documents you choose.',
        service: 'ai-automation',
      },
      {
        verb: 'support',
        line: 'Keep licences, settings and access tidy as use of Copilot grows across the business.',
        service: 'microsoft-365-support',
      },
      {
        verb: 'train',
        line: 'Teach people to ask good questions and to check what Copilot gives back.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Copilot readiness review',
      body: 'We check who can see what, how your content is labelled and which everyday jobs suit Copilot, then recommend a small pilot with clear tasks and a way to judge the result.',
      ctaLabel: 'Plan a Copilot pilot',
    },
    courses: [],
    articles: [COPILOT_ARTICLE],
    seo: {
      title: 'Microsoft Copilot Rollout and Training | TechWise Digital',
      description:
        'AI help inside the tools your team already uses, rolled out with the right controls. We check your data, run a small pilot and train your people to use it well.',
      focusPhrase: 'Microsoft Copilot rollout UK',
    },
  },

  sharepoint: {
    uses: [
      {
        problem: 'Nobody can tell which version of a document is current',
        line: 'Libraries with version history and clear owners, so there is one place to look and one answer.',
      },
      {
        problem: 'The intranet is out of date and nobody owns it',
        line: 'An intranet with named page owners, simple navigation and news your staff actually read.',
      },
      {
        problem: 'Folder permissions are a tangle nobody dares touch',
        line: 'Access reduced to a few groups, so it is easy to explain and easy to check.',
      },
      {
        problem: 'Approvals still travel round by email',
        line: 'Sign-off built into the library, so each request shows who has it and what is waiting.',
      },
      {
        problem: 'Teams and sites multiply and never get archived',
        line: 'Regular housekeeping with named owners, so old sites are retired and live ones stay tidy.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Set up sites, libraries and permissions with named owners, so access is simple to explain.',
        service: 'microsoft-365-support',
      },
      {
        verb: 'build',
        line: 'Build intranets and portals that your own team can edit without calling a developer.',
        service: 'web-development-support',
      },
      {
        verb: 'support',
        line: 'Fix and extend custom SharePoint solutions, and write down how they work.',
        service: 'application-support',
      },
    ],
    whereToStart: {
      title: 'Content and access review',
      body: 'We look at your sites, libraries and sharing, show you what is stale or shared too widely, and propose a simple structure to move towards. You get the findings in plain English.',
      ctaLabel: 'Book a review',
    },
    courses: [],
    articles: [],
    seo: {
      title: 'SharePoint Intranets and Document Management | TechWise',
      description:
        'One place for documents, and an intranet where people can find things. We set up SharePoint sites and permissions, build portals and keep them tidy for you.',
      focusPhrase: 'SharePoint consultants Manchester',
    },
  },

  'dynamics-365': {
    uses: [
      {
        problem: 'Customer details live in spreadsheets and inboxes',
        line: 'One record for each customer, with every call, email and quote attached to it.',
      },
      {
        problem: 'Nobody can see where a sale has got to',
        line: 'Leads, quotes and deals in one pipeline, so forecasts come from the system and not from memory.',
      },
      {
        problem: 'Customers explain the same problem twice',
        line: 'A shared case history, so whoever picks up the phone can see what was said last time.',
      },
      {
        problem: 'Sales and service work from different lists',
        line: 'The same customer data for both teams, so a service issue is visible before the next sales call.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Agree the processes the system must support and the order to roll them out, before set-up starts.',
        service: 'product-management',
      },
      {
        verb: 'migrate',
        line: 'Move records from spreadsheets and older systems, then check them against the originals.',
        service: 'software-development-integrations',
      },
      {
        verb: 'build',
        line: 'Connect Dynamics 365 to your website, finance system and other tools so nobody retypes data.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Fix problems, make small changes and keep users, security roles and data in order.',
        service: 'dynamics-365-support',
      },
      {
        verb: 'train',
        line: 'Role-based guides and short workshops so sales and service teams work the same way.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Process mapping workshop',
      body: 'We map how a lead or a customer case moves through your business today, mark where it stalls and agree what the first release of Dynamics 365 should fix.',
      ctaLabel: 'Plan a workshop',
    },
    courses: [],
    articles: [BC_ARTICLE],
    seo: {
      title: 'Dynamics 365 CRM Support and Set-up | TechWise Digital',
      description:
        'One view of every customer, from the first enquiry to the latest support call. We set up, connect and support Dynamics 365 so your teams share one record.',
      focusPhrase: 'Dynamics 365 CRM Manchester',
    },
  },

  'business-central': {
    uses: [
      {
        problem: 'Month end takes days because the numbers sit in different places',
        line: 'Finance, sales, purchasing and stock in one system, so the ledger agrees with the warehouse.',
      },
      {
        problem: 'Stock on the shelf never matches stock on screen',
        line: 'Goods in and goods out recorded once, where the stock is counted, so levels are believable.',
      },
      {
        problem: 'Orders are retyped from the website into the accounts',
        line: 'Orders passed across automatically, with exceptions flagged so someone can fix them.',
      },
      {
        problem: 'Our accounts package has run out of room to grow',
        line: 'A system that covers more of the business and can be extended with apps as your needs change.',
      },
      {
        problem: 'Reports need an accountant and a spreadsheet',
        line: 'Live figures in Power BI, so managers can look for themselves instead of waiting for a pack.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Agree what the system must do and the order to do it in, using standard features wherever they fit.',
        service: 'product-management',
      },
      {
        verb: 'migrate',
        line: 'Move customers, suppliers, items and balances from the old system, then check them against the originals.',
        service: 'software-development-integrations',
      },
      {
        verb: 'build',
        line: 'Connect Business Central to your website, warehouse and reporting tools.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Fixes, small changes, user set-up and a review of each Microsoft update.',
        service: 'dynamics-365-support',
      },
      {
        verb: 'train',
        line: 'Short sessions for finance, stock and sales teams on the parts of the system they use.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Requirements and fit review',
      body: 'We list what your finance, stock and sales teams need, compare it with standard Business Central and show where extensions would be required. You keep a short written summary.',
      ctaLabel: 'Book a fit review',
    },
    courses: [],
    articles: [BC_ARTICLE],
    seo: {
      title: 'Business Central Implementation and Support | TechWise',
      description:
        'Finance, stock and orders in one system, so the numbers agree across the business. We plan, connect and support Business Central for growing UK companies.',
      focusPhrase: 'Business Central partner Manchester',
    },
  },

  'power-platform': {
    uses: [
      {
        problem: 'Simple processes are stuck in email and spreadsheets',
        line: 'Power Apps and Power Automate turn a chain of emails into a form, a flow and a clear status.',
      },
      {
        problem: 'Every team builds its own tool with no shared rules',
        line: 'Environments, data policies and named owners, so people can build without putting data at risk.',
      },
      {
        problem: 'People retype data from one system into another',
        line: 'Flows that move the data for you and tell you when one fails.',
      },
      {
        problem: 'Managers wait days for the latest figures',
        line: 'Power BI reports that refresh on a schedule, from data you already hold.',
      },
      {
        problem: 'Staff ask the same questions every week',
        line: 'A Copilot Studio agent that answers from the documents you choose and hands over to a person when it cannot.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Find the repetitive jobs worth automating and set up Power Automate flows and approvals for them.',
        service: 'ai-automation',
      },
      {
        verb: 'build',
        line: 'Build apps and connections that go beyond the standard connectors, with tests and a safe release route.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Fix and tidy the flows and apps that one person built and then left behind.',
        service: 'application-support',
      },
      {
        verb: 'train',
        line: 'Teach your team to use and build with Power Platform safely, including a five-day course.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Proof of concept',
      body: 'We pick one repetitive job, build a working version with your own data and show you the result, so you can judge the approach before you commit to more.',
      ctaLabel: 'Plan a proof of concept',
    },
    courses: [POWER_PLATFORM_COURSE],
    articles: [POWER_APPS_ARTICLE],
    seo: {
      title: 'Power Platform Consultants UK | TechWise Digital',
      description:
        'Apps, automations and reports that fit how your team works, without a long build. We run Power Platform proofs of concept, projects, support and training.',
      focusPhrase: 'Power Platform consultants UK',
    },
  },

  'power-apps': {
    uses: [
      {
        problem: 'The spreadsheet has become the system and nobody dares touch it',
        line: 'The same data in an app with forms, validation and one source of truth.',
      },
      {
        problem: 'Field staff fill in paper forms that someone retypes',
        line: 'A mobile app that captures the job, the photo and the signature once, even without a signal.',
      },
      {
        problem: 'Requests get lost between people',
        line: 'Every request logged, assigned and visible, with a status anyone can check.',
      },
      {
        problem: 'Everyone sees everything, or nobody sees enough',
        line: 'Each person sees only the records they need, using the sign-in they already have.',
      },
    ],
    whatWeDo: [
      {
        verb: 'build',
        line: 'Build apps for phones, tablets and desktops, tested with the people who will use them.',
        service: 'mobile-web-apps',
      },
      {
        verb: 'migrate',
        line: 'Move spreadsheet data into proper tables, then check it against the original.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Fix faults and add small changes to apps you already run, and write down how they work.',
        service: 'application-support',
      },
      {
        verb: 'train',
        line: 'Hands-on training so your own staff can maintain and extend what we build.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Spreadsheet review',
      body: 'Bring us the spreadsheet or form that causes the most pain. We look at what it does, who uses it and what would go wrong if it stopped, then tell you honestly whether an app is the answer.',
      ctaLabel: 'Review my spreadsheet',
    },
    courses: [POWER_PLATFORM_COURSE],
    articles: [POWER_APPS_ARTICLE],
    seo: {
      title: 'Power Apps Development and Support | TechWise Digital',
      description:
        'Replace the spreadsheet and the paper form with an app your team will use. We build, support and teach Power Apps, and tell you when an app is not the answer.',
      focusPhrase: 'Power Apps development UK',
    },
  },

  'power-bi': {
    uses: [
      {
        problem: 'Two people give two different totals for the same figure',
        line: 'One shared data model, so every report calculates a measure the same way.',
      },
      {
        problem: 'The monthly report takes a day to assemble by hand',
        line: 'A report that refreshes on a schedule and is ready when people open it.',
      },
      {
        problem: 'Reports are slow, or stale because a refresh quietly failed',
        line: 'Refreshes watched and failures fixed before anyone opens an out-of-date report.',
      },
      {
        problem: 'Sensitive figures reach people who should not see them',
        line: 'Row-level security, so each person sees only the part of the data meant for them.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Set up refresh schedules, access and sharing so reports stay current and reach the right people.',
        service: 'data-platform-support',
      },
      {
        verb: 'build',
        line: 'Build the data feeds that bring figures from your systems into one model.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Fix wrong totals, speed up slow reports and keep a list of what exists and who owns it.',
        service: 'data-platform-support',
      },
      {
        verb: 'train',
        line: 'Show your team how to read reports and ask their own questions of the data.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Report and data review',
      body: 'We look at your most-used reports, check where the numbers come from and how they refresh, and list what is slow, wrong or unclear. You choose what to fix first.',
      ctaLabel: 'Book a report review',
    },
    courses: [POWER_PLATFORM_COURSE],
    articles: [],
    seo: {
      title: 'Power BI Reports and Data Support | TechWise Digital',
      description:
        'Reports and dashboards you can trust, built from the data you already hold. We build Power BI models, keep refreshes running and fix numbers that do not add up.',
      focusPhrase: 'Power BI consultants UK',
    },
  },

  azure: {
    uses: [
      {
        problem: 'Our hosting is a server in a cupboard',
        line: 'Hosting that Microsoft looks after at the platform level, with backups and a safe way to publish changes.',
      },
      {
        problem: 'Nobody understands the cloud bill',
        line: 'A cost review that explains the spend and flags unused resources for you to decide on.',
      },
      {
        problem: 'Backups exist, but nobody has tried a restore',
        line: 'Backups tested on a schedule, so you know you can get your data back.',
      },
      {
        problem: 'A busy day slows the website to a crawl',
        line: 'Services that can scale up for busy periods and back down again afterwards.',
      },
      {
        problem: 'We want AI on our own data, not in a public tool',
        line: 'Azure AI services run in your own Azure environment, after a check on what the data can reach.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Set up a tidy, secure environment with sensible access, monitoring and backups from the start.',
        service: 'cloud-infrastructure-support',
      },
      {
        verb: 'build',
        line: 'Build web apps, APIs and integrations that run on Azure and are released through a repeatable pipeline.',
        service: 'software-development-integrations',
      },
      {
        verb: 'migrate',
        line: 'Move your website onto Azure hosting, with backups and a safe way to publish changes.',
        service: 'web-development-support',
      },
      {
        verb: 'support',
        line: 'Patch, monitor and review costs, so faults are spotted early and spend stays in view.',
        service: 'cloud-infrastructure-support',
      },
      {
        verb: 'train',
        line: 'Practical courses such as our Azure App Service workshop, and training for your own team.',
        service: 'learning-skills',
      },
    ],
    whereToStart: {
      title: 'Cost and security review',
      body: 'We review what is running in your Azure subscription, what it costs and who has access, then list what to keep, what to fix and what to switch off.',
      ctaLabel: 'Book an Azure review',
    },
    courses: [AZURE_COURSE],
    articles: [],
    seo: {
      title: 'Azure Consultants and Cloud Support | TechWise Digital',
      description:
        'Hosting, data and AI services that grow with your business. We set up, migrate, build on and support Azure, and keep your cloud costs and security in view.',
      focusPhrase: 'Azure consultants Manchester',
    },
  },

  'azure-devops': {
    uses: [
      {
        problem: 'Requests arrive by email and nobody knows what is being worked on',
        line: 'Boards and backlogs where every request has an owner, a size and a status.',
      },
      {
        problem: 'Every release is a nervous evening',
        line: 'Pipelines that build, test and release in the same way every time.',
      },
      {
        problem: 'Only one person knows how to deploy',
        line: 'The release steps written into the pipeline, so anyone on the team can run them.',
      },
      {
        problem: 'Bugs come back because nothing is tested automatically',
        line: 'Automated tests that run on every change and stop a broken build reaching users.',
      },
      {
        problem: 'Code lives on laptops and in three different places',
        line: 'One shared repository with history, reviews and a record of who changed what.',
      },
    ],
    whatWeDo: [
      {
        verb: 'implement',
        line: 'Set up boards, backlogs and a way of working so every request has an owner and a status.',
        service: 'product-management',
      },
      {
        verb: 'build',
        line: 'Build release pipelines and automated tests, so each change is checked and shipped the same way.',
        service: 'software-development-integrations',
      },
      {
        verb: 'support',
        line: 'Keep pipelines and releases running, and fix them when they break.',
        service: 'application-support',
      },
    ],
    whereToStart: {
      title: 'Delivery workflow review',
      body: 'We map how work gets from request to release today, find where it waits, and set up a first board and pipeline for one project so the team can see the difference.',
      ctaLabel: 'Review my workflow',
    },
    courses: [],
    articles: [],
    seo: {
      title: 'Azure DevOps Set-up and Pipelines | TechWise Digital',
      description:
        'Planning, code and releases in one place, so changes reach users in a controlled way. We set up Azure DevOps boards and pipelines and keep releases running.',
      focusPhrase: 'Azure DevOps consultants UK',
    },
  },

  dotnet: {
    uses: [
      {
        problem: 'Our business system was written by someone who left',
        line: 'The code read, documented and tested, so it stops depending on one person’s memory.',
      },
      {
        problem: 'The software we need does not exist off the shelf',
        line: 'Custom applications in C# and ASP.NET Core, built to your agreed requirements.',
      },
      {
        problem: 'Our systems swap data by spreadsheet and email',
        line: 'APIs and data feeds that pass information between systems on their own.',
      },
      {
        problem: 'Our older .NET application is hard to change safely',
        line: 'Tests around the riskiest parts first, then upgrades in small steps rather than a risky rewrite.',
      },
    ],
    whatWeDo: [
      {
        verb: 'build',
        line: 'Build custom applications and APIs on .NET, tested and released in stages you can try.',
        service: 'software-development-integrations',
      },
      {
        verb: 'migrate',
        line: 'Plan a safe route from an older .NET application to a current one, from small steps to a rebuild.',
        service: 'application-support',
      },
      {
        verb: 'support',
        line: 'Fix bugs, add small enhancements and keep the libraries your app depends on current.',
        service: 'application-support',
      },
    ],
    whereToStart: {
      title: 'Code and hosting review',
      body: 'We read the code, see how it is hosted and talk to the people who use it, then write down what is risky and what is sound. You get options, not a hard sell.',
      ctaLabel: 'Book a code review',
    },
    courses: [],
    articles: [],
    seo: {
      title: '.NET Software Development and Support | TechWise Digital',
      description:
        'Dependable custom software, built to be maintained for years, not months. We build, upgrade and support .NET applications and the systems they connect to.',
      focusPhrase: '.NET development Manchester',
    },
  },
}
