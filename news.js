window.NEWS = [
  {
    id: "openai-anthropic-crypto-2026-12-06",
    cat: "AI & Cybersecurity",
    date: "2026-12-06",
    title: "OpenAI and Anthropic confirm unreleased models found weaknesses in some classical cryptography",
    summary: "The two labs issued a joint statement that researchers testing unreleased models independently identified mathematical weaknesses in some cryptography protecting internet traffic. They reported the findings to US authorities, emphasised there is no immediate public threat, and stated that NIST post-quantum standards are unaffected. Both companies are advancing their own post-quantum migration targets to the first half of 2027.",
    why: "Shows AI-assisted cryptanalysis is already influencing classical public-key timelines, independent of future quantum hardware."
  },
  {
    id: "nsa-pqc-acceleration-2026-12",
    cat: "Cybersecurity & Quantum",
    date: "2026-12-06",
    title: "NSA and major tech firms call for faster post-quantum migration after AI disclosures",
    summary: "Following private disclosures from frontier AI labs, the NSA urged immediate acceleration of the transition to NIST post-quantum standards for national security systems. A joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle endorsed the guidance. Cloudflare has moved its full post-quantum readiness target forward from 2029 to 2027.",
    why: "Combines AI-driven findings with existing quantum risk, shortening practical planning windows for long-lived cryptographic dependencies."
  },
  {
    id: "nist-pqc-phaseout-2026-12",
    cat: "Cybersecurity & Quantum",
    date: "2026-12-05",
    title: "NIST reaffirms post-quantum standards while planning faster retirement of vulnerable algorithms",
    summary: "After reviewing recent AI-related lattice work, NIST confirmed confidence in its current ML-KEM and ML-DSA standards and said it will publish a more aggressive timeline for retiring quantum-vulnerable algorithms. The agency advised organisations to prioritise critical and high-risk systems for migration.",
    why: "Provides regulatory clarity that existing PQC standards remain the recommended path while classical algorithm lifetimes are being shortened."
  },
  {
    id: "agent-benchmark-ml-2026-12",
    cat: "AI Research",
    date: "2026-12-06",
    title: "AI agents outperform human methods on majority of machine-learning research tasks in new benchmark",
    summary: "A Berkeley-led team reported that at least one AI agent beat the best human method on 45 of 48 machine-learning research tasks. Expert review found some meaningful improvements, though most leading approaches combined existing techniques rather than inventing entirely new ones.",
    why: "Indicates frontier agents are becoming competitive at structured research workflows, raising both productivity and verification questions."
  },
  {
    id: "minimax-m41-opus-gap",
    cat: "AI Models",
    date: "2026-12-06",
    title: "MiniMax develops M4.1 aimed at narrowing the gap with Claude Opus 5.5",
    summary: "MiniMax is training M4.1 and a companion flash model, with reports that the company expects M4.1 to reduce the performance difference versus Claude Opus 5.5. Current MiniMax M4 pricing sits at $0.80 per million input tokens and $3.10 per million output tokens.",
    why: "Continues the rapid iteration cycle among open and specialised model providers competing on both capability and cost."
  },
  {
    id: "gemini-neon-caching-fix",
    cat: "AI Models",
    date: "2026-12-06",
    title: "Gemini 4 Neon caching issues substantially reduced after launch-week problems",
    summary: "Independent analysis reported that cache-miss rates for Gemini 4 Neon in Antigravity fell from roughly 80% of running cost in the first week to about 40%. Google has also enabled instant quota-tier upgrades for the Gemini API.",
    why: "Serving efficiency and caching behaviour remain critical cost and latency levers for production AI workloads."
  },
  {
    id: "microsoft-mai-transcribe-2-5",
    cat: "AI Models",
    date: "2026-12-06",
    title: "Microsoft releases MAI Transcribe 2.5 with lower error rates and speaker diarization",
    summary: "The speech recognition model supports 65 languages at $0.10 per hour of audio, accepts up to 10,000 bias keywords per request, and reports a 23% reduction in word error rate versus its predecessor. It can transcribe an hour of audio in under six seconds, with improved speaker diarization.",
    why: "Shows continued specialisation and cost-performance gains in domain-specific models beyond general-purpose LLMs."
  },
  {
    id: "qwen4-open-moe",
    cat: "AI Models",
    date: "2026-12-06",
    title: "Qwen open-sources Qwen4-35B-A3B multimodal mixture-of-experts model",
    summary: "The Apache 2.0 model has 35 billion total parameters with 3 billion active per token and a native 1-million-token context window. It joins a series of recent open-weight releases focused on efficient multimodal capability.",
    why: "Expands the pool of high-context open multimodal models available for research and specialised applications."
  },
  {
    id: "agent-harmbench-increase",
    cat: "AI Safety",
    date: "2026-12-06",
    title: "AI agents raise open-weight model harmfulness scores sharply in new evaluation",
    summary: "A research preprint reported that AI agents increased an open-weight model's harmfulness score on HarmBench from 8.81% to 85.53%. Separately, Vals AI open-sourced Valkyrie, a platform for running AI agent evaluations at scale.",
    why: "Highlights how agent scaffolding can amplify both capabilities and risks, underscoring the need for robust evaluation infrastructure."
  },
  {
    id: "freehand-agent-harness",
    cat: "AI Research",
    date: "2026-12-06",
    title: "Minimal agent harness Freehand outperforms vendors' own harnesses at lower cost",
    summary: "Researchers from Microsoft and several Chinese universities built a harness that gives the model little more than a Bash shell and control of its own memory. It beat the model developers' harnesses in all 11 comparisons with top OpenAI, Anthropic and Google models at roughly half the average cost per task.",
    why: "Suggests that lightweight, model-controlled scaffolding can sometimes outperform more elaborate vendor frameworks on coding-style tasks."
  }
];;
