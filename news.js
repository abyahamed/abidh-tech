window.NEWS = [
  {
    id: "openai-gpt-63-astra-persistent-mode-2026-12-13",
    cat: "AI Research",
    date: "2026-12-13",
    title: "OpenAI ships GPT-6.3 Astra, a model that can work on one task for a day",
    summary: "OpenAI released GPT-6.3 Astra on 11 December, about three weeks after its predecessor. It takes audio and video in directly instead of relying on transcripts or still frames, and a new persistent mode in Codex and the Responses API lets it keep working on a single request for hours, sometimes more than a day. In OpenAI's own tests the longer mode lifted the solve rate on open maths research problems from 67.3 to 78.5 percent. Prices are unchanged at $8 per million input tokens and $40 per million output tokens.",
    why: "The frontier race is shifting from raw capability to stamina: models that keep going unsupervised for a full day."
  },
  {
    id: "openai-retires-gpt5-generation-2026-12-13",
    cat: "AI Industry",
    date: "2026-12-13",
    title: "OpenAI retires the whole GPT-5 generation",
    summary: "Six OpenAI models stopped answering on 11 December: GPT-5, GPT-5-mini, GPT-5-nano, GPT-5-pro, o3 and o3-pro. The company points developers at its newer GPT-6 family instead, with replacements including GPT-6.2-sol for general and reasoning work and GPT-6.1-terra for the mini tier. The retirement landed the day before GPT-6.3 Astra arrived.",
    why: "A whole model generation disappearing in one day shows how short the lifecycle of a flagship model has become."
  },
  {
    id: "cryptographers-ask-labs-lift-limits-2026-12-13",
    cat: "AI Policy",
    date: "2026-12-13",
    title: "More than 150 cryptographers ask the AI labs to let them back in",
    summary: "A statement dated 11 December and signed by more than 150 academic and industry cryptographers calls on Anthropic and OpenAI to loosen restrictions on using frontier models to audit ciphers, under narrow safeguards against misuse. The appeal follows Anthropic's move to restrict its models after internal work suggested they could help crack modern encryption.",
    why: "The people who design encryption want to test it against the strongest models, not be locked out of them."
  },
  {
    id: "anthropic-claude-encryption-restrictions-2026-12-13",
    cat: "AI Policy",
    date: "2026-12-13",
    title: "Anthropic puts new limits on Claude after encryption concerns",
    summary: "Anthropic has placed unprecedented restrictions on its Claude models after internal discoveries suggested AI could potentially help crack modern encryption. The move comes as the company also raises the assessed risk that an internal model could automate research and development, and it sits alongside a public letter from cryptographers asking for researcher access under safeguards.",
    why: "A lab restricting its own flagship because of what it might do to encryption is a new kind of safety decision."
  },
  {
    id: "google-gemini-minis-workspace-2026-12-13",
    cat: "AI Industry",
    date: "2026-12-13",
    title: "Google turns Gemini into a team of specialised sub-agents",
    summary: "Google is rolling out Gemini minis, customisable sub-agents that live inside Workspace with their own email and Drive access, in personal and team variants. They are designed to handle recurring business work autonomously rather than waiting for a prompt each time. Google has not yet published pricing or dates.",
    why: "Assistants are splitting into specialised workers with their own inboxes, not just one chat window."
  },
  {
    id: "meta-universal-brain-model-2026-12-13",
    cat: "AI Research",
    date: "2026-12-13",
    title: "Meta releases one open model that reads many kinds of brain data",
    summary: "Meta has released its Universal Brain Model, a single transformer trained on 113,000 hours of brain recordings that works across EEG, MEG, intracranial EEG, fMRI and fNIRS data. Four encoder sizes are open under a Creative Commons non-commercial licence, with the largest still to come.",
    why: "One shared encoder for every major brain-recording method could speed up neuroscience research the way shared language models sped up text work."
  },
  {
    id: "cloudflare-open-sources-infire-2026-12-13",
    cat: "AI Industry",
    date: "2026-12-13",
    title: "Cloudflare open-sources its inference engine, then walks away from it",
    summary: "Cloudflare released Infire, the Rust inference engine behind parts of Workers AI, under the Apache 2.0 licence on 11 December, while saying it will stop using it for new models. The engine was built to run models efficiently at the edge, and the open-sourcing hands that work to the community as Cloudflare moves on.",
    why: "An infrastructure company giving away the engine it no longer needs is a reminder that the inference layer is becoming a commodity."
  },
  {
    id: "openai-device-reveal-delayed-2027-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "OpenAI's first gadget will not appear this year after all",
    summary: "OpenAI confirmed on 11 December that it no longer plans to show its first consumer hardware device in 2026, pushing the reveal into 2027. The device, built with former Apple design chief Jony Ive, has never been officially described, though reporting has pointed to a small screenless speaker-like device built around the Dots assistant. Sales were never expected before 2027, so the delay is to the first look, not the launch.",
    why: "OpenAI's hardware debut slipping a year shows how hard the jump from software to a physical product really is."
  },
  {
    id: "california-assure-act-ai-labs-2026-12-13",
    cat: "AI Policy",
    date: "2026-12-13",
    title: "California proposes auditors inside AI labs, with power to halt training",
    summary: "California lawmakers have introduced the Assure Act, which would place auditors inside AI labs and give regulators emergency powers to halt a training run. The bill number, sponsors and thresholds are not yet public in coverage, but the proposal would be the most direct state-level oversight of frontier model development yet.",
    why: "Putting inspectors inside the labs, rather than asking for reports after the fact, would change how AI safety is enforced."
  },
  {
    id: "mozilla-gpt6-cyber-firefox-bugs-2026-12-13",
    cat: "AI Research",
    date: "2026-12-13",
    title: "An AI agent found 146 Firefox bugs in about three weeks",
    summary: "Mozilla says an agent based on GPT-6 Cyber found 146 bugs in Firefox over roughly three weeks, 17 of them rated high severity. The result shows frontier models being put to work on the unglamorous job of hunting flaws in large, real codebases, with humans still deciding what counts and what gets fixed.",
    why: "AI finding real bugs in a real browser at this pace turns security review into a volume game."
  },
  {
    id: "ledger-signing-flaw-private-keys-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Ledger warns a signing flaw could expose private keys in eight crypto apps",
    summary: "Ledger says a flaw in its devices can allow an attacker to derive a private key once that key has signed enough transactions, and is urging affected users to move their funds. The hardware wallet maker disclosed the issue on 12 December, and the risk covers eight crypto apps that use the affected signing flow.",
    why: "A hardware wallet's whole promise is that the key never leaves the device, so a flaw that leaks it through signing is about as serious as it gets."
  },
  {
    id: "hashicorp-hcp-terraform-breach-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "HashiCorp confirms a breach of its hosted Terraform service",
    summary: "HashiCorp, now owned by IBM, says a breach of its HCP Terraform service affected some customers, and the service has been offline since Wednesday after the company reported unauthorised access. The incident page still listed a full outage on Saturday with no date for restoration. HCP Terraform is the hosted version of the infrastructure-as-code tool many teams use to manage cloud resources.",
    why: "When the service that provisions your cloud is itself breached, the blast radius reaches every environment it touches."
  },
  {
    id: "nemesiis-artex-ai-aspnet-keys-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Attackers use an AI framework to hunt for keys that survive patching",
    summary: "Attackers exploiting the NemesIIS flaw in classic ASP.NET are using the ARTEX AI framework to search compromised servers for machine keys, database credentials and other secrets that could preserve access even after the flaw is patched, Microsoft said on Friday. The same campaign has now hit more than 3,200 servers, and researchers are also seeing probing of a newly patched HTTP.sys flaw dubbed IIS2Bleed.",
    why: "Stealing the keys that let you back in after the patch is applied turns a one-off intrusion into a lasting foothold."
  },
  {
    id: "microsoft-shadowwraith-turla-backdoor-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Microsoft details a backdoor that compiles code in memory",
    summary: "Attackers suspected of belonging to Russia's Turla espionage group are using a Windows backdoor called ShadowWraith that compiles and runs C-sharp source code sent by its operators in memory on an infected machine, Microsoft said on Friday. Running code without ever writing it to disk makes the implant harder for traditional antivirus to spot.",
    why: "A backdoor that builds its payloads on the fly, in memory, is built to outlast the defences that look for files."
  },
  {
    id: "vite-critical-flaw-havoc-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "A critical Vite flaw is being used to plant a command-and-control framework",
    summary: "Threat actors are exploiting a critical flaw in Vite, the frontend build tool and development server, to deliver a Rust-based shellcode loader that installs the Havoc command-and-control framework on compromised hosts. The flaw, CVE-2026-140097, is an improper escaping issue rated 9.1 out of 10, and the payload is hidden inside battery chemistry data to dodge detection.",
    why: "Developer tooling keeps proving to be a soft target: compromise the build step and you reach everything it ships."
  },
  {
    id: "github-enterprise-data-breach-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "GitHub confirms enterprise customer data was exposed in a breach",
    summary: "GitHub says the May supply chain attack on the company exposed information that some of its enterprise customers had supplied to it, in a breach affecting about 4,300 internal repositories. The disclosure, made on 11 December, adds enterprise customer data to an incident first reported months ago.",
    why: "A breach of the platform that hosts so much of the world's code inevitably reaches the customers who trusted it with their own data."
  },
  {
    id: "exchange-apim-actively-exploited-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Two Microsoft flaws are being exploited in the wild right now",
    summary: "A spoofing flaw in Microsoft Exchange Server, CVE-2026-145693, is being exploited in the wild, letting a crafted email run scripts in a victim's Outlook Web Access session, and Microsoft has re-enabled an emergency mitigation while no permanent fix ships. Separately, a privilege escalation flaw in Azure API Management, CVE-2026-139934, is actively exploited to perform admin operations and steal API credentials, and customers must rotate exposed secrets.",
    why: "Two actively exploited Microsoft flaws in one week, one in email and one in the API layer, means patching and credential rotation cannot wait."
  },
  {
    id: "woolworths-everyday-rewards-suspended-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Woolworths suspends its rewards programme after a database breach",
    summary: "Australian supermarket group Woolworths has suspended its Everyday Rewards programme after criminals reached the customer database, which covers about 14 million members. The company confirmed unauthorised access to the database, and the suspension is a precaution while the incident is investigated.",
    why: "A loyalty database holding 14 million people's details is a prime target, and suspending the programme shows how seriously the company is taking it."
  },
  {
    id: "doordash-breach-ai-tools-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "DoorDash says attackers used AI tools in a customer data breach",
    summary: "DoorDash says customer names, phone numbers, email addresses and delivery addresses were exposed in a breach in which the attackers used AI tools. The incident spans the United States, Canada, Australia and New Zealand, and the company says no card data or passwords were reported exposed.",
    why: "Attackers using AI to speed up a breach is now showing up in the disclosure itself, not just in the threat reports."
  },
  {
    id: "foxconn-cyberattack-whitearmor-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Foxconn confirms a cyberattack as extortionists claim 55GB of data",
    summary: "Taiwanese electronics giant Foxconn has confirmed a cyberattack compromising several of its servers, while the WhiteArmor extortion group claims to have stolen 55 gigabytes of data, including employee records, supplier information and factory access records, and is demanding a $15 million ransom. The claims remain unverified.",
    why: "The world's largest contract electronics maker being hit puts factory access records and supplier data in the hands of extortionists."
  },
  {
    id: "orjson-unpatched-critical-flaws-2026-12-13",
    cat: "Cybersecurity",
    date: "2026-12-13",
    title: "Critical flaws in a JSON library used 8 million times a day have no fix",
    summary: "Trail of Bits and OpenAI independently found and published critical vulnerabilities in orjson, a JSON serialisation library downloaded about 8 million times a day and pulled in by roughly 20,000 packages, and the flaws remain unpatched. The library's reach means many projects may depend on it without knowing.",
    why: "A small, fast library sitting deep in the dependency tree is exactly where an unpatched flaw does the most damage."
  },
  {
    id: "jpmorgan-infleqtion-30-logical-qubits-2026-12-13",
    cat: "Quantum Computing",
    date: "2026-12-13",
    title: "JPMorganChase and Infleqtion run a mortgage problem on 30 logical qubits",
    summary: "JPMorganChase and Infleqtion ran a constrained optimisation problem, packing simulated home loans into pools under balance rules, on all 30 of Infleqtion's Sqale logical qubits, reaching 89.7 percent of the best possible value. Rebuilding missing atom readings lifted the number of valid results from 13 to 22.",
    why: "A bank running a real portfolio problem on 30 logical qubits is quantum computing being tested where the money actually is."
  },
  {
    id: "nvidia-surface-code-ai-predecoder-2026-12-13",
    cat: "Quantum Computing",
    date: "2026-12-13",
    title: "Nvidia details an AI pre-decoder that works in under a microsecond",
    summary: "Nvidia has described a surface-code AI pre-decoder architecture that decodes error syndromes in parallel in under a microsecond, learning the noise patterns of the hardware as it goes. Fast decoding matters because error-correction decisions have to land before the next operation fires, or the whole computation stalls.",
    why: "Error correction is the bottleneck for useful quantum computing, and shaving decoding down to sub-microsecond speeds attacks it directly."
  },
  {
    id: "france-proqcima-phase2-finalists-2026-12-13",
    cat: "Quantum Computing",
    date: "2026-12-13",
    title: "Three French quantum firms advance in the national sovereign programme",
    summary: "Alice and Bob, Quandela and Quobly have advanced as the three finalists into Phase 2 of France's PROQCIMA sovereign quantum computing programme, which aims to build nationally controlled quantum capability. The three take different hardware paths, from cat qubits to photonic and silicon-spin machines.",
    why: "Governments are now picking national champions for quantum hardware the way they once did for aerospace."
  },
  {
    id: "gsma-qcentroid-quantum-playbook-2026-12-13",
    cat: "Quantum Computing",
    date: "2026-12-13",
    title: "Mobile operators get a quantum playbook for cutting network energy",
    summary: "GSMA Foundry and QCentroid have launched a quantum playbook and discovery sandbox where mobile operators test quantum approaches to problems such as sleep-mode scheduling to cut network energy, with BT and Vodafone already involved and Telefonica Germany testing site planning.",
    why: "Quantum computing's first customers may be network operators looking for energy savings, not just researchers chasing speedups."
  },
  {
    id: "motorola-signature-27-india-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "Motorola launches its premium Signature 27 phone in India",
    summary: "Motorola has launched the Signature 27 in India, expanding its premium smartphone lineup with a focus on photography, performance and agentic AI features powered by Gemini Intelligence. The phone goes on sale from 16 December through Flipkart, Motorola's own store, Reliance Digital and other retailers, alongside a new Moto Watch Ultra wearable.",
    why: "Motorola is betting that on-device AI assistance is now a premium-phone selling point, not a side feature."
  },
  {
    id: "xiaomi-18-pro-india-january-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "Xiaomi's 18 Pro is unveiled in China and booked for India in January",
    summary: "The Xiaomi 18 Pro was unveiled in China on 10 December, and the company has now confirmed it will arrive in India on 7 January 2027, bringing its numbered Pro flagship series back to India after a gap of more than three years. Pricing has not been announced, but the phone will come in white, velvet red and cosmic blue.",
    why: "A flagship returning to India after three years away shows how much the premium market there has grown."
  },
  {
    id: "hp-elitebook-elitepad-g2i-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "HP unveils its thinnest commercial Windows tablet",
    summary: "HP has announced the ElitePad G2i, which it describes as the world's thinnest commercial Windows tablet in the 13-inch category, alongside new EliteBook X G3i laptops with Intel's upcoming Core Ultra Series 4 processors delivering up to 70 trillion operations per second of neural processing. The tablet arrives in January 2027 starting at $2,719 with its folio keyboard and pen included, while the laptops follow in March.",
    why: "Business hardware is now sold on AI performance numbers first, with thinness as the tiebreaker."
  },
  {
    id: "samsung-smart-monitor-m9-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "Samsung's new Smart Monitor M9 brings QD-OLED to the desk",
    summary: "Samsung has unveiled the Smart Monitor M9 with a QD-OLED display, a 165Hz refresh rate and Nvidia G-Sync support, plus AI-powered features and up to seven years of OS updates. Samsung also refreshed its Smart Monitor M8 and M7 models, both now offering 32-inch 4K screens and AI capabilities.",
    why: "QD-OLED moving into smart monitors blurs the line between a work display and a gaming screen."
  },
  {
    id: "apple-managed-financing-iphone-restriction-2026-12-13",
    cat: "Technology",
    date: "2026-12-13",
    title: "Apple lets lenders remotely restrict an iPhone bought on finance",
    summary: "Apple is rolling out Managed Financing, a setup that allows approved lenders to remotely switch an iPhone into Restricted Mode if the buyer falls behind on monthly payments. The feature gives lenders a direct lever over the device itself, rather than relying on collections alone.",
    why: "A phone that can be remotely limited by its lender raises new questions about who really controls a device you are still paying for."
  },
  {
    id: "nano-banana-3-object-editing-2026-12-13",
    cat: "AI Research",
    date: "2026-12-13",
    title: "Google's Nano Banana 3 lets you edit single objects in an image",
    summary: "Google has launched its Nano Banana 3 image model with an updated image generation experience in the Gemini app, letting users edit individual objects within an image rather than regenerating the whole picture. The model supports transparency and layers, and keeps multi-turn edits more consistent than its predecessor.",
    why: "Image editing is moving from whole-picture regeneration to precise, object-level changes, which is what real editing work actually needs."
  }
];
