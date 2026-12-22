// Case studies. Each project follows the same section structure so visitors can
// jump straight to the part they care about. Sections with no content for a given
// engagement are simply omitted rather than padded out.
//
// Section keys (rendered in this order):
//   overview, modules, manual, automation, architecture, api,
//   performance, security, tools, links, results

export const projects = [
  {
    slug: 'savoya',
    name: 'P21-Savoya',
    client: 'Savoya',
    clientUrl: 'https://savoya.com/',
    domain: 'Ground Transportation / Logistics',
    platform: 'Web & Mobile',
    period: '07/2026 - Present · Dallas, TX',
    role: 'QA Lead: UAT, Mobile Automation & API Automation',
    featured: true,
    blurb:
      'Global executive ground transportation platform for high-stakes corporate and private travel. Directed UAT across five core modules, built the NVA mobile automation suite for iOS and Android, and automated the API layer through the legacy-to-rebuild migration.',
    highlights: [
      { value: '120+', label: 'UAT test cases executed' },
      { value: 'iOS + Android', label: 'NVA app automation coverage' },
      { value: '30%', label: 'Fewer release-blocking defects' },
    ],
    stack: ['WebdriverIO', 'Appium', 'Mocha', 'WireMock', 'Swagger'],
    sections: {
      overview:
        'P21-Savoya is a ground transportation platform connecting clients, vendors, chauffeurs and passengers for high-stakes corporate and private travel, delivered as a web platform alongside the NVA mobile app. I directed testing for the engagement across three fronts: user acceptance testing and release readiness for reservation-management and trip-execution workflows, front-end automation of the NVA app on both iOS and Android, and API automation spanning the migration from Savoya legacy to Savoya rebuild.',
      modules: [
        { name: 'Security', detail: 'Authentication and access behaviour across the platform roles.' },
        { name: 'User Management', detail: 'User creation, roles and permissions administration.' },
        { name: 'Company', detail: 'Corporate account configuration and company-level settings.' },
        { name: 'Passenger', detail: 'Passenger records and booking-facing passenger data.' },
        { name: 'TC', detail: 'Trip coordination workflows supporting trip execution.' },
        { name: 'NVA Mobile App', detail: 'Native booking and trip-execution flows on iOS and Android, covered by the automation suite.' },
      ],
      manual: [
        'Wrote and executed 120+ UAT test cases across the Security, User Management, Company, Passenger and TC modules.',
        'Covered reservation-management and trip-execution workflows connecting clients, vendors, chauffeurs and passengers.',
        'Ran structured release-readiness reviews ahead of each release and authored the accompanying release notes.',
        'Managed defect reporting through to retest and sign-off, coordinating with the client team on priorities.',
      ],
      automation: [
        'Built front-end automation for the NVA mobile app with WebdriverIO and Appium, using Mocha as the test framework, and ran the same suite against both Android and iOS builds.',
        'Automated the core booking and trip-execution journeys so each release could be regression-tested on both platforms rather than re-walked by hand.',
        'Introduced WireMock to stub the backend when the test environment was unavailable, keeping automation runs on schedule by serving controlled responses in place of the live services.',
        'Used the mocked layer to drive edge-case and failure-path scenarios that are difficult to reproduce against a live environment.',
      ],
      architecture: [
        'WebdriverIO suite organised around reusable page objects and shared Mocha hooks, with a single set of specs driven against Android and iOS through platform-specific Appium capabilities.',
        'WireMock stub mappings maintained alongside the suite, so the same tests can run against either the live backend or the mocked one by switching configuration rather than editing specs.',
        'Test data and environment resolution kept in configuration, allowing the suite to follow the platform through the legacy-to-rebuild transition.',
      ],
      api: [
        'Automated the API layer directly from the Swagger documentation, building coverage of the endpoints behind the reservation-management and trip-execution workflows.',
        'Used AI agents to accelerate authoring of the API test coverage, generating and refining request and assertion logic from the Swagger contracts.',
        'Migrated the API test coverage from Savoya legacy to the Savoya rebuild, re-aligning requests, payloads and assertions against the updated Swagger specification as endpoints changed.',
        'Exploratory and supporting API verification with Postman alongside the UAT cycles.',
      ],
      tools: [
        'WebdriverIO',
        'Appium',
        'Mocha',
        'WireMock',
        'Swagger',
        'Postman',
        'Android & iOS devices/emulators',
        'JIRA',
        'TestRail',
      ],
      results: [
        'Reduced release-blocking defects by 30% through structured release-readiness reviews and release notes.',
        'Delivered an NVA mobile automation suite covering the core booking and trip-execution journeys on both iOS and Android.',
        'Kept automation running through environment outages by mocking the backend with WireMock, removing the dependency on a live test environment.',
        'Carried the API automation through the Savoya legacy to Savoya rebuild migration against the updated Swagger specification.',
        'Delivered a documented UAT suite in TestRail covering five modules, reusable for each subsequent release.',
        'Established release notes as a standing deliverable for reservation-management and trip-execution workflows.',
      ],
    },
  },
  {
    slug: 'thc-iap',
    name: 'THC IAP: Internal Audit Portal',
    client: 'The Helicopter Company',
    clientUrl: 'https://www.helicopter.com.sa/',
    domain: 'Internal Audit & Compliance',
    platform: 'Web Application',
    period: '05/2026 - 06/2026 · Riyadh, KSA',
    role: 'QA Lead: Manual, API Automation & Security Validation',
    featured: true,
    blurb:
      "Role-based internal audit workflow platform for Saudi Arabia's premier commercial helicopter operator. Built an 80+ endpoint Pytest API suite and led an RBAC security audit.",
    highlights: [
      { value: '80+', label: 'API endpoints automated' },
      { value: '~35%', label: 'Less manual regression time' },
      { value: '6', label: 'Permission gaps closed' },
    ],
    stack: ['Pytest', 'GCP', 'OWASP ZAP', 'PostgreSQL', 'Bitbucket Pipelines'],
    sections: {
      overview:
        'THC IAP is a role-based internal audit workflow platform built for The Helicopter Company, Saudi Arabia’s premier commercial helicopter operator. The engagement covered manual coverage of every audit role, a ground-up automated API regression suite, and a formal access-control and security validation effort.',
      modules: [
        { name: 'Admin', detail: 'Platform administration and configuration of the audit workflow.' },
        { name: 'Auditor', detail: 'Audit creation, execution and finding submission flows.' },
        { name: 'Auditee', detail: 'Responses and evidence submission against raised findings.' },
        { name: 'HOD', detail: 'Head-of-department review and approval steps.' },
        { name: 'Observer', detail: 'Read-only visibility into audit progress and outcomes.' },
      ],
      manual: [
        'Designed and carried out manual test cases across all five role-based user flows: Admin, Auditor, Auditee, HOD and Observer.',
        'Validated the audit workflow end to end, from audit creation through finding response and approval.',
        'Tracked execution and defects in Jira and Zephyr, with database-level verification through DBeaver against PostgreSQL.',
      ],
      automation: [
        'Built an automated API test suite in Pytest from scratch covering 80+ endpoints.',
        'Integrated the suite with Bitbucket Pipelines so regression runs on the delivery pipeline rather than a local machine.',
        'Wired credential handling through GCP Secret Manager instead of committed configuration.',
      ],
      architecture: [
        'Python/Pytest suite structured around reusable request helpers and role-scoped fixtures, so a single test body can be exercised as any of the five audit roles.',
        'Environment and credential resolution handled through GCP Secret Manager, keeping secrets out of the repository and consistent between local and pipeline runs.',
        'Pipeline execution via Bitbucket Pipelines, with the service deployed on GCP Cloud Run.',
      ],
      api: [
        'Coverage across 80+ endpoints spanning the audit lifecycle and role-based data access.',
        'Postman and Swagger used for exploratory verification and contract reference.',
        'Database state verified against PostgreSQL via DBeaver where responses alone were not sufficient proof.',
      ],
      security: [
        'Led a Role-Based Access Control (RBAC) security validation audit across the five user roles.',
        'Ran OWASP ZAP passive security scans against the application.',
        'Closed 6 permission gaps and documented all findings in a formal report delivered to the client.',
      ],
      tools: ['Pytest', 'DBeaver', 'PostgreSQL', 'GCP (Cloud Run, Secret Manager)', 'OWASP ZAP', 'Postman', 'Swagger', 'Jira', 'Zephyr', 'Bitbucket'],
      results: [
        'Cut manual regression time by roughly 35% with the automated API suite.',
        'Closed 6 RBAC permission gaps before release.',
        'Delivered a formal security findings report alongside the regression suite and manual test cases.',
      ],
    },
  },
  {
    slug: 'careem-pay',
    name: 'Careem Pay: Bills & Recharge',
    client: 'Careem',
    clientUrl: 'http://www.careem.com/',
    domain: 'Fintech / Payments',
    platform: 'iOS & Android',
    period: '06/2023 - 05/2026 · Dubai, UAE',
    role: 'QA Owner: Mobile, Automation & API',
    featured: true,
    blurb:
      "End-to-end quality ownership of the Bills & Recharge mini-app inside the Middle East's leading everything app, covering bill payment, recharge and remittance across iOS and Android.",
    highlights: [
      { value: '40%', label: 'Less release regression time' },
      { value: '200+', label: 'Weekly regression test cases' },
      { value: '98%', label: 'On-time release rate' },
    ],
    stack: ['SOFY', 'Maestro', 'Tavern', 'K6', 'Postman'],
    sections: {
      overview:
        "Careem is the Middle East's leading everything app, offering ride-hailing, food delivery and digital financial services. I owned end-to-end quality for Careem Pay's Bills & Recharge mini-app, covering mobile bill payment, recharge and remittance flows across both iOS and Android.",
      modules: [
        { name: 'Bill Payment', detail: 'Mobile bill payment flows inside the Careem Pay mini-app.' },
        { name: 'Recharge', detail: 'Mobile top-up and recharge journeys.' },
        { name: 'Remittance', detail: 'Money transfer flows within the payments experience.' },
      ],
      manual: [
        'Ran weekly regression across 200+ test cases spanning bill payment, recharge and remittance on iOS and Android.',
        'Drove defect reporting through to retest sign-off every release cycle.',
        'Debugged network and payment traffic with Charles and Chucker to separate client issues from service issues before raising defects.',
      ],
      automation: [
        'Automated P0 (highest-priority) test scenarios using SOFY and Maestro.',
        'Targeted the automation at the regression path that gated every release rather than attempting blanket coverage.',
      ],
      api: [
        'Built API acceptance tests using Tavern covering the mini-app’s service calls.',
        'Postman used for exploratory and contract verification alongside the acceptance suite.',
      ],
      performance: [
        'K6 used for load testing against the payment service surface.',
      ],
      tools: ['SOFY', 'Maestro', 'Tavern', 'Postman', 'K6', 'Jira', 'Plane', 'Android Studio', 'Charles', 'Chucker'],
      results: [
        'Cut release regression time by 40% through P0 automation on SOFY and Maestro.',
        'Maintained a 98% on-time release rate across weekly regression cycles.',
        'Established Tavern API acceptance tests as part of the standing release checklist.',
      ],
    },
  },
  {
    slug: 'chiltern-railways',
    name: 'Chiltern Railways',
    client: 'Chiltern Railways',
    clientUrl: 'http://www.chilternrailways.co.uk/',
    domain: 'British Railways / Transit',
    platform: 'Web',
    period: '06/2022 - 05/2023 · London, UK',
    role: 'QA Automation Engineer',
    featured: true,
    blurb:
      'Regional passenger rail operator connecting London Marylebone to Buckinghamshire, Oxfordshire and the West Midlands. Built the Selenium regression suite for the booking platform.',
    highlights: [
      { value: '~25%', label: 'Less manual regression effort' },
      { value: 'POM', label: 'Framework pattern' },
    ],
    stack: ['Selenium WebDriver', 'JavaScript', 'Page Object Model', 'GitHub'],
    sections: {
      overview:
        'Chiltern Railways is a regional passenger rail operator connecting London Marylebone to Buckinghamshire, Oxfordshire and the West Midlands, and a subsidiary of Arriva UK Trains. I developed automated regression coverage for its rail-transit booking platform.',
      modules: [
        { name: 'Booking Platform', detail: 'Rail-transit journey search and booking flows.' },
      ],
      automation: [
        'Developed automated regression tests with Selenium WebDriver (JavaScript).',
        'Structured the suite on the Page Object Model so page changes stayed isolated from test logic.',
        'Versioned and reviewed through GitHub as part of the team workflow.',
      ],
      architecture: [
        'Page Object Model layering: page classes own selectors and interactions, specs own intent and assertions.',
        'Shared setup and teardown for driver lifecycle, keeping individual specs free of boilerplate.',
      ],
      tools: ['Selenium', 'JavaScript', 'Page Object Model', 'GitHub'],
      results: [
        'Cut manual regression effort by roughly 25% for the booking platform.',
        'Left behind a maintainable POM suite the team could extend as the platform changed.',
      ],
    },
  },
  {
    slug: 'candor',
    name: 'Candor',
    client: 'Candor',
    domain: 'Media & Video Editing',
    platform: 'Consumer App',
    period: '06/2022 - 05/2023',
    role: 'QA Engineer: Test Planning & Regression',
    blurb:
      'Consumer video-editing application. Owned manual test planning across the core editing feature set and ran the weekly regression cycle.',
    highlights: [
      { value: '60+', label: 'Weekly regression test cases' },
      { value: '20%', label: 'Fewer post-release defects' },
    ],
    stack: ['Test Planning', 'Regression Testing', 'GitHub'],
    sections: {
      overview:
        'Candor is a consumer video-editing app. I developed and implemented manual test plans across its core editing features and managed the recurring regression cycle that gated releases.',
      modules: [
        { name: 'Clip Editing', detail: 'Trim, split, merge and rearrange operations on the timeline.' },
        { name: 'Effects', detail: 'Transitions, filters and effects applied to clips.' },
      ],
      manual: [
        'Developed and implemented manual test plans across core editing features: trim, split, merge, rearrange, transitions, filters and effects.',
        'Managed weekly regression testing across 60+ test cases.',
        'Reported and tracked defects through to resolution across release cycles.',
      ],
      tools: ['Selenium', 'JavaScript', 'Page Object Model', 'GitHub'],
      results: [
        'Reduced post-release defects by 20%.',
        'Produced a documented, repeatable test plan for the core editing feature set.',
      ],
    },
  },
  {
    slug: 'aeon-digibank',
    name: 'AEON DigiBank',
    client: 'AEON Bank',
    clientUrl: 'https://aeonbank.com.my/',
    domain: 'Banking / Financial Services',
    platform: 'Android',
    period: '10/2021 - 06/2022 · Kuala Lumpur, MY',
    role: 'Associate QA Engineer: Compatibility Testing',
    blurb:
      "Malaysia's first digital Islamic banking platform. Ran compatibility testing across 15+ device and OS combinations ahead of release.",
    highlights: [
      { value: '15+', label: 'Device & OS combinations' },
      { value: '30%', label: 'Fewer open compatibility defects' },
    ],
    stack: ['Android Studio', 'Chucker', 'Compatibility Testing'],
    sections: {
      overview:
        'AEON DigiBank is Malaysia’s first digital Islamic banking platform, offering Shariah-compliant personal and business solutions. I performed manual compatibility testing on the Android mobile banking app in the run-up to release.',
      modules: [
        { name: 'Authentication', detail: 'Biometric and PIN login flows.' },
        { name: 'Savings Goals', detail: 'Goal creation and tracking features.' },
        { name: 'Account Management', detail: 'Account overview and management journeys.' },
        { name: 'Bill Payments', detail: 'Bill payment flows within the banking app.' },
      ],
      manual: [
        'Performed manual compatibility testing across 15+ device and OS combinations.',
        'Covered biometric/PIN login, savings goals, account management and bill payments.',
        'Inspected network traffic with Chucker to attach concrete evidence to defect reports.',
        'Reported and tracked defects through resolution ahead of release.',
      ],
      tools: ['Chucker', 'Android Studio'],
      results: [
        'Reduced open compatibility defects by 30% before release.',
        'Produced a device/OS coverage matrix used as the compatibility baseline for the release.',
      ],
    },
  },
  {
    slug: 'freelance-saas',
    name: 'Independent QA Engagements',
    client: 'Upwork: 6 client products',
    clientUrl: 'https://www.upwork.com/freelancers/QanitaBokhariOfficial',
    domain: 'SaaS, Healthcare & Developer Tooling',
    platform: 'Web & API',
    period: '01/2020 - 09/2021 · Worldwide',
    role: 'Freelance QA Engineer',
    blurb:
      'Six early-stage SaaS, healthcare and developer-tooling products. Built manual and Playwright automation practices from zero, and cut CI run-times in half.',
    highlights: [
      { value: '6', label: 'Client products' },
      { value: '40%', label: 'Less manual testing time per client' },
      { value: '50%', label: 'Faster CI/CD run-times' },
    ],
    stack: ['Playwright', 'TypeScript', 'Pytest', 'GitHub Actions', 'K6'],
    sections: {
      overview:
        'Across 6 early-stage SaaS, healthcare and developer-tooling products, I built manual and automation QA practices from the ground up. In several cases this was the first structured testing those teams had.',
      modules: [
        { name: 'Offline-first architectures', detail: 'Products relying on local persistence and later synchronisation.' },
        { name: 'RBAC architectures', detail: 'Role-based permission models requiring per-role verification.' },
      ],
      manual: [
        'Executed E2E, smoke and regression testing at 100+ test cases per cycle.',
        'Covered offline-first and RBAC architectures where behaviour differs by role and by connectivity state.',
      ],
      automation: [
        'Built ground-up Playwright automation frameworks in TypeScript using the Page Object Model, including API-level coverage.',
        'Reduced manual testing time by 40% per client.',
      ],
      architecture: [
        'Playwright + TypeScript frameworks structured on the Page Object Model, with API helpers alongside UI page objects so a test can set up state through the API and assert through the UI.',
        'Suites wired into GitHub Actions as the default execution environment.',
      ],
      api: [
        'REST API testing with Postman and Swagger as contract reference.',
        'Database verification across MongoDB, PostgreSQL and SQLite.',
      ],
      performance: [
        'K6 load testing as part of the pre-release checks for each engagement.',
      ],
      tools: ['Playwright', 'TypeScript', 'Selenium', 'Pytest', 'Postman', 'Swagger', 'MongoDB', 'PostgreSQL', 'SQLite', 'GitHub Actions', 'K6', 'Jira', 'Notion', 'Plane'],
      results: [
        'Reduced manual testing time by 40% per client.',
        'Cut GitHub Actions CI/CD run-times by 50%.',
        'Caught roughly 15 pre-release defects per engagement through API, database and load testing.',
        'Delivered end-to-end QA artifacts (test plans, defect logs and release-readiness reports) across all 6 engagements.',
      ],
    },
  },
]

export const sectionMeta = [
  { key: 'overview', label: 'Overview' },
  { key: 'modules', label: 'Modules & Features' },
  { key: 'manual', label: 'Manual Testing' },
  { key: 'automation', label: 'Automation Testing' },
  { key: 'architecture', label: 'Code & Framework Architecture' },
  { key: 'api', label: 'API Testing' },
  { key: 'performance', label: 'Performance Testing' },
  { key: 'security', label: 'Security Testing' },
  { key: 'tools', label: 'Tools & Technologies' },
  { key: 'results', label: 'Results & Deliverables' },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
