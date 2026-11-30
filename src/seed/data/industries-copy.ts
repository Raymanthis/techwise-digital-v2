/* The long copy for the ten industry pages (PRD section 6.4): sector challenges, example scenarios, compliance notes
   and SEO. Written in the brand voice (PRD section 2): plain, confident, practical, UK English.
   The scenarios are illustrative. They are written in the conditional, name no client and quote no figure, and the site
   labels each one "Example scenario". The compliance notes describe what a rule asks of a business and how the tools can
   support it. None says TechWise is certified, or that a tool makes a business compliant, and each is flagged for the
   client's review. The FAQs for each industry are in faqs.ts. */

export type IndustryCopy = {
  /** Three or four pressures in the sector's own terms. Title up to 60 characters, body up to 220. */
  challenges: { title: string; body: string }[]
  /** Two or three illustrative examples. Title up to 70 characters, body up to 300. */
  scenarios: { title: string; body: string }[]
  /** One to three notes, only where a rule genuinely applies. Body up to 220 characters. */
  compliance: { label: string; body: string }[]
  seo: { title: string; description: string; focusPhrase: string }
}

export const INDUSTRY_COPY: Record<string, IndustryCopy> = {
  'finance-banking': {
    challenges: [
      {
        title: 'Evidence scattered across systems',
        body: 'When an auditor asks who approved a change, the answer sits in email, spreadsheets and three systems. Pulling it together takes days and still leaves doubt.',
      },
      {
        title: 'Reporting assembled by hand',
        body: 'Figures are copied from several systems into spreadsheets every month. It is slow, it is hard to check and a small copying slip can reach the board pack.',
      },
      {
        title: 'Access that has grown without review',
        body: 'People change roles, contractors come and go and permissions pile up. Nobody can say quickly who can see which client records.',
      },
      {
        title: 'Dependence on suppliers and cloud services',
        body: 'Core services run on other firms’ systems. Without current records of what depends on what, it is hard to plan for a supplier failing.',
      },
    ],
    scenarios: [
      {
        title: 'A monthly pack that builds itself',
        body: 'A small advisory firm could bring figures from its portfolio and finance systems into one Power BI model with scheduled refresh. The monthly pack would open ready to review, with the time of each refresh shown beside the numbers.',
      },
      {
        title: 'Reviewing who can see client folders',
        body: 'A regional lender could ask each manager to confirm who still needs access to client folders in SharePoint. Leavers and out-of-date permissions would be removed in one pass, and the answers kept as a record.',
      },
      {
        title: 'Approvals that leave a record',
        body: 'A payments team could replace emailed sign-off with a Power Automate approval. Each request would carry its approver, the time and the decision in one place, which is easier to show an auditor than a search through inboxes.',
      },
    ],
    compliance: [
      {
        label: 'FCA Consumer Duty',
        body: 'The FCA expects firms to deliver good outcomes for retail customers and to evidence them. Joined-up customer data and reporting can help you see how customers fare. Your compliance lead sets the evidence you need.',
      },
      {
        label: 'FCA operational resilience',
        body: 'In-scope firms, including banks and insurers, identify important business services and the most disruption they can tolerate. Current records of systems and suppliers help. Your compliance team owns the assessment.',
      },
      {
        label: 'UK GDPR',
        body: 'Firms must protect personal data, limit who can see it and be able to show how. Access reviews, labels and clear sharing settings in Microsoft 365 can support this. Your data protection lead decides the detail.',
      },
    ],
    seo: {
      title: 'IT for Finance and Banking Firms | TechWise Digital',
      description:
        'Secure, auditable systems and reporting for firms that handle other people’s money. Microsoft 365, Power BI and Azure set up and supported by TechWise Digital.',
      focusPhrase: 'IT support for financial services Manchester',
    },
  },

  insurance: {
    challenges: [
      {
        title: 'Quotes, policies and claims retyped between systems',
        body: 'The same customer details are keyed into the quote system, the policy system and the claims system. Each extra copy is another chance of a mistake and a delay.',
      },
      {
        title: 'Customers chasing for an update',
        body: 'When a claim or a change request moves between people, nobody can see where it has got to. Customers and brokers phone to ask, and the answer takes time to find.',
      },
      {
        title: 'Documents that belong to one case',
        body: 'Policy documents, photos and correspondence are spread across mailboxes and shared drives. Pulling a case file together for a complaint or a review is slow.',
      },
      {
        title: 'Sensitive personal data in many places',
        body: 'Claims and policy files hold health, financial and family details. The more places they are copied to, the harder they are to protect and to delete when they should go.',
      },
    ],
    scenarios: [
      {
        title: 'One entry, passed to every system',
        body: 'A small broker could enter a customer’s details once in Dynamics 365 and have a Power Automate flow pass them to its quote and policy tools. Failed transfers would raise an alert, so nothing would quietly go missing.',
      },
      {
        title: 'A status brokers can look up',
        body: 'An insurer could give brokers a simple Power Apps portal showing the stage of each claim and the next step. Staff would update one record, and fewer calls would be needed to ask where things stand.',
      },
      {
        title: 'Case files that assemble themselves',
        body: 'A claims team could store each case’s documents in one SharePoint library with consistent labels. A complaint review would then start from one place instead of a hunt through several mailboxes.',
      },
    ],
    compliance: [
      {
        label: 'FCA Consumer Duty',
        body: 'The FCA expects regulated firms to deliver good outcomes for retail customers. Whether and how that applies to your policies is for your compliance lead to confirm. Shared case data can help show how customers fare.',
      },
      {
        label: 'UK GDPR and special category data',
        body: 'Health and similar details need extra care under UK GDPR. Clear access rules, sensitivity labels and retention settings in Microsoft 365 can support this. Your data protection lead decides what is needed.',
      },
    ],
    seo: {
      title: 'IT for Insurance Brokers and Insurers | TechWise Digital',
      description:
        'Less rekeying between quotes, policies and claims, and clearer updates for brokers and customers. Dynamics 365, Power Platform and Microsoft 365 support.',
      focusPhrase: 'IT support for insurance brokers',
    },
  },

  'legal-professional': {
    challenges: [
      {
        title: 'Client files that are hard to find',
        body: 'Matter documents sit in personal folders, mailboxes and old drives. A fee earner who is off sick or has left leaves a gap that someone has to fill by searching.',
      },
      {
        title: 'Confidentiality inside the firm',
        body: 'Some matters need to be walled off from colleagues, and some documents are for named people only. Getting that right in a shared system takes careful set-up.',
      },
      {
        title: 'Sharing documents safely with clients',
        body: 'Large attachments, password-protected files and personal email accounts are common ways to send drafts. Each one is a risk, and none leaves a clear record.',
      },
      {
        title: 'Time lost to routine paperwork',
        body: 'Engagement letters, forms and status updates are often rebuilt by hand from the last similar one. Skilled people spend hours on work a template and a flow could do.',
      },
    ],
    scenarios: [
      {
        title: 'A site for each matter, with the right people on it',
        body: 'A small practice could give each matter its own Teams channel and SharePoint library, with membership limited to the people on the case. Work would stay together, and removing someone from the matter would remove their access too.',
      },
      {
        title: 'Drafts shared through a link, not an attachment',
        body: 'A firm could share drafts with clients through expiring links to a SharePoint library, instead of emailing attachments. Access could be switched off when the matter closes, and the sharing would be visible in one place.',
      },
      {
        title: 'Standard documents prepared automatically',
        body: 'A conveyancing team could collect details on a Power Apps form and have a flow prepare the engagement letter and checklist. A person would still check each document before it goes out.',
      },
    ],
    compliance: [
      {
        label: 'SRA confidentiality and client information',
        body: 'The SRA Code of Conduct for Firms expects you to keep clients’ affairs confidential. Access controls and secure sharing in Microsoft 365 can support this. Your compliance officer sets the policy.',
      },
      {
        label: 'UK GDPR',
        body: 'Firms hold personal data about clients, staff and third parties. Retention settings, labels and clear access rules in Microsoft 365 can support good handling. Your data protection lead decides what is needed.',
      },
    ],
    seo: {
      title: 'IT for Law and Professional Firms | TechWise Digital',
      description:
        'Documents that are easy to find, share and keep under control. Microsoft 365, SharePoint and Power Platform for law firms and professional practices in the UK.',
      focusPhrase: 'IT support for law firms Manchester',
    },
  },

  'leisure-hospitality': {
    challenges: [
      {
        title: 'Rotas built around last-minute changes',
        body: 'Shifts change by text message the day before, and the manager is the only one who knows who is in. Cover gaps show up when the doors are already open.',
      },
      {
        title: 'Bookings spread over several channels',
        body: 'Reservations arrive by phone, website, email and third-party sites. Keeping one diary that matches all of them takes constant checking.',
      },
      {
        title: 'Small teams with mixed devices',
        body: 'Staff use shared tablets, till terminals and their own phones. Setting up a new starter, or locking out a leaver, is slow and easy to get wrong.',
      },
      {
        title: 'Guest data and card payments to look after',
        body: 'Names, contact details and payment cards pass through the business every day. Staff turnover makes it hard to keep everyone following the same habits.',
      },
    ],
    scenarios: [
      {
        title: 'A shared rota people can check on a phone',
        body: 'A group of venues could build a Power Apps rota where staff see their shifts, request swaps and confirm cover. Managers would see gaps in one view, and nobody would depend on a text thread.',
      },
      {
        title: 'Bookings that land in one diary',
        body: 'A hotel could use Power Automate to copy confirmed bookings from its channels into one shared calendar, with an alert when two bookings clash. Reception would check one place instead of four.',
      },
      {
        title: 'A new starter ready on day one',
        body: 'A restaurant group could manage staff devices through Microsoft Intune and set up accounts from one checklist. Joining would be a routine job, and a leaver’s access would be closed on the day they go.',
      },
    ],
    compliance: [
      {
        label: 'UK GDPR and marketing consent',
        body: 'Guest details need looking after, and marketing emails and texts need valid consent under UK GDPR and the PECR rules. A single guest record helps you honour opt-outs. Your data protection lead sets the policy.',
      },
      {
        label: 'PCI DSS for card payments',
        body: 'The card industry’s PCI DSS standard applies to businesses that take card payments. Keeping card details out of email and spreadsheets, and devices up to date, helps. Your card provider says what applies.',
      },
    ],
    seo: {
      title: 'IT for Hospitality and Leisure Venues | TechWise Digital',
      description:
        'Bookings, rotas and customer apps for busy venues with small teams. Power Apps, Microsoft 365 and Azure set up and supported by TechWise Digital in Manchester.',
      focusPhrase: 'IT support for hospitality businesses',
    },
  },

  retail: {
    challenges: [
      {
        title: 'Stock figures that disagree',
        body: 'The shop, the website and the warehouse each hold a number for the same item. Customers order what is not there, and staff spend time on apologies.',
      },
      {
        title: 'Orders rekeyed into the accounts',
        body: 'Web and marketplace orders are copied into the finance system by hand. It is slow at peak times, and mistakes show up later as refunds and disputes.',
      },
      {
        title: 'Customer data split by channel',
        body: 'A customer who buys in store and online is two different people to the business. Marketing and service cannot see the whole relationship.',
      },
      {
        title: 'Seasonal peaks on stretched systems',
        body: 'Black Friday and Christmas bring traffic and temporary staff. Sites slow down and new starters need access in a hurry, then it all needs closing again.',
      },
    ],
    scenarios: [
      {
        title: 'One stock figure for the shop and the website',
        body: 'A multi-shop retailer could use Business Central as the single record of stock and pass levels to its website through an integration. A sale in either place would update the same figure.',
      },
      {
        title: 'Web orders flowing into the accounts',
        body: 'An online seller could have orders pass into Business Central automatically, with exceptions such as an unknown address flagged for a person. The finance team would stop retyping and start checking exceptions.',
      },
      {
        title: 'A weekly trading view managers use',
        body: 'A retail group could bring sales, stock and returns into a Power BI report refreshed each morning. Store managers would open one report to see what sold and what needs reordering.',
      },
    ],
    compliance: [
      {
        label: 'PCI DSS for card payments',
        body: 'The card industry’s PCI DSS standard applies to businesses that take card payments. A payment provider that handles card details, and devices kept up to date, help. Your card provider says what applies.',
      },
      {
        label: 'UK GDPR and PECR for customer marketing',
        body: 'Customer details need protecting, and marketing emails and texts need valid consent. A single customer record makes it easier to honour opt-outs and deletion requests. Your data protection lead sets the policy.',
      },
    ],
    seo: {
      title: 'IT for Retail and Ecommerce Businesses | TechWise Digital',
      description:
        'Stock, orders and customer data that agree across the shop, the website and the back office. Business Central, Power BI and Azure from TechWise Digital.',
      focusPhrase: 'IT support for retailers Manchester',
    },
  },

  manufacturing: {
    challenges: [
      {
        title: 'The office and the factory see different numbers',
        body: 'Orders and stock are in one system while production is tracked on whiteboards and spreadsheets. Planning relies on whoever last walked the floor.',
      },
      {
        title: 'Quotes that depend on one person',
        body: 'Pricing a job needs material costs, machine time and past experience, often held in one estimator’s head or workbook. If they are away, quotes wait.',
      },
      {
        title: 'Old machines and older software',
        body: 'Equipment and its control software can be decades old, and a stoppage costs money by the hour. Keeping it running without exposing it to risk is a balancing act.',
      },
      {
        title: 'Customers asking about supplier security',
        body: 'Larger customers now ask smaller suppliers how they protect data and systems. Answering takes time if your own records are not in order.',
      },
    ],
    scenarios: [
      {
        title: 'Shop-floor progress on a tablet',
        body: 'A fabrication firm could use a Power Apps tablet app for operators to log job stages as they finish. Progress would show in Power BI, so the office could answer a customer without walking to the floor.',
      },
      {
        title: 'Orders and stock in one system',
        body: 'A components maker could run orders, purchasing and stock in Business Central, so a sales order could show whether materials are on hand. Buyers would reorder against the same figures that sales see.',
      },
      {
        title: 'A baseline you can show customers',
        body: 'A small manufacturer could review its Microsoft 365 sign-in, device and update settings against a security baseline. The notes would give it a clear answer when a customer asks how its systems are protected.',
      },
    ],
    compliance: [
      {
        label: 'Cyber Essentials',
        body: 'Cyber Essentials is a government-backed scheme that some customers ask suppliers to hold. It covers firewalls, settings, access, updates and malware protection. We can help you prepare. IASME awards certification.',
      },
    ],
    seo: {
      title: 'IT for Manufacturers | TechWise Digital',
      description:
        'Orders, stock and shop-floor data joined up, so the office and the factory see one picture. Business Central, Power Apps and Power BI from TechWise Digital.',
      focusPhrase: 'IT support for manufacturers Manchester',
    },
  },

  'energy-utilities': {
    challenges: [
      {
        title: 'Field teams working with paper and phone calls',
        body: 'Engineers record jobs on paper and read them out at the end of the day. Updates reach the office late, and the same details get typed twice.',
      },
      {
        title: 'Operational systems that cannot simply be switched off',
        body: 'Supply cannot stop for an update, so patches wait for a window. Meanwhile the list of what is running and who looks after it goes out of date.',
      },
      {
        title: 'Reporting for regulators and customers',
        body: 'Data for reports comes from metering, billing and asset systems that were never designed to agree. Preparing a return takes weeks of cross-checking.',
      },
      {
        title: 'Many contractors and temporary access',
        body: 'Engineers and partner firms need access to some systems for some time. Keeping that access tight, and removing it on time, is hard without a routine.',
      },
    ],
    scenarios: [
      {
        title: 'Job details captured on site',
        body: 'A small energy services firm could give engineers a Power Apps app to record readings, photos and sign-off on site, working offline where signal is poor. Records would reach the office when the phone reconnects.',
      },
      {
        title: 'One report from several systems',
        body: 'A utility could bring data from billing and asset systems into an Azure data store and a Power BI report. Checks for missing and odd values would flag problems before the report is sent anywhere.',
      },
      {
        title: 'Contractor access that ends on time',
        body: 'An energy supplier could give contractors guest accounts that expire by default and are reviewed regularly. Nobody would need to remember to remove them, and the list of who has access would be easy to produce.',
      },
    ],
    compliance: [
      {
        label: 'NIS Regulations 2018',
        body: 'Operators of essential services, including in energy, must manage security risks to their network and information systems and notify serious incidents. Current records help. Your regulator says if you are in scope.',
      },
      {
        label: 'UK GDPR for customer data',
        body: 'Suppliers hold names, addresses and usage data for many households. Access rules, retention settings and careful sharing in Microsoft 365 can support good handling. Your data protection lead decides the detail.',
      },
    ],
    seo: {
      title: 'IT for Energy and Utilities Firms | TechWise Digital',
      description:
        'Dependable systems and clear reporting for field teams and regulated operations. Power Apps, Azure and Power BI set up and supported by TechWise Digital.',
      focusPhrase: 'IT support for energy and utilities',
    },
  },

  'public-sector-government': {
    challenges: [
      {
        title: 'Services everyone must be able to use',
        body: 'Public bodies serve people with a wide range of abilities, devices and confidence. A digital service that some cannot use is not a service they can rely on.',
      },
      {
        title: 'Budgets under constant pressure',
        body: 'Every system has to justify its cost. Licences nobody uses, duplicate tools and manual processes are visible in the accounts and hard to defend.',
      },
      {
        title: 'Records, requests and public scrutiny',
        body: 'Freedom of information requests and committee papers need records to be found quickly. Documents held in personal folders make that slow and risky.',
      },
      {
        title: 'Joining up between teams and partners',
        body: 'Councils, trusts and agencies share cases and data with partners. Each hand-over by email or spreadsheet is a place where information is lost or exposed.',
      },
    ],
    scenarios: [
      {
        title: 'A request form that works for everyone',
        body: 'A district council could replace a paper form with an accessible online form and a Power Automate flow that routes it to the right team. Each request would have a reference and a visible stage.',
      },
      {
        title: 'Records found in minutes',
        body: 'A public body could keep committee papers and case documents in SharePoint libraries with consistent labels and retention settings. Answering a request would start with a search, not with a round of emails.',
      },
      {
        title: 'A licence review that pays for itself',
        body: 'A public body could review who holds each Microsoft 365 licence and remove those nobody uses. The finance team would get a clear list of what is paid for and why.',
      },
    ],
    compliance: [
      {
        label: 'Public sector accessibility regulations',
        body: 'Public sector websites and apps must meet WCAG 2.2 AA and publish an accessibility statement. Testing during design and build finds problems early. GOV.UK guidance sets out the detail.',
      },
      {
        label: 'UK GDPR and the Data Protection Act 2018',
        body: 'Public bodies must handle personal data lawfully, keep it secure and respond to requests for it. Access controls and retention settings in Microsoft 365 can support this. Your data protection officer decides the detail.',
      },
      {
        label: 'Cyber Essentials in government contracts',
        body: 'Central government makes Cyber Essentials mandatory for some contracts that involve handling personal information. We can help you prepare. Certification is awarded through IASME, not by us.',
      },
    ],
    seo: {
      title: 'IT for Public Sector and Government | TechWise Digital',
      description:
        'Accessible, well-governed tools for organisations that answer to the public. Microsoft 365, SharePoint and Power Platform, set up and supported by us.',
      focusPhrase: 'IT support for public sector organisations',
    },
  },

  healthcare: {
    challenges: [
      {
        title: 'Clinical time lost to admin',
        body: 'Clinicians and practice managers spend time on forms, letters and chasing information. Every hour spent on admin is an hour not spent with patients.',
      },
      {
        title: 'Patient information in too many places',
        body: 'Notes, letters and test results can sit in clinical systems, mailboxes and shared drives. Knowing where a patient’s information lives, and who can see it, is hard.',
      },
      {
        title: 'Staff on shifts, on sites and on the move',
        body: 'Teams work across clinics, wards and home visits, on shared and personal devices. Access has to be quick for staff and tight for everyone else.',
      },
      {
        title: 'Systems that do not talk to each other',
        body: 'Referrals, appointments and staffing sit in separate tools. Staff retype details between them, and a delay in one place becomes a delay for the patient.',
      },
    ],
    scenarios: [
      {
        title: 'Routine letters prepared for checking',
        body: 'A private clinic could use Power Automate to prepare appointment letters from booking details, leaving a person to check each one before it goes out. Admin staff would spend less time on templates.',
      },
      {
        title: 'Staff access that follows the shift',
        body: 'A group practice could set up staff accounts with multifactor sign-in and managed devices, and close access on the day someone leaves. Reception, nurses and managers would each see only what their role needs.',
      },
      {
        title: 'A referral tracker everyone can see',
        body: 'A community health team could track referrals in a Power Apps app with a clear status for each. Staff would see what is waiting, and patients would be chased less often by phone.',
      },
    ],
    compliance: [
      {
        label: 'NHS Data Security and Protection Toolkit',
        body: 'All organisations with access to NHS patient data and systems must use the Data Security and Protection Toolkit. Good access control, updates and records can support your answers. Your governance lead decides.',
      },
      {
        label: 'UK GDPR and health data',
        body: 'Health information is special category data under UK GDPR and needs extra care. Sensitivity labels, access rules and retention settings in Microsoft 365 can support this. Your data protection officer decides the detail.',
      },
    ],
    seo: {
      title: 'IT for Healthcare Providers | TechWise Digital',
      description:
        'Tools that save clinical and admin time while keeping patient information protected. Power Platform, Microsoft 365 and Azure, set up by TechWise Digital.',
      focusPhrase: 'IT support for healthcare providers UK',
    },
  },

  education: {
    challenges: [
      {
        title: 'Thousands of accounts that change every year',
        body: 'Pupils, students and staff join, move and leave on a fixed calendar. Setting up and closing accounts by hand takes the IT team away from teaching support.',
      },
      {
        title: 'Keeping children safe online',
        body: 'Schools and colleges must filter and monitor what pupils see and do online, and explain how. The set-up has to work across school devices and cloud tools.',
      },
      {
        title: 'Stretched IT teams and tight budgets',
        body: 'One or two people support hundreds of devices. Training, updates and licence reviews wait behind the next urgent fault.',
      },
      {
        title: 'Staff confidence with the tools they have',
        body: 'Teachers have access to Teams, OneNote and more, but time to learn them is short. Features go unused, and workload stays higher than it needs to be.',
      },
    ],
    scenarios: [
      {
        title: 'Accounts that follow the school year',
        body: 'A multi-academy trust could create pupil and staff accounts from its records system and move them into the right groups each September. Leavers would be closed on a set date, with no list to remember.',
      },
      {
        title: 'Short training that fits the timetable',
        body: 'A college could run short practical sessions on Teams and OneNote for each department, using its own timetables and materials. Champions in each team would answer questions between sessions.',
      },
      {
        title: 'A single list of devices and licences',
        body: 'A school could manage laptops and tablets through Microsoft Intune and review licences each term. Leaders would see what is in use and what is not, before the next budget round.',
      },
    ],
    compliance: [
      {
        label: 'Keeping children safe in education',
        body: 'Schools and colleges in England have a duty to keep children safe online, including appropriate filtering and monitoring. Managed devices and records can support this. Your safeguarding lead owns the policy.',
      },
      {
        label: 'DfE digital and technology standards',
        body: 'The DfE standards for schools and colleges cover areas such as filtering, monitoring and cyber security. A current record of systems shows where you stand. Your leadership team sets priorities.',
      },
      {
        label: 'UK GDPR and children’s data',
        body: 'Schools hold data about pupils and staff, and the ICO gives specific guidance on using children’s information. Access rules and retention settings in Microsoft 365 can support this. Your data protection officer decides.',
      },
    ],
    seo: {
      title: 'IT for Schools, Colleges and Universities | TechWise',
      description:
        'Systems and training for schools, colleges and universities, from staff email to learning tools. Microsoft 365, Intune and training from TechWise Digital.',
      focusPhrase: 'IT support for schools and colleges',
    },
  },
}
