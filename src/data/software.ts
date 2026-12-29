/* Software development landing pages. One entry per page; the content is written per vertical,
   not templated, so the pages do not compete with each other in search. */
export type SwPage = {
  slug: string; nav: string; title: string; desc: string; h1: string; eyebrow: string; intro: string;
  kw: string;                       /* the primary keyword this page targets */
  problems: [string, string][];     /* industry challenges */
  solutions: [string, string][];    /* what we build */
  stack: string[];                  /* technology capabilities */
  examples: string[];               /* example applications */
  demo: boolean;                    /* show the BioBridge block */
  qa: [string, string][];
  links: [string, string][];
};

export const SOFTWARE: SwPage[] = [
{
  slug: 'biotechnology-software-development',
  nav: 'Biotechnology software development',
  kw: 'Custom biotechnology software development',
  title: 'Custom Biotechnology Software Development',
  desc: 'Custom biotechnology software development: scientific data standardisation, laboratory workflow automation, research analytics and reporting. Try our working demo.',
  h1: 'Custom biotechnology software, built around your research',
  eyebrow: 'Biotechnology software development',
  intro: 'Biotech teams rarely lack data. They lack one version of it. Measurements arrive from several instruments, a contract lab, a partner and a modelling group, in formats that were never meant to meet. We build the software that reconciles those sources, keeps the original values intact and turns the result into something a scientist can defend in a review.',
  problems: [
    ['Every source exports a different shape', 'Plate readers, imaging platforms, contract labs and modelling teams each name columns their own way and use their own units. Reconciling them by hand is where the week goes.'],
    ['Spreadsheets lose the provenance', 'Once a value is pasted into a new sheet, nobody can say which run it came from, what was converted, or who decided to drop a replicate.'],
    ['Reports are rebuilt from scratch', 'The same charts, statistics and caveats are assembled again for every update, and small differences creep in each time.'],
    ['Off-the-shelf platforms assume your process', 'A full LIMS expects you to work its way, prices per user, and still leaves the awkward step you actually needed solved.'],
  ],
  solutions: [
    ['Data standardisation', 'One ingestion path for CSV, Excel and JSON, with fields detected from your own column headings and unit conversion that refuses to guess where it should not, such as mass to molar without a molecular weight.'],
    ['Validation a scientist approves', 'Missing values, duplicates, inconsistent identifiers, replicate structure and normalisation mismatches surfaced for review. Nothing is corrected, excluded or imputed automatically.'],
    ['Analysis and model comparison', 'Descriptive statistics, concentration-response curves, and predicted-against-observed evaluation with error, bias and correlation reported together rather than one flattering number.'],
    ['Traceable reporting', 'Methods, metadata, exclusions with reasons, transformation history and source-file checksums in a document you can hand to a reviewer.'],
  ],
  stack: ['Browser-local processing so raw data need not leave your network', 'Python, FastAPI and pandas for server-side pipelines', 'SQLite or PostgreSQL', 'Docker for deployment you control', 'Open-source libraries with commercially compatible licences', 'Optional local AI models, with the core working without them'],
  examples: ['Reconciling assay exports from several instruments into one analysis-ready dataset', 'Comparing computational predictions against laboratory measurements', 'Automating a recurring study report that is currently assembled by hand', 'A compound and sample register with search and lineage', 'A review and approval step before results leave the team'],
  demo: true,
  qa: [
    ['Do you specialise only in biotechnology?', 'No. We build custom software for any business, and BioBridge AI is the biotechnology example we are developing. The work that makes it useful to a lab, reconciling messy data and making the result traceable, is the same work we do elsewhere.'],
    ['Would our data leave our network?', 'Only if you want it to. The demo processes files entirely in the browser, and we can build the same way, or deploy inside infrastructure you control with Docker.'],
    ['Can you work alongside the LIMS we already have?', 'Usually. If it can export a file or offers an API, we can build around it rather than asking you to replace it. We check that before quoting and tell you if it will not work.'],
    ['Are you validated for regulated work?', 'No. Our software is research software. We make no FDA, GxP, SOC 2, ISO or 21 CFR Part 11 compliance claim, and we will say so plainly rather than imply otherwise.'],
  ],
  links: [['Scientific software development', '/scientific-software-development/'], ['Laboratory software development', '/laboratory-software-development/'], ['Pharmaceutical software development', '/pharmaceutical-software-development/'], ['Custom software development', '/software-development/']],
},
{
  slug: 'scientific-software-development',
  nav: 'Scientific software development',
  kw: 'Scientific software development company',
  title: 'Scientific Software Development Company',
  desc: 'A scientific software development company building data processing, analysis and reporting tools for research teams. Working demo, honest limits, written quotes.',
  h1: 'A software company that takes the science seriously',
  eyebrow: 'Scientific software development',
  intro: 'Research software fails in a particular way: it looks finished, produces a number, and nobody can reconstruct how. We build scientific tools the other way round, so the calculation, the assumptions and everything that was excluded stay visible next to the result.',
  problems: [
    ['Analysis lives in one person\u2019s script', 'It works, until they leave or the input changes. Nobody else can run it and no one is sure it still does what the paper says.'],
    ['Results cannot be reproduced', 'Without the input version, the parameters and the decisions, a figure cannot be regenerated six months later.'],
    ['Statistics get presented without their caveats', 'A correlation alone becomes the headline, and the error and bias that complicate it are left out.'],
    ['Research code is not engineered', 'No tests, no error handling, no structure, so every extension costs more than the last.'],
  ],
  solutions: [
    ['Calculations you can audit', 'Every statistic states its method and its assumptions on screen and in the export. Known-answer tests are written for the conversions and the maths.'],
    ['Reproducible pipelines', 'Inputs recorded with checksums, parameters stored with the run, outputs versioned, so a figure can be regenerated exactly.'],
    ['Interfaces for the people doing the work', 'Tools a scientist can operate without a developer, with the decisions left to the human and the clerical work automated.'],
    ['Engineering around research code', 'We can take a working script and turn it into something tested, documented and usable by the whole group.'],
  ],
  stack: ['Python with NumPy, SciPy, pandas and scikit-learn', 'JavaScript and TypeScript for interfaces', 'Automated tests, including known-answer tests for scientific calculations', 'Reproducible environments with Docker', 'Plain data formats: CSV, JSON and Parquet', 'Self-hosted deployment where data cannot move'],
  examples: ['Turning a research script into a tool the whole group can run', 'A reproducible analysis pipeline with versioned inputs and outputs', 'Interactive visualisation of an experimental dataset', 'Automated figure and table generation for recurring reports', 'A validation layer that checks data before it reaches the analysis'],
  demo: true,
  qa: [
    ['Can you work from our existing code?', 'Yes. Reviewing a working script and making it reliable is often cheaper and faster than starting again, and we will tell you which route we think is better.'],
    ['Do you understand our science?', 'Not on day one. We ask a lot of questions, write down what we understood, and send it back for you to correct before any code is written. We will not invent domain assumptions.'],
    ['What about publication and reproducibility?', 'Recording inputs, parameters and decisions with the output is built into how we work, because it is also what makes software debuggable.'],
    ['Who owns the software?', 'You do. We write it with open-source components that carry commercially compatible licences, and we hand over the source.'],
  ],
  links: [['Biotechnology software development', '/biotechnology-software-development/'], ['Laboratory software development', '/laboratory-software-development/'], ['AI software development', '/ai-software-development/'], ['Custom software development', '/software-development/']],
},
{
  slug: 'laboratory-software-development',
  nav: 'Laboratory software development',
  kw: 'Custom laboratory software development and workflow automation',
  title: 'Custom Laboratory Software and Workflow Automation',
  desc: 'Custom laboratory software development and laboratory workflow automation: instrument exports, sample tracking, validation and automated reporting. See a working demo.',
  h1: 'Laboratory software and workflow automation, built to fit your bench',
  eyebrow: 'Laboratory software development',
  intro: 'Most laboratory time lost to software is lost between systems: an export that has to be reshaped, a sheet that has to be checked, a report that has to be retyped. We automate those joins, and leave the scientific judgment where it belongs.',
  problems: [
    ['Instrument exports need reshaping every run', 'The file comes out in the instrument\u2019s shape, not yours, and someone rebuilds it before the work can start.'],
    ['Checking is manual and inconsistent', 'Whether a mislabelled sample or a missing control gets caught depends on who was looking and how busy they were.'],
    ['Sample and batch history lives in several places', 'A notebook, a sheet and someone\u2019s memory, which makes any question about provenance slow to answer.'],
    ['Buying a LIMS is a bigger decision than the problem', 'Per-user pricing and a long implementation to solve one recurring step that a focused tool would handle.'],
  ],
  solutions: [
    ['Instrument export handling', 'An ingestion step that reads the formats your instruments actually produce and maps them onto your own field names, saved as a template for next time.'],
    ['Automated validation', 'Your rules, set per assay and per laboratory: plausible ranges, replicate minimums, required controls, unit consistency and duplicate detection, each flagged for a person to approve.'],
    ['Sample, batch and chip tracking', 'A register that answers where a sample came from, what was run on it and what was decided, without opening four files.'],
    ['Reports produced automatically', 'The recurring document assembled from the validated data, with the exclusions and methods stated rather than remembered.'],
  ],
  stack: ['CSV, TSV, Excel, JSON, XML and Parquet ingestion', 'Configurable validation rules per assay', 'Reusable mapping templates and saved workflows', 'PDF, Excel and CSV export', 'REST API ingestion where an instrument or system offers one', 'On-premises deployment with Docker'],
  examples: ['A drop-in tool that reshapes a plate reader export into your analysis format', 'Automated quality checks run on every incoming dataset', 'A sample and batch register with full history', 'Scheduled reporting that replaces a manual weekly rebuild', 'A review and sign-off step before results are released'],
  demo: true,
  qa: [
    ['Is this a LIMS?', 'No. A LIMS runs the whole laboratory. We build the focused tool that handles the step costing you time, and it can sit alongside a LIMS you already have.'],
    ['Which instruments can you read?', 'Any that export a file we can see examples of. We do not claim direct integration with a named instrument unless a real adapter has been built and tested against it.'],
    ['Can rules differ between assays?', 'Yes. Thresholds such as plausible measurement range, replicate minimum and control requirements are settings, not assumptions baked into the code.'],
    ['How long does a first version take?', 'A focused tool is usually weeks rather than months, and we scope and quote it in writing before starting.'],
  ],
  links: [['Biotechnology software development', '/biotechnology-software-development/'], ['Pharmaceutical software development', '/pharmaceutical-software-development/'], ['Scientific software development', '/scientific-software-development/'], ['Custom software development', '/software-development/']],
},
{
  slug: 'pharmaceutical-software-development',
  nav: 'Pharmaceutical software development',
  kw: 'Pharmaceutical software development services',
  title: 'Pharmaceutical Software Development Services',
  desc: 'Pharmaceutical software development for preclinical and drug discovery teams: data integration, predicted-against-observed analysis and traceable reporting.',
  h1: 'Software for preclinical and drug discovery data',
  eyebrow: 'Pharmaceutical software development',
  intro: 'Drug discovery generates predictions faster than laboratories can test them, and the comparison between the two is still largely manual. We build the software that lines up computational output with experimental measurement honestly, including the cases where they do not agree.',
  problems: [
    ['Predictions and measurements never line up cleanly', 'Different compound identifiers, different endpoints, different units and different normalisation, so matching them is slow and easy to get wrong.'],
    ['Model performance is reported too kindly', 'A single correlation hides the bias and the magnitude of the error, and the conditions where the model fails are the ones worth knowing about.'],
    ['Study data is scattered across partners', 'A contract research organisation, an internal team and a modelling group, each with their own structure and release schedule.'],
    ['Documentation is assembled under deadline', 'The report is rebuilt by hand, and the record of what was excluded and why is reconstructed from memory.'],
  ],
  solutions: [
    ['Compatible-only matching', 'Records are compared only when compound, biological model, endpoint, normalisation and exposure conditions agree. Incompatible endpoints are reported, never silently compared.'],
    ['Honest model evaluation', 'Mean absolute error, root mean squared error, mean bias error, Pearson and Spearman correlation and a residual plot together, with model name, version and prediction date carried into the report.'],
    ['Multi-source integration', 'One ingestion path for partner and internal data, with the originating file, its checksum and its version recorded against every record.'],
    ['Reporting with the exclusions attached', 'Every excluded record listed with its reason, every transformation logged, and the limitations stated in the document itself.'],
  ],
  stack: ['Deterministic, auditable calculations with known-answer tests', 'Checksums and version history on every ingested file', 'Deployment inside infrastructure you control', 'No transmission of proprietary data to third-party services', 'Export to PDF, Excel, CSV and JSON', 'Designed with future validation requirements in mind'],
  examples: ['Predicted-against-observed evaluation for a toxicity or potency model', 'Consolidating contract research organisation deliverables into one dataset', 'A study report generated from validated data rather than assembled by hand', 'Tracking which compounds and conditions a model has actually been tested on', 'A quality gate applied to incoming partner data'],
  demo: true,
  qa: [
    ['Is your software validated for GxP or 21 CFR Part 11?', 'No, and we will not claim it is. What we build is research software. Validation requires independent assessment that has not been done, and we design with those requirements in mind rather than asserting compliance.'],
    ['Can it run entirely inside our environment?', 'Yes. Docker deployment on hardware you control, with no outbound transmission of research data, is the default for this kind of work.'],
    ['Does the software decide whether a compound is safe?', 'No. It compares datasets and reports where they agree and disagree. Interpretation stays with your scientists, and the reports say so.'],
    ['How do you handle a model that performs badly?', 'The same way as one that performs well. The statistics and the residual plot show it, and we do not build software that hides a poor result.'],
  ],
  links: [['Biotechnology software development', '/biotechnology-software-development/'], ['Laboratory software development', '/laboratory-software-development/'], ['AI software development', '/ai-software-development/'], ['Custom software development', '/software-development/']],
},
{
  slug: 'ai-software-development',
  nav: 'AI software development',
  kw: 'AI software development company',
  title: 'AI Software Development Company',
  desc: 'An AI software development company building assistants, document automation and data tools that answer from your own information. Sacramento based, working nationwide.',
  h1: 'AI software that answers from your information, not the internet',
  eyebrow: 'AI software development',
  intro: 'Most AI projects fail for an unglamorous reason: the model is asked to work with data nobody has organised. We tend to start with the data, then add the model where it genuinely helps, and we are happy to tell you when it does not.',
  problems: [
    ['The assistant invents answers', 'A general model with no grounding in your information will produce confident, wrong replies, which is worse than no assistant at all.'],
    ['Nobody can see why it answered that way', 'Without a reference back to the source, no one can check a response or correct the underlying material.'],
    ['Running costs are open-ended', 'Per-call pricing on a third-party model turns a demo into a bill that grows with use.'],
    ['Sensitive information goes somewhere unknown', 'Sending internal documents to an external service is a decision that should be made deliberately, not by default.'],
  ],
  solutions: [
    ['Grounded assistants', 'The model answers from your own approved material and points to a person when it should not answer. Our own chatbot works this way and you can try it.'],
    ['Rules first, model second', 'Validation, matching and calculation are done deterministically so the results are reproducible. The model is used for drafting and explanation, where being approximate is acceptable.'],
    ['Local models where they fit', 'Smaller models running on your own hardware remove per-call costs and keep material in-house, with the system still working if no model is installed.'],
    ['Approval before anything is applied', 'AI-drafted changes are proposed to a person, never written straight into your records.'],
  ],
  stack: ['Retrieval from your own approved documents', 'Local model hosting with Ollama where it suits', 'Deterministic rules for anything that must be reproducible', 'Clear separation of measured data, calculated results and AI-generated text', 'Human approval steps built into the workflow', 'Usage and cost visible rather than hidden'],
  examples: ['A website assistant that answers from your services, hours and prices', 'Drafting a first response that a person reviews before it is sent', 'Summarising a dataset in plain language with the figures cited', 'Extracting structured fields from documents for a person to confirm', 'Explaining a calculation to a non-specialist reader'],
  demo: false,
  qa: [
    ['Will AI write things that are wrong?', 'Any model can. We reduce it by grounding answers in your own material, keeping calculations outside the model, and showing where an answer came from. We also say plainly in the interface that it can make mistakes.'],
    ['Do we need AI at all?', 'Often not. Plenty of problems presented as AI problems are data problems, and solving them with ordinary software is cheaper and more reliable. We will tell you if that is the case.'],
    ['Can it run without sending data outside?', 'Yes, with a local model on hardware you control. It is usually a smaller model, so we test whether it is good enough for your task before committing to it.'],
    ['What does it cost to run?', 'It depends on whether we use a hosted or a local model, and how much it is used. We set out the running cost before building, not after.'],
  ],
  links: [['NextWave AI Headquarters', '/software-development/ai-headquarters/'], ['Try our AI chatbot', '/ai-chatbot/'], ['Biotechnology software development', '/biotechnology-software-development/'], ['Scientific software development', '/scientific-software-development/'], ['Custom software development', '/software-development/']],
},
];
export const BYSLUG = Object.fromEntries(SOFTWARE.map(s => [s.slug, s]));
