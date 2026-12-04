// English metadata for post listings, feeds, and page descriptions.
export const englishPosts: Partial<Record<string, { title: string; description: string; thumbnailAlt?: string; decisions?: string[] }>> = {
  'hello-withhuman': {
    title: 'Introducing the WithHuman Tech Blog',
    description: 'What WithHuman does and what we plan to share about building a security engine for AI coding agents.',
  },
  'hongseo-first-post': {
    title: 'Why Did We Choose Microservices?',
    description: 'The architectures we considered before building WithHuman and the trade-offs that led us to microservices.',
    thumbnailAlt: 'Illustration for the microservices article',
  },
  'finding-the-voice-behind-the-agent': {
    title: 'Is the User Who Approved the Action Always at Fault?',
    description: 'Three principles WithHuman uses to trace an agent action back to the inputs that influenced it and determine whether it follows the user’s request.',
    thumbnailAlt: 'Two blue question marks on a white background',
  },
  'why-agents-keep-getting-fooled': {
    title: 'Why Do Agents Fall for Indirect Prompt Injection?',
    description: 'Why untrusted content can influence an agent’s next action, and how defenses try to keep those actions within the user’s intent.',
    thumbnailAlt: 'System messages, tool results, and webpage text combined into a single token stream',
  },
  'mini-pickle-implementation': {
    title: 'Building a Miniature Pickle',
    description: 'How we built a local test environment inspired by Pickle, with device encryption, an isolated browser, and a mock storefront.',
    thumbnailAlt: 'The Pickle AI agent character sitting at a laptop',
  },
  'mini-pickle-payment-attack-defense': {
    title: 'Testing Payment Security in Mini Pickle',
    description: 'What we learned about payment approvals while testing a local shopping assistant and integrating WithHuman.',
    thumbnailAlt: 'The Pickle AI agent character sitting at a laptop',
  },
  'lazarus-2hop-import-s1ngularity-defense': {
    title: 'What a Lazarus Supply-Chain Case Taught Us About Agent Security',
    description: 'A look at the limits of code review in a supply-chain incident and how WithHuman evaluates agent actions before execution.',
    thumbnailAlt: 'Illustration of WithHuman tracing a package dependency chain',
  },
  'venv-pth-full-killchain-defense': {
    title: 'Python Virtual Environments and AI Agent Security',
    description: 'Why reviewing a script alone cannot establish that its runtime is safe, and where pre-execution checks can help.',
    thumbnailAlt: 'Illustration of WithHuman monitoring a Python virtual environment',
  },
  'week-00': {
    title: 'Week 0 · Choosing What to Build',
    description: 'We chose AI coding agent security as our focus and committed to recording our decisions each week.',
    decisions: [
      'Focus on AI coding agent security',
      'Record our decisions and reasons every week',
      'Build something that runs by the end',
    ],
  },
};
