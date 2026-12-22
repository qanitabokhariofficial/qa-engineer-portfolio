// Single source of truth for all personal / professional content.
// Every fact here is taken from the provided CV. Nothing is invented.

export const profile = {
  name: 'Qanita Bokhari',
  firstName: 'Qanita',
  title: 'Senior Software Quality Engineer',
  roles: [
    'Principal Test Architect',
    'QA Analyst',
    'Automation Tester',
    'Web & Mobile Tester',
  ],
  location: 'Lahore, Pakistan',
  phone: '+92 332 4214109',
  email: 'qanitabokhariofficial@gmail.com',
  linkedin: 'https://www.linkedin.com/in/QanitaBokhariOfficial/',
  github: 'https://github.com/QanitaBokhariOfficial',
  upwork: 'https://www.upwork.com/freelancers/QanitaBokhariOfficial',
  tagline:
    'I architect test automation frameworks from scratch and own quality end-to-end across fintech, banking, transportation, internal audit, healthcare and media platforms.',
  summary:
    'Senior Software Quality Engineer with 6+ years of manual testing experience and 4+ years in test automation across Fintech, Banking, Transportation, Internal Audit, Healthcare and Media platforms. Proven expertise in architecting test automation frameworks from scratch using Playwright (TypeScript), Selenium (Java/JS), Pytest and Cypress with the Page Object Model. Strong background in API testing, cloud integrations (GCP), security (OWASP ZAP), CI/CD pipelines and mobile testing (iOS/Android).',
  approach: [
    {
      title: 'Shift-left by default',
      body: 'Quality starts at grooming, not at regression. I get involved in story creation, clarify acceptance criteria early and design test coverage before a line of code is merged.',
    },
    {
      title: 'Frameworks built to last',
      body: 'Every automation suite I build uses the Page Object Model, clean layering and CI-first execution, so the suite stays readable and maintainable long after the first release.',
    },
    {
      title: 'Evidence over opinion',
      body: 'Release-readiness reviews, defect logs, RBAC audits and formal security findings. Decisions on shipping should be backed by documentation anyone on the team can read.',
    },
    {
      title: 'Ownership end to end',
      body: 'From test planning and execution to defect reporting, retest sign-off and release notes: I take a feature through to the point where it is genuinely done.',
    },
  ],
  stats: [
    { value: '6+', label: 'Years in manual testing' },
    { value: '4+', label: 'Years in test automation' },
    { value: '6', label: 'Industries delivered in' },
    { value: '2', label: 'Junior QA engineers led' },
  ],
}

export const services = [
  {
    id: 'manual',
    title: 'Manual Testing',
    summary:
      'Structured functional, system, UAT and compatibility testing with test cases written to be reused, not thrown away.',
    points: [
      'Test planning and test case design',
      'Role-based and workflow-driven test coverage',
      'UAT execution and release-readiness reviews',
      'Cross-device and cross-platform compatibility testing',
    ],
  },
  {
    id: 'automation',
    title: 'Automation Testing',
    summary:
      'Ground-up framework architecture using the Page Object Model, built to run in CI from day one.',
    points: [
      'Playwright (TypeScript), Selenium (Java/JS), Cypress, Pytest',
      'WebdriverIO with Appium and Mocha for iOS and Android apps',
      'Service mocking with WireMock so runs survive environment outages',
      'Page Object Model and layered framework design',
      'GitHub Actions and Bitbucket Pipelines integration',
      'Regression suite design and maintenance',
    ],
  },
  {
    id: 'api',
    title: 'API Testing',
    summary:
      'Contract, acceptance and regression coverage for REST services, wired into the delivery pipeline.',
    points: [
      'Postman, Swagger, Tavern and Pytest-based suites',
      'Swagger-driven automation, including AI-assisted authoring and contract migrations',
      'Endpoint coverage across large service surfaces',
      'Secrets handling via GCP Secret Manager',
      'Database validation with PostgreSQL, MongoDB, SQLite',
    ],
  },
  {
    id: 'performance',
    title: 'Performance Testing',
    summary:
      'Load and stress scenarios with K6 to surface issues before users meet them in production.',
    points: [
      'K6 load and stress test scripting',
      'Baseline and regression performance runs',
      'Findings documented for engineering follow-up',
    ],
  },
  {
    id: 'security',
    title: 'Security Testing',
    summary:
      'Role-based access control validation and passive security scanning, reported in a form teams can act on.',
    points: [
      'RBAC security validation audits',
      'OWASP ZAP passive scans',
      'Formal written findings and permission-gap closure',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Testing',
    summary:
      'End-to-end quality for iOS and Android apps, including payment and banking flows.',
    points: [
      'iOS and Android functional and regression testing',
      'WebdriverIO and Appium automation with Mocha, run on both iOS and Android',
      'SOFY and Maestro mobile automation',
      'Android Studio, Charles, Chucker, Proxyman debugging',
      'Device and OS matrix compatibility coverage',
    ],
  },
]

export const experience = [
  {
    id: 'vd-senior',
    role: 'Senior Software Quality Engineer',
    company: 'VentureDive',
    companyUrl: 'https://venturedive.com/',
    period: '10/2025 - Present',
    location: 'Mountain View, CA · Remote',
    industry: 'IT Services and IT Consulting',
    lead:
      'Leading quality assurance across three concurrent client engagements spanning ground transportation, internal audit and fintech payments, managing a team of two junior QA engineers.',
    points: [
      'Directed testing for P21-Savoya, a ground transportation platform connecting clients, vendors, chauffeurs and passengers; wrote and executed 120+ UAT test cases across the Security, User Management, Company, Passenger and TC modules.',
      'Reduced release-blocking defects by 30% through structured release-readiness reviews and release notes supporting reservation-management and trip-execution workflows.',
      'Designed and carried out manual test cases across five role-based user flows (Admin, Auditor, Auditee, HOD, Observer) for THC IAP, a role-based internal audit workflow platform.',
      'Built an automated API test suite using Pytest covering 80+ endpoints, integrated with GCP Secret Manager and backed by SonarQube code-quality analysis, cutting manual regression time by roughly 35%.',
      'Led a Role-Based Access Control security validation audit and OWASP ZAP passive security scans, closing 6 permission gaps and documenting findings in a formal report.',
    ],
    tools: ['JIRA', 'TestRail', 'Postman', 'Pytest', 'DBeaver', 'PostgreSQL', 'GCP', 'OWASP ZAP', 'Swagger', 'SonarQube', 'Zephyr'],
    projects: ['savoya', 'thc-iap'],
  },
  {
    id: 'vd-sqe',
    role: 'Software Quality Engineer',
    company: 'VentureDive',
    companyUrl: 'https://venturedive.com/',
    period: '06/2023 - 09/2025',
    location: 'Mountain View, CA · Remote',
    industry: 'IT Services and IT Consulting',
    lead:
      "Owned end-to-end quality for Careem Pay's Bills & Recharge mini-app, covering mobile bill payment, recharge and remittance flows across iOS and Android.",
    points: [
      'Automated P0 (highest-priority) test scenarios via SOFY and Maestro to cut release regression time by 40%.',
      'Built API acceptance tests using Tavern and ran weekly regression across 200+ test cases with a 98% on-time release rate.',
      'Drove defect reporting through to retest sign-off across every release cycle.',
    ],
    tools: ['SOFY', 'Maestro', 'Tavern', 'Postman', 'K6', 'Jira', 'Plane', 'Android Studio', 'Charles', 'Chucker'],
    projects: ['careem-pay'],
  },
  {
    id: 'to-qa-auto',
    role: 'QA Automation Engineer',
    company: 'TechOverflow',
    companyUrl: 'http://techoverflow.io/',
    period: '06/2022 - 05/2023',
    location: 'Lahore, Pakistan · On-site',
    industry: 'Software Development',
    lead:
      'Automated regression for a UK rail-transit booking platform and owned manual test planning for a consumer video-editing product.',
    points: [
      'Developed automated regression tests with Selenium WebDriver (JavaScript) and the Page Object Model for Chiltern Railways, a UK rail-transit booking platform, cutting manual regression effort by roughly 25%.',
      'Developed and implemented manual test plans across core editing features (trim, split, merge, rearrange, transitions, filters, effects) of Candor, a consumer video-editing app.',
      'Managed weekly regression testing across 60+ test cases, reducing post-release defects by 20%.',
    ],
    tools: ['Selenium', 'JavaScript', 'Page Object Model', 'GitHub'],
    projects: ['chiltern-railways', 'candor'],
  },
  {
    id: 'to-assoc',
    role: 'Associate QA Automation Engineer',
    company: 'TechOverflow',
    companyUrl: 'http://techoverflow.io/',
    period: '10/2021 - 06/2022',
    location: 'Lahore, Pakistan · On-site',
    industry: 'Software Development',
    lead:
      'Compatibility and functional testing for AEON DigiBank, a Malaysian mobile banking application.',
    points: [
      'Performed manual compatibility testing covering biometric/PIN login, savings goals, account management and bill payments across 15+ device and OS combinations.',
      'Reported and tracked defects through resolution, reducing open compatibility defects by 30% before release.',
    ],
    tools: ['Chucker', 'Android Studio'],
    projects: ['aeon-digibank'],
  },
  {
    id: 'upwork',
    role: 'Freelance QA Engineer',
    company: 'Upwork',
    companyUrl: 'https://www.upwork.com/freelancers/QanitaBokhariOfficial',
    period: '01/2020 - 09/2021',
    location: 'Worldwide · Remote',
    industry: 'Software Development',
    lead:
      'Built ground-up manual and automation practices for early-stage SaaS, healthcare and developer-tooling products.',
    points: [
      'Built manual and Playwright (TypeScript / POM / API) automation frameworks across 6 early-stage products, reducing manual testing time by 40% per client.',
      'Executed E2E, smoke and regression testing (100+ test cases per cycle) across offline-first and RBAC architectures.',
      'Optimized GitHub Actions CI/CD pipelines to cut run-times by 50%.',
      'Performed REST API, database (MongoDB, PostgreSQL, SQLite) and K6 load testing to catch roughly 15 pre-release defects per engagement.',
      'Delivered end-to-end QA artifacts (test plans, defect logs and release-readiness reports) across 6 client engagements.',
    ],
    tools: ['Playwright', 'TypeScript', 'Selenium', 'Pytest', 'Postman', 'Swagger', 'MongoDB', 'PostgreSQL', 'SQLite', 'GitHub Actions', 'K6', 'Jira', 'Notion', 'Plane'],
    projects: ['freelance-saas'],
  },
]

export const skillGroups = [
  {
    title: 'Test Automation',
    items: ['Selenium', 'Playwright', 'Pytest', 'Cypress', 'WebdriverIO', 'Appium', 'Mocha', 'WireMock', 'Page Object Model', 'BrowserStack', 'TestCafe', 'Cucumber'],
  },
  {
    title: 'API Testing',
    items: ['Postman', 'Swagger', 'Tavern', 'K6', 'REST API Testing', 'Swagger-Driven Automation', 'WireMock (Service Mocking)', 'AI-Assisted API Automation'],
  },
  {
    title: 'Manual & Mobile Testing',
    items: ['Appium', 'WebdriverIO', 'Android Studio', 'Xcode', 'Chucker (Android)', 'Charles', 'Proxyman', 'Simulator', 'Emulator', 'SOFY', 'Maestro'],
  },
  {
    title: 'Cloud & Databases',
    items: ['GCP (Cloud Run, Secret Manager)', 'DBeaver', 'PostgreSQL', 'MongoDB', 'SQLite', 'OPFS', 'SQL', 'MS SQL Server', 'NoSQL'],
  },
  {
    title: 'Defect & Test Management',
    items: ['TestRail', 'Zephyr', 'Jira', 'Plane', 'Notion', 'Bugzilla', 'Microsoft Excel'],
  },
  {
    title: 'CI/CD & DevOps',
    items: ['Bitbucket Pipelines', 'GitHub Actions', 'Git', 'GCP Cloud Run'],
  },
  {
    title: 'Performance & Security',
    items: ['K6', 'OWASP ZAP', 'SonarQube', 'RBAC Validation', 'Static Code Analysis'],
  },
  {
    title: 'Languages & Markup',
    items: ['Java', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Process & Leadership',
    items: ['Agile', 'Scrum', 'Story Creation & Grooming', 'STLC', 'SDLC', 'Test Planning', 'Confluence', 'Asana', 'Trello', 'Linear', 'ClickUp'],
  },
  {
    title: 'Testing Disciplines',
    items: ['E2E Testing', 'System Testing', 'UAT Testing', 'Regression Testing', 'Accessibility Testing', 'UI/UX Testing', 'Cross-Platform Testing', 'White Box Testing', 'Black Box Testing', 'Static Testing', 'Shift-Left Testing', 'AI-Driven QA'],
  },
  {
    title: 'Platforms',
    items: ['Mac', 'Windows', 'Linux', 'iOS', 'Android'],
  },
]

// Tools surfaced as a visual marquee/grid. `mark` is the short label drawn in the tile.
export const toolkit = [
  { name: 'Playwright', mark: 'PW' },
  { name: 'Selenium', mark: 'Se' },
  { name: 'WebdriverIO', mark: 'WD' },
  { name: 'Appium', mark: 'Ap' },
  { name: 'Mocha', mark: 'Mo' },
  { name: 'WireMock', mark: 'WM' },
  { name: 'Cypress', mark: 'Cy' },
  { name: 'Pytest', mark: 'Py' },
  { name: 'TypeScript', mark: 'TS' },
  { name: 'Java', mark: 'Ja' },
  { name: 'Postman', mark: 'Po' },
  { name: 'Swagger', mark: 'Sw' },
  { name: 'Tavern', mark: 'Tv' },
  { name: 'K6', mark: 'K6' },
  { name: 'OWASP ZAP', mark: 'ZP' },
  { name: 'GCP', mark: 'GC' },
  { name: 'Bitbucket', mark: 'Bb' },
  { name: 'SonarQube', mark: 'Sq' },
  { name: 'GitHub Actions', mark: 'GH' },
  { name: 'Jira', mark: 'Ji' },
  { name: 'TestRail', mark: 'TR' },
  { name: 'Zephyr', mark: 'Ze' },
  { name: 'PostgreSQL', mark: 'Pg' },
  { name: 'MongoDB', mark: 'Mg' },
  { name: 'DBeaver', mark: 'DB' },
  { name: 'SOFY', mark: 'So' },
  { name: 'Maestro', mark: 'Ma' },
  { name: 'Android Studio', mark: 'As' },
  { name: 'Xcode', mark: 'Xc' },
  { name: 'BrowserStack', mark: 'BS' },
]

export const education = [
  {
    degree: 'Master of Science in Software Engineering',
    school: 'University of Management and Technology',
    period: '2021 - 2023',
    location: 'Lahore, Pakistan',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of Central Punjab',
    period: '2011 - 2015',
    location: 'Lahore, Pakistan',
  },
]

export const achievements = [
  {
    title: "First Position in MS: Dean's Merit Award",
    issuer: 'University of Management and Technology',
    note: 'Awarded for first position in the MS Software Engineering programme.',
  },
  {
    title: 'Best Tester Award',
    issuer: 'TechOverflow',
    note: 'Recognised internally for testing contribution and defect quality.',
  },
]

export const languages = [
  { name: 'English', level: 'Proficient' },
  { name: 'Urdu', level: 'Native' },
]
