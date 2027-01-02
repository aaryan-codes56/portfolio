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
      'Paste a job posting, add your resume and see which requirements you already prove, which are missing and what to fix before you apply.',
    meta: 'Solo project, rebuilt December 2026',
    role: 'Solo developer',
    date: 'November 2025 to December 2026',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT'],
    image: { name: 'rexai', alt: 'RexAI home page with the headline Know if you are ready for the job before you apply, above a job posting linked to a matching resume line', height: 900 },
    gallery: [
      { name: 'rexai-match', alt: 'Match report listing what to fix first, beside the job posting with covered, partly covered and missing requirements highlighted', height: 900 },
      { name: 'rexai-rewrites', alt: 'Suggested resume rewrites next to the original lines, each with accept and reject buttons', height: 900 },
      { name: 'rexai-practice', alt: 'Feedback on an interview practice answer, with a score, what worked, what to change and a stronger outline', height: 900 },
    ],
    links: { live: 'https://rexxai.netlify.app/', code: 'https://github.com/aaryan-codes56/rex-ai' },
    problem:
      'The first version offered general courses, quizzes and salary insights. None of it answered the question people have in front of a job posting: am I ready to apply, and if not, what should I fix?',
    what:
      'RexAI compares a posting with your resume, requirement by requirement. It then suggests rewrites you accept or reject, runs interview practice based on that job, and tracks each application from saved to offer.',
    contribution:
      'I designed and built both versions alone: the React interface, Express API, MongoDB models, sign-in, Gemini prompts and checks, PDF export and tests.',
    trace: [
      { label: 'Import', code: 'POST /api/resume/import', detail: 'A PDF, Word or text resume is read on the server and sorted into fields the user can edit. The model is told to copy the wording, not improve it.' },
      { label: 'Compare', code: 'POST /api/jobs', detail: 'Gemini lists the requirements that matter most and marks each as met, partial or missing, using a fixed JSON format.' },
      { label: 'Verify', code: 'source.includes(squash(r.quote))', detail: 'A line is highlighted only if the quoted words really appear in the posting. The score is counted in code, not chosen by the model.' },
      { label: 'Rewrite', code: 'keepHonest(ai, drafts)', detail: 'Rewrites with a number that is not in the resume are dropped. A second AI request then removes any that add a claim.' },
      { label: 'Recheck', code: 'POST /api/jobs/:id/recheck', detail: 'The updated resume is judged against the same requirements, so the new score can be compared with the old one.' },
    ],
    features: [
      'Match report with the posting highlighted, the evidence found and a next step for each gap',
      'Resume rewrites saved to a copy for that job, so the original never changes',
      'Five interview questions per round, with a score and an outline of a stronger answer',
      'Application tracker with a date for each stage',
      'Resume editor with autosave and PDF export',
      'A demo account with sample data, so visitors can look around without signing up',
    ],
    challenges: [
      { title: 'Keeping AI from inventing experience', body: 'A made-up claim on a resume can cost someone a job. Code checks the quotes and numbers, a second AI request checks the wording, and the user still approves every change.' },
      { title: 'Failing honestly', body: 'The first version showed prepared content when the model failed. Now a backup model is tried, and if that fails too, the app says so and never shows made-up results.' },
      { title: 'Scores that can be compared', body: 'Asking for a new list of requirements each time would move the goalposts. A recheck keeps the original list and only judges the resume again.' },
    ],
    change:
      'The check on rewrites is also done by a model, so it can miss things. A fixed set of good and bad rewrites would show how often that happens.',
  },
  {
    slug: 'recount',
    title: 'Recount',
    published: true,
    summary:
      'Ask a database or a CSV file a question in plain English. It writes the SQL, runs it read-only and ticks every number in the answer that code found in the result.',
    meta: 'Solo project, January 2027',
    role: 'Solo developer',
    date: 'December 2026 to January 2027',
    stack: ['LangGraph', 'FastAPI', 'Next.js', 'TypeScript', 'SQLite', 'PostgreSQL', 'Gemini API'],
    image: { name: 'recount', alt: 'Recount answering which five Formula 1 drivers won the most races, with a tick beside each number and a bar chart below', height: 900 },
    gallery: [
      { name: 'recount-home', alt: 'Recount home page with the headline Ask your data a question, check the answer yourself, above a question box and four sample databases', height: 900 },
      { name: 'recount-accuracy', alt: 'Accuracy page: 26 of 100 right with only the table definitions, 45 with matching columns and stored values, 43 when it also runs and repairs the query', height: 837 },
    ],
    links: {
      live: 'https://ai-data-analyst-frontend-gamma.vercel.app',
      code: 'https://github.com/aaryan-codes56/ai-data-analyst-agent',
    },
    liveLabel: 'Try the demo',
    problem:
      'AI can turn a question into SQL, but a wrong query usually returns a normal-looking table. Someone who does not read SQL has no way to tell a right answer from a confident wrong one.',
    what:
      'You ask about a sample database or your own CSV file and get a sentence, a chart, the table, the assumptions and the SQL. It asks back when a question is unclear and refuses when the data cannot answer it.',
    contribution:
      'I built the project alone: the agent, the safe SQL runner, the number check, the interface, the evaluation and the deployment.',
    trace: [
      { label: 'Look up', code: 'retrieve()', detail: 'Embeddings find the 20 columns closest in meaning to the question. An exact word match finds stored values, so the AI does not have to guess how they are written.' },
      { label: 'Write', code: 'decide_and_write()', detail: 'One Gemini call decides whether to answer, ask back or refuse, and writes the SQL with its assumptions.' },
      { label: 'Check', code: 'check_sql()', detail: 'The query is parsed, and only a single SELECT is allowed. SQLite\'s own permission system then checks it a second time.' },
      { label: 'Run', code: 'run_sql()', detail: 'It runs in a separate process on a read-only file, for at most 5 seconds and 1,000 rows. An error, an empty result or a hidden tie goes back for repair, at most twice.' },
      { label: 'Verify', code: 'check_numbers()', detail: 'Code looks for every number of the written answer in the result. If one has no source, the sentence is not shown.' },
    ],
    features: [
      'Right on 43 of 100 unseen questions from BIRD Mini-Dev, a hard public benchmark',
      'Looking up columns and values raised the score from 26 to 45, far more than luck explains',
      'Select a ticked number to see the exact table cell it came from',
      'Each step appears live while the agent works',
      'Uploaded files are deleted as soon as the answer is sent',
      'More than 500 automated tests, including 26 that attack the SQL runner',
    ],
    challenges: [
      { title: 'Wrong answers that look right', body: 'I read all 57 wrong answers from the test. 56 of them returned a believable result with no error. That is why the SQL and assumptions are always shown, and why the site publishes its own score.' },
      { title: 'A smarter agent that was not more accurate', body: 'Repairing queries did not raise the score: 43 against 45 without it, too close to call. I also built an AI review step, but it fixed one question and broke another, so I removed it. The site uses the full agent because only that version can refuse or ask back.' },
      { title: 'Stopping a slow query', body: 'SQLite\'s timer only runs between its internal steps, and one test query was still going after 25 seconds with a 5-second limit. Each query now has its own process, which can always be stopped.' },
    ],
    change:
      'The most common mistake is counting rows that a join has repeated. Next I would add a check for that and measure it on new questions, because I have already studied these 100.',
  },
  {
    slug: 'mizaaj',
    title: 'Mizaaj',
    published: true,
    summary:
      'Reads the mood of Hinglish text. A small model I fine-tuned scored about the same as Gemini 3.5 Flash-Lite on 2,970 test tweets, and it runs inside your browser.',
    meta: 'Solo project, January 2027',
    role: 'Solo developer',
    date: 'January 2027',
    stack: ['Python', 'PyTorch', 'Hugging Face', 'ONNX', 'scikit-learn', 'Gemini API'],
    image: { name: 'mizaaj', alt: 'Mizaaj demo reading the Hinglish sentence kya mast gaana hai yaar, dil khush ho gaya as positive with 90 percent confidence', height: 900 },
    gallery: [
      { name: 'mizaaj-results', alt: 'Bar chart of macro F1 on the test tweets: this demo 0.732, the full-size model 0.739, Gemini 0.735, Qwen 0.706, simple word statistics 0.686 and always saying neutral 0.178', height: 442 },
      { name: 'mizaaj-mistakes', alt: 'Bar chart of the causes of 100 mistakes: 31 wrong original labels, 28 tweets that are not Hinglish, 26 plain errors, 7 mixed feelings, 6 sarcasm and 2 missing context', height: 442 },
    ],
    links: {
      live: 'https://huggingface.co/spaces/aaryan090606/hinglish-sentiment',
      code: 'https://github.com/aaryan-codes56/hinglish-sentiment-model',
    },
    liveLabel: 'Try the demo',
    problem:
      'Hinglish is Hindi typed in English letters and mixed with English, with no fixed spelling. Large models can read it, but each comment costs money, takes about a second and leaves your device. I wanted to know if a small model could do the job as well.',
    what:
      'Mizaaj labels a sentence negative, neutral or positive. I trained two small models and compared them with Gemini and a simple baseline on the same tweets, then shrank the best one until it could run on a web page.',
    contribution:
      'I built the project alone: the data checks, training, Gemini comparison, scoring, error analysis, the smaller model and the browser demo.',
    trace: [
      { label: 'Clean', code: 'without_near_copies()', detail: 'Training tweets that nearly match a validation or test tweet are removed, so the model is not tested on something it has already seen. That leaves 13,016.' },
      { label: 'Train', code: 'train_all()', detail: 'hing-roberta and Qwen each get three learning rates, and the best setting is trained with three random seeds to show how much luck matters.' },
      { label: 'Compare', code: 'average_difference()', detail: 'Every model answers the same 2,970 tweets once. 2,000 random resamples show whether a gap is real or just luck.' },
      { label: 'Shrink', code: 'shrink()', detail: 'Storing the weights as 8-bit numbers takes the model from 1,112 MB to 280 MB, for a drop of 0.007 in macro F1.' },
      { label: 'Run', code: 'pipeline(\'text-classification\')', detail: 'The demo downloads the small model once and runs it in the browser, so what you type is never sent anywhere.' },
    ],
    features: [
      'Macro F1 of 0.740 against 0.735 for Gemini, a gap too small to call',
      'Clearly ahead of a small Qwen model (0.706) and a simple baseline (0.686)',
      'About 8 ms per comment on a laptop processor, against about 1.1 seconds for a Gemini request',
      'A 95 percent interval on every main score, with the comparison fixed before any test score existed',
      'Model published on Hugging Face, with every saved answer and report in the repository',
      'More than 100 automated tests, including checks for copied tweets between training and test data',
    ],
    challenges: [
      { title: 'Making the comparison fair', body: 'It is easy to keep adjusting until your own model wins. The rules and the main comparison were written down first, each model answered the test once, and the result is reported as no clear difference, not a win.' },
      { title: 'The newer model did not win', body: 'Qwen is newer, but it scored lower and got worse after two passes over the data. hing-roberta had already read a lot of Hinglish, which is probably why it did better.' },
      { title: 'Mistakes that may not be mistakes', body: 'I sorted 100 errors by cause. An AI assistant suggested each cause and I made the final choice. 31 looked like wrong labels in the dataset, and 28 were not really Hinglish.' },
    ],
    change:
      'Sarcasm still fools it, and the test kept only tweets where both annotators agreed, so real comments are probably harder. Next I would collect fresh Hinglish comments from outside Twitter and label them myself.',
  },
  {
    slug: 'firewild',
    title: 'fireWild',
    published: true,
    summary:
      'Predicts where an active wildfire will be burning the next day, and tests honestly whether deep learning beats simpler models at it.',
    meta: 'Team of five, models and evaluation, October to November 2026',
    role: 'Neural networks, leakage controls and evaluation',
    date: 'October to November 2026',
    stack: ['Python', 'PyTorch', 'XGBoost', 'LightGBM', 'scikit-learn', 'NumPy'],
    image: { name: 'firewild', alt: 'Three regions shown as maps of elevation, vegetation, wind speed and fire danger, beside the fire today and the fire the next day', height: 900 },
    gallery: [
      { name: 'firewild-map', alt: 'One test region with the fire today, the real fire the next day, predictions from four models, and the false alarms and missed fire of the combined model', height: 773 },
      { name: 'firewild-results', alt: 'Bar charts of six models on three test splits, where the tree models match or beat the neural networks', height: 454 },
    ],
    links: {
      live: 'https://huggingface.co/spaces/aaryan090606/fireWild',
      code: 'https://github.com/vedant21-ctr/fireWild',
      report: 'https://github.com/vedant21-ctr/fireWild/blob/main/FireWild_Project_Report.pdf',
    },
    liveLabel: 'Try the demo',
    problem:
      'Only about 1 percent of the map burns on a given day, so a model can look accurate while finding no fire at all. The public dataset also has hidden shortcuts that make models score better than they really are.',
    what:
      'For each square kilometre of a 64 by 64 km region, the models estimate the chance of fire tomorrow from today\'s fire, wind, weather, terrain and vegetation. Tree models, neural networks and a mix of both are compared on the same tests.',
    contribution:
      'I built the CNN and U-Net, the strictest test split, the position-leak test and the combined model, then re-ran every experiment for the final report. A teammate built the first pipeline, prototype and dashboard.',
    trace: [
      { label: 'Split', code: 'derive_strict_columns()', detail: 'The strict test keeps only places and weeks the models never trained on. That leaves 405 regions out of 18,545, but they are a fair test.' },
      { label: 'Describe', code: 'patch_features()', detail: 'Each square kilometre gets 32 features, such as distance to the fire, whether the wind blows towards it and how dry the air is.' },
      { label: 'Train', code: 'random_crop()', detail: 'The networks train on random 32 by 32 crops, so they cannot learn that fire is usually in the middle of the map.' },
      { label: 'Combine', code: 'fit_fusion()', detail: 'Tree and network predictions are blended with weights learned on validation data. Test data is used only for the final score.' },
      { label: 'Compare', code: 'paired_bootstrap_delta()', detail: 'Models are compared on the same 500 random resamples of regions, to show whether a gap is real or just luck.' },
    ],
    features: [
      'Ten models compared, from simple baselines to a U-Net with extra inputs',
      'Three test splits: new weeks, new places, and both at once',
      'Best model about 19 times better than chance on the strictest test (LightGBM, PR-AUC 0.124)',
      'A 95 percent interval on every main score, so small gaps are not oversold',
      'More than 40 automated tests, including checks that no input reveals the answer',
      'One script that runs every experiment and can resume if interrupted',
    ],
    challenges: [
      { title: 'A model that cheats by position', body: 'Every map is centred on a fire, so a network can score well just by guessing the middle. Trained on full maps, the U-Net went from 0.101 to 0.190 on the strictest test. We report that as a leak, not a result.' },
      { title: 'Test data that was not really new', body: 'About 95 percent of the official test regions share terrain with a training region. The stricter splits remove that overlap.' },
      { title: 'Deep learning did not win', body: 'On the main score, neither the networks nor the combined model we selected beat the best tree model on any of the three splits. The features already carried most of what the networks could learn, and we said so in the report.' },
    ],
    change:
      'The strict test is small, so its scores are uncertain, and the data has no dates or coordinates. Next I would use a dataset with both, and test on a whole fire season the models have not seen.',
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
    title: 'Amara',
    summary:
      'A home-services marketplace where customers compare providers by price, rating and free hours, then book a time that is really open.',
    meta: 'Solo project, rebuilt December 2026',
    role: 'Solo developer',
    date: 'May 2025 to December 2026',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Clerk', 'Zod'],
    image: { name: 'amara', alt: 'Amara home page with a search by service, city and date above three providers and their free hours for tomorrow', height: 900 },
    gallery: [
      { name: 'amara-compare', alt: 'Providers for an AC service compared by rating, price and a bar showing booked and free hours', height: 900 },
      { name: 'amara-provider', alt: 'Provider profile with reviews beside a panel of open start times', height: 900 },
      { name: 'amara-earnings', alt: 'Provider earnings page with a monthly bar chart and the services that earn the most, using sample data', height: 900 },
    ],
    links: { live: 'https://amarasolutions.vercel.app/', code: 'https://github.com/aaryan-codes56/amara-home-service' },
    problem:
      'Booking a home repair usually means calling around to learn who is free and what they charge. The first version of Amara only listed services and prices, and its bookings page used sample data.',
    what:
      'Customers see each provider\'s day drawn to scale and request a free time. Providers accept or decline, set their own hours and prices, and see what they earn. Both sides can message each other and follow the booking.',
    contribution:
      'I designed and built it alone: the React interface, Express API, Postgres schema, scheduling rules, demo accounts and tests.',
    trace: [
      { label: 'Compare', code: 'GET /api/services/:slug/providers', detail: 'Returns each provider\'s price, rating and booked hours for the chosen day, sorted by rating, price or first free time.' },
      { label: 'Check the time', code: 'isBookable()', detail: 'The server checks working hours, days off, blocked dates and one hour of notice. It looks up the price itself and never trusts the browser.' },
      { label: 'Reserve', code: 'EXCLUDE USING gist', detail: 'A Postgres constraint refuses any booking that overlaps another active booking for the same provider.' },
      { label: 'Record', code: 'INSERT INTO booking_events', detail: 'The change and its record are saved in one SQL statement. That one table feeds the timeline, messages and notifications.' },
      { label: 'Answer', code: 'POST /api/provider/bookings/:id/accept', detail: 'The provider accepts or declines. They see the address and phone number only while the job is accepted.' },
    ],
    features: [
      'Provider comparison with every day drawn on the same time scale',
      'Bookings customers can move, cancel, review and repeat',
      'Provider dashboard for jobs, working hours, prices, days off and earnings',
      'Messages, in-app notifications, calendar files and printable receipts',
      'Search from any page with Cmd or Ctrl and K',
      'Customer and provider demo accounts that need no sign-up',
    ],
    challenges: [
      { title: 'Two people booking the same slot', body: 'Checking for a free slot and then saving leaves a gap where two requests can both pass. The rule lives in the database instead, and a test sends 20 requests for one slot and expects exactly one to succeed.' },
      { title: 'Showing the right time everywhere', body: 'Bookings are stored as exact instants and always shown in Indian time. The browser tests run in a New York time zone to catch mistakes.' },
      { title: 'Open demos without leaking details', body: 'Anyone can use the shared demo accounts, so the server replaces any address, phone number or note with sample text before saving.' },
    ],
    change:
      'There is no online payment, provider profiles are not verified, and notifications only appear inside the app. Email reminders and payments would come next.',
  },
];

// The first few get a full feature on the home page. The rest appear as cards.
const FEATURED_COUNT = 7;

export const featuredProjects = projects.slice(0, FEATURED_COUNT);
export const moreProjects = projects.slice(FEATURED_COUNT);
