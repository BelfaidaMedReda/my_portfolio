/**
 * @typedef {Object} BlogMetadata
 * @property {string} slug
 * @property {string} title
 * @property {string} summary
 * @property {string} date
 * @property {string} category
 * @property {string} content - Markdown filename in content/blogs
 * @property {string} [mention]
 * @property {string} [externalUrl]
 */

/** @type {BlogMetadata[]} */
export const blogs = [
  {
    slug: "tiny-interaction-models",
    title: "Tiny Interaction Models",
    summary:
      "Post-training a small model to follow a live stream of typing and learn when to act or stay quiet.",
    date: "Jun 2026",
    category: "Research",
    content: "tiny_interaction_models.md",
  },
  {
    slug: "understanding-ppo",
    title: "Understanding PPO",
    summary:
      "A practical introduction to clipped policy optimization and advantage estimation.",
    date: "May 2026",
    category: "Reinforcement Learning",
    content: "understanding_ppo.md",
  },
  {
    slug: "frontierswe",
    title: "FrontierSWE",
    summary:
      "An ultra long-horizon benchmark for coding agents doing engineering and research work.",
    date: "Apr 2026",
    category: "Research",
    mention:
      "Mentioned in: Opus 4.6, Fable/Mythos, GLM-5.2, Kimi K3, Modular, Thoughtful Lab, Prime Intellect",
    content: "frontierswe.md",
  },
  {
    slug: "nova-act",
    title: "Nova Act",
    summary:
      "Reinforcement-learning work for the browser-use model as a research intern.",
    date: "Dec 2025",
    category: "Research",
    mention: "Research internship at Amazon AGI, Mentioned in Amazon Science",
    content: "nova_act.md",
  },
  {
    slug: "llms-own-compression",
    title: "LLMs can invent their own compression",
    summary:
      "An RL setup in which language models learn their own compact codebooks.",
    date: "Nov 2025",
    category: "Research",
    mention: "Mentioned in: Deep Learning with Yacine",
    content: "llms_own_compression.md",
  },
  {
    slug: "natural-deception",
    title: "Natural Deception in Hidden-Information Games",
    summary:
      "Hidden-information games for studying deceptive behavior learned from reward.",
    date: "Nov 2025",
    category: "Research",
    content: "natural_deception.md",
  },
  {
    slug: "llink",
    title: "LLINK: Cross-Lingual Alignment via Encoder Injection",
    summary:
      "Cross-lingual alignment through the transfer of representations for low-resource languages.",
    date: "Oct 2025",
    category: "Research",
    mention: "With Cobere Labs",
    content: "llink.md",
  },
];

export function getBlog(slug) {
  return blogs.find((blog) => blog.slug === slug);
}
