import {
  Atom,
  Bell,
  Blocks,
  Boxes,
  Coffee,
  CreditCard,
  Database,
  GraduationCap,
  KeyRound,
  Landmark,
  MapPin,
  Radio,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Server,
  Workflow,
} from 'lucide-react'
import type { Project } from './types'

/* PROJECT CONTENT: edit freely. Only facts you can stand behind should stay here. */
export const projects: Project[] = [
  /* ───────── OneMeal ───────── */
  {
    slug: 'onemeal',
    kind: 'flutter',
    name: 'OneMeal',
    category: 'Food Delivery & Homemade Meal Marketplace',
    tagline: 'Homemade meals from nearby kitchens, one tap away.',
    description:
      'OneMeal is a food-tech platform connecting customers with nearby home chefs and kitchens, making homemade meals accessible through a convenient mobile experience. The platform ships as separate Customer and Business applications.',
    tech: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'Google Maps', 'Cashfree', 'MSG91', 'Git'],
    responsibilities: [
      'Customer & Business app UI',
      'REST API integration',
      'Auth & Google Sign-In',
      'Payments & wallet',
      'Order tracking',
      'Push notifications',
    ],
    status: 'Customer + Business apps',
    role: 'Flutter Developer',
    coverIcons: [Smartphone, MapPin, CreditCard, Bell],
    accent: 'orange',
    intro: [
      'OneMeal connects customers with nearby home chefs and kitchens so that homemade food becomes a convenient, everyday option rather than something you have to know someone for.',
      'The platform is made of two Flutter applications: a Customer application for discovering and ordering meals, and a Business application used by kitchens to run their operations.',
    ],
    problem: [
      'Homemade food is hard to discover and order reliably. Home chefs and small kitchens usually lack the tooling to publish menus, accept and manage orders, coordinate delivery and receive payouts.',
      'Customers, in turn, need a trustworthy way to browse nearby kitchens, pay securely, and see exactly where their order is.',
    ],
    solution: [
      'A two-sided mobile platform. Customers browse meals, order daily meals or shop in OneStore, pay through a wallet, and follow the order to the door.',
      'Kitchens get their own Business application to manage their profile, menus, orders and riders, with an approval workflow that controls which chefs and kitchens go live.',
    ],
    architecture: [
      { label: 'Customer App', detail: 'Flutter · discovery, ordering, wallet, tracking', kind: 'client' },
      { label: 'Business App', detail: 'Flutter · kitchen, menu, orders, riders', kind: 'client' },
      { label: 'REST APIs', detail: 'Platform backend consumed by both apps', kind: 'api' },
      { label: 'Firebase', detail: 'Push notifications', kind: 'service' },
      { label: 'Google Sign-In', detail: 'Social authentication', kind: 'service' },
      { label: 'Cashfree', detail: 'Wallet top-ups', kind: 'service' },
      { label: 'MSG91', detail: 'OTP delivery', kind: 'service' },
      { label: 'Google Maps', detail: 'Location & tracking', kind: 'service' },
    ],
    architectureNote:
      'High-level view. Both Flutter apps talk to the platform through REST APIs and integrate third-party SDKs for sign-in, payments, OTP, maps and notifications.',
    featureGroups: [
      {
        heading: 'Customer application',
        icon: Smartphone,
        items: [
          'User registration and authentication',
          'Google Sign-In integration',
          'OTP-based authentication',
          'Meal discovery and browsing',
          'Daily meal ordering',
          'OneStore shopping experience',
          'Cart and saved addresses',
          'Order history',
          'Cashfree wallet top-up integration',
          'Order tracking and delivery status',
        ],
      },
      {
        heading: 'Business application',
        icon: Boxes,
        items: [
          'Kitchen profile management',
          'Chef and kitchen approval workflows',
          'Menu and meal management',
          'Dish bank and menu calendar',
          'Order management',
          'Rider tracking',
          'Payout-related functionality',
          'Kitchen operational workflows',
        ],
      },
    ],
    platformScope: [
      'Everything listed above describes the overall OneMeal platform. It is a team product that also includes backend services and operations that are outside my work.',
    ],
    contributions: [
      'Flutter mobile application development',
      'Customer and Business application UI implementation',
      'REST API integration',
      'Authentication and Google Sign-In',
      'Third-party SDK integration',
      'Payment and wallet integration',
      'Order tracking functionality',
      'Push notification integration',
      'Debugging and application optimization',
      'Production and staging build management',
    ],
    contributionNote:
      'My contributions are the Flutter application layer and the integrations listed here, not the backend services or the full platform.',
    implementation: [
      {
        title: 'Two apps, one design language',
        body: 'The Customer and Business apps are separate Flutter applications. Shared UI patterns, such as cards, lists, forms and status chips, are built as reusable widgets so screens stay consistent and quick to build.',
      },
      {
        title: 'REST API integration',
        body: 'Screens consume the platform’s REST APIs. Responses are parsed into typed Dart models, and network, validation and session errors are handled so the UI can show a clear message and a way to retry.',
      },
      {
        title: 'Authentication',
        body: 'Sign-in supports Google Sign-In and OTP-based authentication, with OTP delivery through MSG91. Session state decides which screens a user can reach.',
      },
      {
        title: 'Wallet & payments',
        body: 'Wallet top-ups are integrated with the Cashfree SDK. The flow handles the payment result and refreshes the wallet state accordingly.',
      },
      {
        title: 'Order tracking & notifications',
        body: 'Order status and delivery progress are surfaced in the Customer app, with Google Maps for location context and Firebase for push notifications about order updates.',
      },
      {
        title: 'Build management',
        body: 'Separate staging and production builds keep testing safe, so new work can be verified before it reaches real users.',
      },
    ],
    challenges: [
      {
        challenge: 'Handling payment results reliably',
        solution:
          'Treat the SDK callback as one signal, then confirm and refresh the wallet state from the API so the UI reflects the true balance.',
      },
      {
        challenge: 'Keeping order status accurate in the UI',
        solution:
          'Drive the tracking screen from a single order-state model, updated by API responses and push notifications.',
      },
      {
        challenge: 'Two apps, many roles and approval states',
        solution:
          'Model roles and approval states explicitly so the Business app shows only what each kitchen is allowed to do.',
      },
      {
        challenge: 'Safe releases across environments',
        solution:
          'Keep staging and production configuration separate so each build points at the right services.',
      },
    ],
    draftNotes: true,
    screens: [
      { caption: '1 · Splash screen', image: '/screens/onemeal-1-splash.png' },
      { caption: '2 · Business app · Home dashboard', image: '/screens/onemeal-2-home.png' },
      { caption: '3 · Customer app · Welcome flow', image: '/screens/onemeal-3-welcome.png' },
      { caption: '4 · Customer app · Live delivery tracking', image: '/screens/onemeal-4-tracking.png' },
      { caption: '5 · Customer app · OneStore orders', image: '/screens/onemeal-5-orders.png' },
    ],
    lessons: [
      'Designing for two user roles forces clearer boundaries between shared and role-specific code.',
      'Third-party SDKs are only as reliable as the error handling you wrap around them.',
      'Real-time features like order tracking depend on a single, trustworthy source of state.',
      'Separating staging and production early saves a lot of release-day stress.',
    ],
  },

  /* ───────── Montessori Minds ───────── */
  {
    slug: 'montessori-minds',
    kind: 'flutter',
    name: 'Montessori Minds',
    category: 'Educational Mobile Application',
    tagline: 'Learning, attendance and communication for early-childhood schools.',
    description:
      'An educational platform for early-childhood institutions, teachers and parents, supporting learning activities, student progress tracking, communication and educational workflows.',
    tech: ['Flutter', 'FlutterFlow', 'Dart', 'Firebase', 'REST APIs', 'Google Maps', 'Google ML Kit', 'Razorpay'],
    responsibilities: [
      'Flutter & FlutterFlow UI',
      'Offline storage & sync',
      'Custom FlutterFlow actions',
      'Notifications',
      'Device monitoring',
      'Testing & optimization',
    ],
    status: 'Education platform',
    role: 'Flutter Developer',
    coverIcons: [GraduationCap, MapPin, Database, CreditCard],
    accent: 'green',
    intro: [
      'Montessori Minds is an educational platform designed for early-childhood institutions, teachers and parents.',
      'The application supports learning activities, student progress tracking, communication and the enrollment and reporting workflows around them.',
    ],
    problem: [
      'Early-childhood institutions juggle learning activities, enrollment, attendance, parent communication and fee payments, often across disconnected tools.',
      'Staff also work in places where connectivity is unreliable, so the app has to keep working when the network does not.',
    ],
    solution: [
      'One mobile product that brings learning activities, progress tracking, enrollment, geolocation-based attendance, notifications, reports and payments together.',
      'Offline storage with synchronization keeps data safe when the connection drops and reconciles it when it returns.',
    ],
    architecture: [
      { label: 'Flutter / FlutterFlow App', detail: 'UI, workflows, custom actions', kind: 'client' },
      { label: 'Local Storage', detail: 'Offline data & sync queue', kind: 'data' },
      { label: 'REST APIs', detail: 'Enrollment, activities, reports', kind: 'api' },
      { label: 'Firebase', detail: 'Authentication & push notifications', kind: 'service' },
      { label: 'Google Maps', detail: 'Geolocation & geofencing', kind: 'service' },
      { label: 'Google ML Kit', detail: 'Text recognition & media', kind: 'service' },
      { label: 'Razorpay', detail: 'Payments', kind: 'service' },
    ],
    architectureNote:
      'High-level view. The app reads and writes through local storage first and synchronizes with the REST APIs when connectivity allows.',
    featureGroups: [
      {
        heading: 'Learning & people',
        icon: Smartphone,
        items: [
          'Learning activities and progress tracking',
          'Student enrollment workflows',
          'Reports and analytics',
          'Firebase authentication',
          'Push notifications',
        ],
      },
      {
        heading: 'Location, devices & media',
        icon: MapPin,
        items: [
          'Google Maps integration',
          'Geolocation and geofencing-based attendance',
          'Device monitoring',
          'Google ML Kit text recognition and media processing',
        ],
      },
      {
        heading: 'Data & payments',
        icon: Database,
        items: ['Offline data storage and synchronization', 'Razorpay payment integration'],
      },
    ],
    platformScope: [
      'The list above describes the overall product. My own work is listed under “My contributions”.',
    ],
    contributions: [
      'Flutter and FlutterFlow UI development',
      'Responsive UI implementation',
      'Reusable components',
      'REST API integration',
      'Enrollment and activity workflows',
      'Offline storage and synchronization',
      'Authentication',
      'Custom FlutterFlow actions and functions',
      'Notifications',
      'Background and device monitoring',
      'Testing, debugging and optimization',
    ],
    implementation: [
      {
        title: 'FlutterFlow plus hand-written Dart',
        body: 'Screens are built with FlutterFlow and Flutter, extended with custom FlutterFlow actions and functions where the visual builder is not enough.',
      },
      {
        title: 'Responsive, reusable UI',
        body: 'Layouts adapt across device sizes, built from reusable components shared between activity, enrollment and reporting screens.',
      },
      {
        title: 'Offline storage & synchronization',
        body: 'Data is stored locally so users can keep working offline, then synchronized with the backend when a connection is available.',
      },
      {
        title: 'Geofencing-based attendance',
        body: 'Google Maps and device location are used to recognise whether a person is within the expected area for attendance.',
      },
      {
        title: 'Notifications & device monitoring',
        body: 'Firebase push notifications keep users informed, while background monitoring handles device-level checks.',
      },
      {
        title: 'ML Kit & payments',
        body: 'Google ML Kit supports text recognition and media processing, and Razorpay handles payments.',
      },
    ],
    challenges: [
      {
        challenge: 'Working reliably without a connection',
        solution:
          'Write to local storage first and synchronize in the background, so the UI never blocks on the network.',
      },
      {
        challenge: 'Going beyond what the visual builder offers',
        solution:
          'Add custom FlutterFlow actions and functions in Dart for logic the builder cannot express.',
      },
      {
        challenge: 'Location-based attendance accuracy',
        solution:
          'Combine geolocation with geofencing rules and handle permission and location-service states explicitly.',
      },
      {
        challenge: 'Background work and device state',
        solution:
          'Handle app lifecycle changes carefully so monitoring and notifications behave consistently.',
      },
    ],
    draftNotes: true,
    screens: [
      { caption: '1 · Splash screen', image: '/screens/montessori-1-splash.png', bare: true },
      { caption: '2 · Account & settings', image: '/screens/montessori-2-account.png', bare: true },
      { caption: '3 · Plans & pricing', image: '/screens/montessori-3-plans.png' },
      { caption: '4 · Offline downloads', image: '/screens/montessori-4-offline.png', bare: true },
      { caption: '5 · Notifications', image: '/screens/montessori-5-notifications.png', bare: true },
      { caption: '6 · My students', image: '/screens/montessori-6-students.png', bare: true },
    ],
    lessons: [
      'Offline-first thinking changes how you design every screen and every API call.',
      'Low-code tools are most powerful when paired with well-written custom code.',
      'Permissions, background execution and lifecycle events deserve as much testing as the visible UI.',
    ],
  },

  /* ───────── ABCD ───────── */
  {
    slug: 'abcd-aditya-birla-capital-digital',
    kind: 'fullstack',
    name: 'ABCD · Aditya Birla Capital Digital',
    category: 'Digital Financial Services Platform · Java Backend',
    tagline: 'Loans, insurance and wealth services on one digital platform.',
    description:
      'A digital financial services platform that lets users access multiple financial products such as loans, insurance and wealth management, with seamless onboarding, digital KYC and instant loan processing for retail and corporate customers.',
    tech: ['Java', 'Spring Boot', 'ReactJS', 'Microservices', 'Spring JPA', 'Spring Security', 'REST APIs', 'AWS (S3, EC2)', 'PostgreSQL', 'Kafka'],
    responsibilities: [
      'Loan, onboarding & account microservices',
      'RESTful APIs',
      'KYC, credit-scoring & payment integrations',
      'PostgreSQL schema design',
    ],
    status: 'Team of 12',
    role: 'Backend Developer (Java)',
    coverStyle: 'backend',
    facts: [
      { label: 'Team size', value: '12' },
      { label: 'Project management', value: 'JIRA' },
      { label: 'Platforms served', value: 'Android and iOS users' },
    ],
    coverIcons: [Landmark, ShieldCheck, Server, KeyRound],
    accent: 'navy',
    intro: [
      'ABCD (Aditya Birla Capital Digital) is a comprehensive digital financial services platform that enables users to access multiple financial products such as loans, insurance and wealth management services.',
      'The platform provides seamless onboarding, digital KYC and instant loan processing for retail and corporate customers, and supports Android and iOS users.',
    ],
    problem: [
      'Financial products are traditionally slow to access: paperwork-heavy onboarding, manual verification and long loan turnaround times.',
      'A platform serving both customers and banking institutions has to stay reliable, secure and performant while handling large volumes of financial transactions.',
    ],
    solution: [
      'A microservices-based platform with dedicated services for onboarding, loan processing and account management, exposing REST APIs to the frontends and to third-party integrations.',
      'Third-party services handle KYC verification, credit scoring and payment gateway processing, so verification and disbursal can happen digitally.',
    ],
    architecture: [
      { label: 'Web & mobile clients', detail: 'ReactJS frontend · Android and iOS users', kind: 'client' },
      { label: 'Spring Boot microservices', detail: 'Loans · onboarding · accounts', kind: 'api' },
      { label: 'Kafka', detail: 'Inter-service messaging', kind: 'service' },
      { label: 'PostgreSQL', detail: 'Transactions & user data', kind: 'data' },
      { label: 'KYC / credit scoring / payments', detail: 'Third-party integrations', kind: 'service' },
      { label: 'AWS', detail: 'S3 and EC2', kind: 'service' },
    ],
    architectureNote:
      'High-level view built from the project’s technology stack. Spring Security protects the services, and Spring JPA connects them to PostgreSQL.',
    featureGroups: [
      {
        heading: 'Customer journeys',
        icon: Landmark,
        items: ['Seamless onboarding', 'Digital KYC', 'Instant loan processing', 'Loans, insurance and wealth management access'],
      },
      {
        heading: 'Platform qualities',
        icon: ShieldCheck,
        items: ['Scalability for large transaction volumes', 'Security and performance focus', 'Reliable service for customers and banking institutions', 'Android and iOS support'],
      },
    ],
    platformScope: [
      'ABCD is a large product built by a team of 12. The features above describe the platform; my own work is listed under “My contributions”.',
    ],
    contributions: [
      'Developed and maintained backend microservices for loan processing, user onboarding and account management modules',
      'Designed and exposed RESTful APIs for frontend consumption and third-party integrations',
      'Integrated third-party services for KYC verification, credit scoring and payment gateway processing',
      'Designed and optimized PostgreSQL database schemas for financial transactions and user data',
      'Collaborated with QA, DevOps and frontend developers to ensure smooth releases',
    ],
    contributionNote: 'Backend work on a Java and React platform, separate from my Flutter specialization.',
    implementation: [
      { title: 'Microservices on Spring Boot', body: 'Loan processing, onboarding and account management are separate backend services built with Java and Spring Boot, using Spring JPA for persistence and Spring Security for protection.' },
      { title: 'APIs for frontends and partners', body: 'Each service exposes RESTful APIs consumed by the frontend and by third-party integrations.' },
      { title: 'Third-party integrations', body: 'KYC verification, credit scoring and payment gateway processing are integrated as external services.' },
      { title: 'Data design', body: 'PostgreSQL schemas for financial transactions and user data were designed and optimized.' },
      { title: 'Release collaboration', body: 'Work was coordinated with QA, DevOps and frontend developers through JIRA to keep releases smooth.' },
    ],
    challenges: [],
    draftNotes: true,
    screens: [],
    lessons: [
      'Financial workloads reward careful schema design and clear service boundaries.',
      'Third-party verification and payment services need defensive integration code.',
      'Smooth releases are a team skill: QA, DevOps and frontend alignment matters as much as the code.',
    ],
  },

  /* ───────── Redbull Sigma Telecom ───────── */
  {
    slug: 'redbull-sigma-telecom',
    kind: 'fullstack',
    name: 'Redbull Sigma Telecom',
    category: 'Telecom Operations Platform · Java',
    tagline: 'Subscriber, plan and billing services for mobile network operators.',
    description:
      'A telecom solution for the efficient management of mobile network operations and services, covering customer onboarding, plan management, billing and customer support.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'JPA', 'PostgreSQL', 'AWS Microservices'],
    responsibilities: [
      'RESTful APIs between microservices',
      'Billing, user & provisioning services',
      'Unit & integration testing',
      'Code reviews',
    ],
    status: 'Team of 10',
    role: 'Backend Developer (Java)',
    coverStyle: 'backend',
    facts: [
      { label: 'Team size', value: '10' },
      { label: 'Project management', value: 'JIRA' },
    ],
    coverIcons: [Radio, Server, Database, Workflow],
    accent: 'orange',
    intro: [
      'Redbull Sigma Telecom is a telecom solution developed for the efficient management of mobile network operations and services.',
      'It addresses the challenges telecom companies face in managing subscriber data, network performance and service quality.',
    ],
    problem: [
      'Telecom operators must manage large volumes of subscriber data while keeping network performance and service quality high.',
      'Onboarding, plan management, billing and support are usually handled in separate systems that are hard to keep consistent.',
    ],
    solution: [
      'A microservices platform where operators manage customer onboarding, plan management, billing and customer support, with services communicating through RESTful APIs.',
    ],
    architecture: [
      { label: 'Front-end', detail: 'UI integrated with backend services', kind: 'client' },
      { label: 'Spring Boot microservices', detail: 'Billing · user management · service provisioning', kind: 'api' },
      { label: 'PostgreSQL', detail: 'Persistence via JPA', kind: 'data' },
      { label: 'AWS', detail: 'Microservices hosting', kind: 'service' },
    ],
    architectureNote: 'High-level view from the project’s technology stack and responsibilities.',
    featureGroups: [
      {
        heading: 'Operator capabilities',
        icon: Radio,
        items: ['Customer onboarding', 'Plan management', 'Billing', 'Customer support', 'Subscriber data and service quality management'],
      },
    ],
    platformScope: ['The capabilities above describe the overall platform built by a team of 10.'],
    contributions: [
      'Designed and developed RESTful APIs for communication between microservices',
      'Wrote well-structured, reusable and maintainable code to improve system performance',
      'Implemented Spring Boot microservices for billing, user management and service provisioning',
      'Performed unit testing, integration testing and performance optimization of backend services',
      'Collaborated with front-end developers to integrate the UI with backend services',
      'Conducted code reviews, and supported bug fixes, feature updates and system optimization',
    ],
    contributionNote: 'Backend-focused Java work, separate from my Flutter specialization.',
    implementation: [
      { title: 'Service-to-service APIs', body: 'Microservices communicate through RESTful APIs designed for clarity and reuse.' },
      { title: 'Telecom domain services', body: 'Spring Boot services cover billing, user management and service provisioning, persisted with JPA and PostgreSQL.' },
      { title: 'Quality practices', body: 'Unit and integration tests, performance optimization and code reviews keep the backend dependable.' },
      { title: 'Frontend integration', body: 'Backend contracts were agreed with front-end developers so the UI connects cleanly to the services.' },
    ],
    challenges: [],
    draftNotes: true,
    screens: [],
    lessons: [
      'Well-defined API contracts between services make teams faster, not slower.',
      'Code reviews and integration tests catch the issues unit tests miss.',
    ],
  },

  /* ───────── Grabcery ───────── */
  {
    slug: 'grabcery',
    kind: 'fullstack',
    name: 'Grabcery',
    category: 'Online Grocery Platform · React & Java',
    tagline: 'Quick-delivery grocery shopping with four role-based panels.',
    description:
      'An online grocery destination from Wrinkle-IT that aims to redefine online grocery shopping in India with quick delivery and flexibility, including the ability to customize items during an order.',
    tech: ['ReactJS', 'Spring Boot', 'Microservices', 'Spring JPA', 'MySQL'],
    responsibilities: [
      'RESTful endpoints',
      'Testable, well-designed code',
      'Analysis, testing & debugging',
      'Release preparation',
    ],
    status: 'Team of 6',
    role: 'Java Full Stack Developer',
    facts: [
      { label: 'Team size', value: '6' },
      { label: 'Project management', value: 'JIRA' },
      { label: 'Built for', value: 'Wrinkle-IT' },
    ],
    coverIcons: [ShoppingCart, Atom, Coffee, Blocks],
    accent: 'green',
    intro: [
      'Grabcery is an online grocery destination from Wrinkle-IT, a B2C market solution provider registered under the Ministry of Corporate Affairs.',
      'It was founded to redefine India’s online grocery shopping experience, giving busy urban shoppers a quick-delivery grocery solution.',
    ],
    problem: [
      'Busy urban shoppers want groceries quickly and exactly as they need them, including the ability to change items after ordering.',
      'Serving this needs several kinds of users, shoppers, vendors, administrators and delivery staff, each with their own tasks.',
    ],
    solution: [
      'A platform with four panels: customer, vendor, admin and delivery personnel, each accommodating the tasks of its users, with flexibility for customers to customize items during an order.',
    ],
    architecture: [
      { label: 'React panels', detail: 'Customer · vendor · admin · delivery', kind: 'client' },
      { label: 'Spring Boot microservices', detail: 'RESTful endpoints', kind: 'api' },
      { label: 'Spring JPA', detail: 'Persistence layer', kind: 'service' },
      { label: 'MySQL', detail: 'Relational data', kind: 'data' },
    ],
    architectureNote: 'High-level view from the project’s technology stack.',
    featureGroups: [
      {
        heading: 'Role-based panels',
        icon: Blocks,
        items: ['Customer panel', 'Vendor panel', 'Admin panel', 'Delivery personnel panel'],
      },
      {
        heading: 'Shopping experience',
        icon: ShoppingCart,
        items: ['Quick-delivery grocery ordering', 'Customize items at any time during an order'],
      },
    ],
    platformScope: ['The features above describe the overall platform built by a team of 6.'],
    contributions: [
      'Development of RESTful endpoints',
      'Writing well-designed, efficient and testable code',
      'Software analysis, programming, testing and debugging',
      'Ensuring designs comply with specifications',
      'Preparing and producing releases of software components',
      'Supporting continuous improvement',
    ],
    contributionNote: 'Backend-focused work on a React and Java project, separate from my Flutter specialization.',
    implementation: [
      { title: 'REST endpoints', body: 'Spring Boot microservices expose RESTful endpoints used by the four panels.' },
      { title: 'Persistence', body: 'Spring JPA maps the domain to a MySQL database.' },
      { title: 'Quality & releases', body: 'Code was analysed, tested and debugged, then packaged into releases of software components.' },
    ],
    challenges: [],
    draftNotes: true,
    screenDevice: 'laptop',
    screens: [
      { caption: '1 · Web app · Product listing & filters', image: '/screens/grabcery-1-products.jpg' },
      { caption: '2 · Web app · Product detail', image: '/screens/grabcery-2-product-detail.jpg' },
      { caption: '3 · Web app · Recommendations & trust badges', image: '/screens/grabcery-3-recommendations.jpg' },
      { caption: '4 · Web app · Sign in & create account', image: '/screens/grabcery-4-signin.jpg' },
      { caption: '5 · Web app · Checkout & order summary', image: '/screens/grabcery-5-checkout.jpg' },
    ],
    lessons: [
      'Designing for several user roles early keeps APIs clean as a product grows.',
      'Specifications and testable code make hand-offs between panels smoother.',
    ],
  },
]

