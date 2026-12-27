// Project content, checked against each repository's code and commit history.
// To add a project, add an entry here with its images in src/assets/projects/.
// `contribution` and `change` are optional. Leave them out rather than guessing.

export const projects = [
  {
    slug: 'poppinflea',
    title: 'Poppin',
    published: true,
    summary:
      'The website and organiser dashboard for a flea market brand in Patna, rebuilt for its Winter Carnival 2026 with UPI bookings, vendor management and staff logins.',
    meta: 'Freelance, solo developer, live since December 2025',
    role: 'Solo developer',
    date: 'December 2025 to December 2026',
    stack: ['Next.js', 'React', 'Google Sheets API', 'Cloudinary', 'Nodemailer', 'CSS Modules'],
    image: { name: 'poppin', alt: 'Poppin homepage after the Winter Carnival 2026, with festive photos and an after-party booking button', height: 900 },
    gallery: [
      { name: 'poppin-carnival', alt: 'Winter Carnival 2026 event page with dates, timings and venue', height: 900 },
      { name: 'poppin-after-party', alt: 'After Party booking page with red curtain artwork and early bird price', height: 900 },
    ],
    links: { live: 'https://www.poppinflea.in/', code: 'https://github.com/aaryan-codes56/poppin-flea' },
    problem:
      'The first version only took table bookings for one event in December 2025. A year later the organisers also needed stall enquiries, workshop and party bookings, and one place to run it all, while keeping their data in Google Sheets.',
    what:
      'Visitors see the event and line-up, register for workshops and book the after party by UPI. Organisers check payments, move vendors from first enquiry to confirmed, publish brand pages and post announcements from a private dashboard.',
    contribution:
      'I designed and built both versions alone: the public site, API routes, Google Sheets storage, emails, admin dashboard and tests. I also ran branding and social media for the first event.',
    trace: [
      { label: 'Upload proof', code: 'POST /api/after-party/upload', detail: 'The payment screenshot is resized in the browser, limited to JPG, PNG or WebP under 4 MB, and stored under a signed upload ID.' },
      { label: 'Validate', code: 'POST /api/after-party/book', detail: 'The server checks the night, guests and UPI transaction ID again. Rate limits and a hidden field keep out repeated requests and bots.' },
      { label: 'Stop duplicates', code: 'r.utr === values.utr', detail: 'Submitting twice returns the first booking. A transaction ID already used for another booking or workshop is refused.' },
      { label: 'Store', code: "store.insert('afterPartyBookings')", detail: 'The booking gets a reference and its own row in Google Sheets, marked Pending verification. Guest and organiser both get an email.' },
      { label: 'Confirm', code: 'withAdmin(handler)', detail: 'Staff compare the payment behind a signed session. Confirming, or marking the payment as not found, emails the guest.' },
    ],
    features: [
      'Bookings for stalls, tables, workshops and the after party, each with a reference number and email',
      'Vendor pipeline from new enquiry to confirmed, with notes, follow-up dates and CSV export',
      'Private upload links where vendors send logos and photos, reviewed and published in one step',
      'Separate admin and staff logins, with every admin route checked on the server',
      'Switches to close bookings, and a homepage that changes before, during and after the event',
    ],
    challenges: [
      { title: 'Payments without a payment gateway', body: 'Guests pay by UPI directly, so the site has to make manual checks reliable. Each transaction ID works once across every booking type, and a screenshot is required.' },
      { title: 'Two bookings at the same moment', body: 'Google Sheets has no transactions. Table bookings queue the capacity check and the save together, so two requests on the same server cannot overfill a slot.' },
      { title: 'Protecting guest details', body: 'The rebuild moved login to the server: scrypt password hashes, signed HttpOnly cookies that expire after eight hours, and a check on every admin route.' },
    ],
    change:
      'Rate limits and booking locks live in the memory of each server instance. A shared store such as Redis, or a real database, would make them hold across instances.',
  },
  {
    slug: 'rexai',
    title: 'RexAI',
    published: true,
    summary:
      'A career guidance platform with AI-generated courses, industry interview practice and a resume builder.',
    meta: 'Solo project, live, November 2025 to January 2026',
    role: 'Solo developer',
    date: 'November 2025 to January 2026',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT'],
    image: { name: 'rexai', alt: 'RexAI landing page introducing the AI career coach', height: 900 },
    links: { live: 'https://rexxai.netlify.app/', code: 'https://github.com/aaryan-codes56/rex-ai' },
    problem:
      'Career advice and course lists are generic. People preparing for a role in a specific industry need practice and learning material aimed at that industry.',
    what:
      'After signing in and setting an industry, users get generated courses, ten-question interview quizzes with explanations, salary and trend insights, and resumes they can save and edit.',
    contribution:
      'I built the full stack: the Express API, MongoDB models, JWT auth, Gemini integration and all React screens.',
    trace: [
      { label: 'Wake server', code: 'wakeUpBackend()', detail: 'The free-tier API sleeps. The app pings it on load and tells the user when a cold start is taking a while.' },
      { label: 'Authenticate', code: 'authMiddleware', detail: 'JWT bearer tokens are verified and the user is loaded on every protected route. Passwords use bcrypt.' },
      { label: 'Generate', code: 'POST /api/interview/generate', detail: 'Gemini gets a prompt built from the user\'s industry and skills and is told to return JSON only.' },
      { label: 'Validate', code: 'JSON.parse', detail: 'The reply is sliced to its outermost JSON and its shape is checked before use. If that fails, curated fallback content is served.' },
      { label: 'Store', code: 'Course.insertMany', detail: 'Courses generated for a new category are saved, so later requests read from MongoDB instead of calling the model again.' },
    ],
    features: [
      'AI course generation for each industry',
      'Interview quizzes with answers and explanations',
      'Salary and market insights by role',
      'Resume builder with saved versions',
    ],
    challenges: [
      { title: 'Treating model output as untrusted input', body: 'Models wrap JSON in prose or return a partial shape. Every AI route extracts, parses and validates the response and has a fallback, so a bad reply never breaks the screen.' },
      { title: 'A sleeping backend', body: 'Render free instances take up to a minute to start. An early wake-up call, a two-minute abort and a clear status message keep the first request from looking broken.' },
    ],
    change:
      'Prompt building is repeated across routes. A shared service with schema validation would remove that duplication.',
  },
  {
    slug: 'branch-prediction',
    title: 'Dynamic Branch Prediction Unit',
    published: true,
    summary:
      'A branch predictor written in Verilog and built into a five-stage RISC-V pipeline, where the 2-bit version runs 1.22 times faster than always guessing not taken.',
    meta: 'Team of five, coordinator, November 2026',
    role: 'Coordination, architecture, integration and CPU pipeline',
    date: 'November 2026',
    stack: ['Verilog', 'Python', 'Icarus Verilog', 'Yosys', 'GTKWave'],
    image: { name: 'branch-prediction', alt: 'Diagram of the five-stage RV32I pipeline with the prediction unit, above a chart of measured CPI for eight programs', height: 900 },
    gallery: [{ name: 'branch-prediction-cpi', alt: 'Bar chart comparing measured cycles per instruction for static, 1-bit and 2-bit prediction across eight programs', height: 900 }],
    links: {
      live: 'https://github.com/aaryan-codes56/dynamic-branch-prediction-unit/blob/main/reports/IEEE_Project_Report.pdf',
      code: 'https://github.com/aaryan-codes56/dynamic-branch-prediction-unit',
    },
    liveLabel: 'Read the report',
    demo: 'predictor',
    problem:
      'A pipelined processor has to fetch the next instruction before it knows which way a branch goes. Every wrong guess throws away work and costs two cycles in this design.',
    what:
      'The unit guesses the direction and target of each branch at fetch time, learns from the result and flushes the pipeline when it was wrong. Static, 1-bit and 2-bit predictors run the same programs, so their cost can be measured side by side.',
    contribution:
      'I coordinated the team and built the architecture, top-level integration, misprediction logic, synthesis flow and the RV32I pipeline, along with the assembler and reference simulator used to check it.',
    trace: [
      { label: 'Look up', code: 'branch_history_table.v', detail: 'At fetch, four bits of the program counter pick one of 16 entries. Each holds a 2-bit counter.' },
      { label: 'Predict', code: 'pred_next_pc', detail: 'If the counter says taken and the target buffer knows the address, fetch jumps there. Otherwise it continues at PC + 4.' },
      { label: 'Resolve', code: 'mispredict = pred_next_pc != actual_next_pc', detail: 'Two stages later the branch is computed for real and compared with the guess.' },
      { label: 'Flush', code: 'ex_correct_pc', detail: 'A wrong guess clears the two instructions behind the branch and restarts fetch at the correct address.' },
      { label: 'Learn', code: 'update_logic.v', detail: 'The counter moves one step towards the real outcome. One loop exit is not enough to change its mind.' },
    ],
    features: [
      'Static, 1-bit and 2-bit predictors selected with one parameter',
      'Five-stage RV32I pipeline with forwarding, load stalls and performance counters',
      'Ten self-checking testbenches, all passing',
      'Average CPI of 1.140 with the 2-bit predictor, against 1.395 for the static baseline',
      'Synthesised with Yosys for Xilinx 7-series, with no latches inferred',
    ],
    challenges: [
      { title: 'Trusting the results', body: 'Every program run is compared with a separate instruction-set simulator: registers, memory, instruction count and cycles. Twelve bugs were injected on purpose, and the tests caught all twelve.' },
      { title: 'Patterns that defeat the predictor', body: 'On the alternating-branch trace, both dynamic predictors scored 0 percent. On a trace where branches shared table entries, growing the table from 16 to 32 entries raised accuracy from 0 to 98.75 percent.' },
    ],
    change:
      'The processor covers a subset of RV32I and has no timing results yet. Next would be a gshare predictor, jumps with a return-address stack, and place and route on an FPGA.',
  },
  {
    slug: 'private-network',
    title: 'Private Network Platform',
    published: true,
    summary:
      'A private web service on four laptops and one Wi-Fi network, with its own DNS, HTTPS, load balancing and failover, and no cloud.',
    meta: 'Team of four, DNS and testing, October to November 2026',
    role: 'Primary DNS, test client and packet capture',
    date: 'October to November 2026',
    stack: ['dnsmasq', 'nginx', 'TLS 1.3', 'HTTP/2', 'Python', 'Bash', 'Wireshark'],
    image: { name: 'private-network', alt: 'Network diagram of four Macs with primary and backup DNS, primary and standby nginx, a firewall and two backends', height: 900 },
    gallery: [{ name: 'private-network-failover', alt: 'Terminal showing the primary DNS server stopped and the backup server answering the same query in 24 milliseconds', height: 848 }],
    links: {
      live: 'https://github.com/aaryan-codes56/cn-private-network-teamX/blob/main/docs/PHASE2_REPORT.pdf',
      code: 'https://github.com/aaryan-codes56/cn-private-network-teamX',
    },
    liveLabel: 'Read the report',
    problem:
      'Cloud platforms hide name servers, load balancers and failover behind a dashboard. We wanted to build each part ourselves, then break it and see what really happens.',
    what:
      'A client opens a private address. Our DNS resolves it, nginx ends the HTTPS connection and shares requests between two backends. Backup DNS and automatic retries cover failures, a firewall protects the backends, and a standby edge can take over.',
    contribution:
      'I ran the primary DNS server, including the 30-second record lifetime behind the cutover tests, and worked as the test client and on the Wireshark captures.',
    trace: [
      { label: 'Resolve', code: 'dnsmasq, UDP 53', detail: 'Mac 1 answers for app.team1.test. If it stops, the client asks the backup on Mac 4, which holds the same records.' },
      { label: 'Connect', code: 'TLS 1.3, HTTP/2', detail: 'nginx on Mac 2 completes the handshake with a certificate the clients trust, and handles encryption for both backends.' },
      { label: 'Balance', code: 'upstream backends', detail: 'Requests alternate between two Python servers. If one fails, nginx tries the other within the same request.' },
      { label: 'Isolate', code: 'pf anchor com.apple/team1', detail: 'A firewall on each backend accepts connections only from the edge. Direct attempts from a client time out.' },
      { label: 'Diagnose', code: 'scripts/diagnose.sh', detail: 'A script tests DNS, IP, TCP, TLS, HTTP and the backends in order, and stops at the first layer that fails.' },
    ],
    features: [
      'Primary and backup DNS with identical records',
      'HTTPS by name with a trusted certificate and no warnings',
      'More than 40 requests served with no client errors while one backend was down',
      'Standby edge reached 13 seconds after a DNS change',
      'Runbook, troubleshooting guide and screenshots for every test',
    ],
    challenges: [
      { title: 'Addresses that kept changing', body: 'The college network gave three laptops new IP addresses between sessions. DNS now listens on every interface, and one script updates every config when an address moves.' },
      { title: 'Two answers to the same question', body: 'The dig tool asks the server directly, while browsers use the system cache. After a record change the old address lasted 13 more seconds, within the 30-second limit.' },
    ],
    change:
      'The active edge is still a single point of failure, because moving to the standby needs a manual DNS change. A floating virtual IP would make that automatic.',
  },
  {
    slug: 'researchscope',
    title: 'ResearchScope AI',
    summary:
      'An agentic research assistant that turns a medical question into a sourced report, using classical NLP before any language model is involved.',
    meta: 'Team of four, backend and integration, 2026',
    role: 'Backend and integration',
    date: 'February to April 2026',
    stack: ['Python', 'LangGraph', 'Groq', 'Streamlit', 'NLTK', 'scikit-learn'],
    image: { name: 'researchscope', alt: 'ResearchScope AI application running on Streamlit', height: 900 },
    video: {
      name: 'researchscope',
      poster: 'researchscope-demo',
      width: 1440,
      height: 900,
      alt: 'ResearchScope AI finding medical sources on diabetes, extracting an article and listing its main topic',
      caption: 'A real run on my own machine: search, text extraction and topic analysis for a question on diabetes. The final step, the written report, is not shown.',
    },
    links: { code: 'https://github.com/AradhyaTiwari10/researchscope-nlp-healthcare' },
    problem:
      'Medical research is spread across many sources, and a language model on its own can produce confident summaries that are not anchored in any of them.',
    what:
      'Given a healthcare question, the agent finds and reads trusted articles, scores their sentences and topics statistically, then writes a structured report that can be exported as a PDF.',
    contribution: 'I worked on the backend and integration.',
    trace: [
      { label: 'Check scope', code: 'is_medical_query()', detail: 'A deterministic check confirms the question is medical. Anything else is rejected before any search runs.' },
      { label: 'Search', code: 'search_web()', detail: 'DuckDuckGo retrieval gathers source URLs for the question.' },
      { label: 'Extract', code: 'extract_multiple()', detail: 'Newspaper3k downloads each page and strips it to clean article text.' },
      { label: 'Analyse', code: 'process_articles()', detail: 'TF-IDF picks the most informative sentences, and LDA groups the sources into topics.' },
      { label: 'Report', code: 'llama-3.3-70b-versatile', detail: 'Groq writes the report section by section from the extracted summaries.' },
    ],
    features: [
      'LangGraph state machine with explicit nodes and edges',
      'Out-of-scope questions rejected deterministically',
      'Step-by-step mode that shows the pipeline as it runs',
      'PDF export of the finished report',
    ],
    challenges: [
      { title: 'Anchoring the model in evidence', body: 'The language model only sees sentences that classical NLP has already selected from the sources, which limits how far it can drift from them.' },
      { title: 'Keeping long reports detailed', body: 'Report generation is split into smaller prompts for each section, so no part gets squeezed out of a single long response.' },
    ],
  },
  {
    slug: 'uk-road-safety',
    title: 'UK Road Safety Analysis',
    summary:
      'Cleaning, statistical analysis and a Tableau dashboard of UK road accidents, covering severity, timing and speed-limit risk.',
    meta: 'Team project, report and presentation, 2026',
    role: 'Report and presentation',
    date: 'April 2026',
    stack: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Seaborn', 'Tableau'],
    image: { name: 'uk-road-safety', alt: 'UK Road Safety Tableau dashboard with accident totals, yearly trends and fatal rate by speed limit', height: 900 },
    links: {
      live: 'https://public.tableau.com/app/profile/dev.kothari/viz/UKAccidentAnalysis2_17774736712620/Dashboard1',
      code: 'https://github.com/Deepanshu-Nst/SectionE_G-4_UK-Road-Safety',
    },
    liveLabel: 'Open dashboard',
    problem:
      'Large volumes of accident data exist, but without structured analysis it is hard to see where serious accidents happen, why severity rises and where to intervene first.',
    what:
      'Raw accident records are cleaned and analysed in Python, tested statistically, and published as an interactive Tableau dashboard with KPIs and trends for decision-makers.',
    contribution: 'I worked on the report and presentation.',
    trace: [
      { label: 'Clean', code: 'Scripts/cleaning.ipynb', detail: 'Raw accident records are cleaned and standardised in Pandas.' },
      { label: 'Explore', code: 'Scripts/eda.ipynb', detail: 'Exploratory analysis looks at severity, time periods, weather, light and road conditions.' },
      { label: 'Test', code: 'Scripts/statistical_analysis.ipynb', detail: 'Statistical tests check which of those patterns hold up.' },
      { label: 'Prepare', code: 'UK_Accident_dashboard_ready.csv', detail: 'A separate processed file is shaped specifically for the dashboard.' },
      { label: 'Present', code: 'UK Accident Analysis.twbx', detail: 'Tableau shows accident totals, severity split and fatal rate by year and speed limit.' },
    ],
    features: [
      'End-to-end workflow from raw data to dashboard',
      'KPIs for total accidents, severity share and average casualties',
      'Fatal rate broken down by year and speed limit',
      'Written report and presentation with recommendations',
    ],
    challenges: [
      { title: 'From patterns to evidence', body: 'Statistical testing sits alongside exploration in its own notebook, so conclusions rest on more than a chart that looks convincing.' },
      { title: 'Keeping analysis and dashboard apart', body: 'Cleaned data and dashboard-ready data are separate outputs, so Tableau gets exactly the shape it needs without changing the analysis set.' },
    ],
  },
  {
    slug: 'cardio-risk',
    title: 'Cardiovascular Risk Assessment',
    summary:
      'About 10,000 patient records cleaned and analysed to see how smoking and diabetes relate to disease, heart rate and cholesterol.',
    meta: 'Team project, project files and write-up, 2026',
    role: 'Project files and write-up',
    date: 'February 2026',
    stack: ['Google Sheets', 'Excel', 'Python'],
    image: { name: 'cardio-risk', alt: 'Cardiovascular risk dashboard with patient totals, risk multipliers and charts by smoking and diabetes status', height: 1012 },
    links: {
      live: 'https://docs.google.com/spreadsheets/d/1GaOiBl-1Sb5tEx1u_0V1A0bZIkZrJKNOeL-GtxrP1mQ/edit?gid=670728713#gid=670728713',
      code: 'https://github.com/RahulDwivedi205/G11_DVA_Capstone',
    },
    liveLabel: 'Open dashboard',
    problem:
      'Patient records mix inconsistent labels, units and formats, which makes it hard to compare lifestyle factors with clinical measures reliably.',
    what:
      'A raw patient dataset is standardised and validated, summarised with pivot tables, and presented in a filterable dashboard of disease rate and combined risk.',
    contribution: 'I worked on the project files and write-up.',
    trace: [
      { label: 'Import', code: 'Patient_Health_Records_Raw.csv', detail: 'About 10,000 anonymised records, one row per patient, with 15 documented fields.' },
      { label: 'Standardise', code: 'Gender, Smoking_Status, Diabetic', detail: 'Inconsistent categories, city names and date formats are normalised.' },
      { label: 'Validate', code: 'Systolic_BP, Diastolic_BP, BMI', detail: 'Blood pressure is split into two fields, units are stripped from BMI and medical ranges are checked.' },
      { label: 'Summarise', code: 'Pivot_Table_Analysis.csv', detail: 'Pivot tables compare disease, heart rate and cholesterol across smoking and diabetes groups.' },
      { label: 'Present', code: 'Patient_Health_Records.xlsx', detail: 'A dashboard with filters for smoking, diabetes, disease and high cholesterol.' },
    ],
    features: [
      'Documented data dictionary for all 15 fields',
      'Cleaning rules for categories, dates and units',
      'Combined risk segments for smoking and diabetes',
      'Filterable dashboard of patient and disease metrics',
    ],
    challenges: [
      { title: 'Making messy categories comparable', body: 'Labels such as smoking status and diabetic status had inconsistent values, so they had to be standardised before any group comparison meant anything.' },
      { title: 'Numbers stored as text', body: 'Blood pressure and BMI needed splitting and unit removal so that pivot tables could treat them as numbers.' },
    ],
  },
  {
    slug: 'amara',
    title: 'Amara Home Solutions',
    summary:
      'A multi-page React site for browsing home services and prices, with Clerk sign-up and a working contact form.',
    meta: 'Frontend project, 2025',
    role: 'Frontend developer',
    date: '2025',
    stack: ['React', 'React Router', 'Clerk', 'CSS'],
    image: { name: 'amara', alt: 'Amara home page with service categories', height: 900 },
    links: { live: 'https://amarasolutions.vercel.app/', code: 'https://github.com/aaryan-codes56/amara-home-service' },
    problem:
      'Finding someone for a home repair or cleaning job often means searching across scattered listings, with prices that are hard to compare.',
    what:
      'Visitors browse service categories with prices, create an account through Clerk, view a bookings page and reach support through a contact form.',
    contribution:
      'I built the React frontend: routing, shared layout, service pages, Clerk sign-in and the contact form integration.',
    trace: [
      { label: 'Start', code: 'ClerkProvider', detail: 'The app wraps everything in Clerk and stops early with a clear error if its key is missing.' },
      { label: 'Layout', code: 'Layout.jsx', detail: 'Nested routes share one layout, so navigation stays consistent on every page.' },
      { label: 'Sign up', code: '<SignUp />', detail: 'Clerk handles account creation and sign-in on dedicated routes.' },
      { label: 'Browse', code: '/services', detail: 'Service categories are shown with descriptions and starting prices.' },
      { label: 'Contact', code: 'api.web3forms.com', detail: 'The form posts to Web3Forms and shows the send result on the page.' },
    ],
    features: [
      'Service categories with descriptions and prices',
      'Sign-up and login through Clerk',
      'Nested routing with a shared layout',
      'Contact form with submission feedback',
    ],
    challenges: [
      { title: 'Keeping auth out of the app', body: 'Using Clerk for accounts kept password handling and sessions out of a frontend-only project.' },
    ],
    change:
      'The bookings page uses sample data. A backend with real availability and saved bookings is the next step.',
  },
];

// The first few get a full feature on the home page. The rest appear as cards.
const FEATURED_COUNT = 4;

export const featuredProjects = projects.slice(0, FEATURED_COUNT);
export const moreProjects = projects.slice(FEATURED_COUNT);
