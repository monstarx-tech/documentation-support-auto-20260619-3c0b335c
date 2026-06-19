export interface SiteContent {
  brandName: string;
  tagline: string;
  description: string;
  targetAudience: string;
  location: string;
  contactEmail: string;
  services: string;
  
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    painParagraph: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    trustNote: string;
    beforeLabel: string;
    beforeImage: string;
    beforeText: string;
    afterLabel: string;
    afterImage: string;
    afterText: string;
  };

  diagnostic: {
    title: string;
    description: string;
    steps: Array<{
      day: string;
      problem: string;
      metric: string;
      solutionHint: string;
    }>;
    summaryCard: {
      title: string;
      triggersTitle: string;
      triggers: string[];
      footerNote: string;
    };
  };

  framework: {
    badge: string;
    title: string;
    description: string;
    mapCard: {
      title: string;
      phases: Array<{
        name: string;
        description: string;
        outputs: string[];
      }>;
    };
    detailCard1: {
      category: string;
      title: string;
      bullets: string[];
    };
    detailCard2: {
      category: string;
      title: string;
      bullets: string[];
    };
  };

  gallery: {
    title: string;
    intro: string;
    items: Array<{
      id: string;
      type: 'before' | 'after';
      label: string;
      title: string;
      imageUrl: string;
      caption: string;
    }>;
    thumbnails: Array<{
      title: string;
      imageUrl: string;
      description: string;
    }>;
  };

  engagement: {
    title: string;
    intro: string;
    modes: Array<{
      name: string;
      whoFor: string;
      timeline: string;
      deliverables: string[];
      recommended: boolean;
    }>;
    ctaBar: {
      compareText: string;
      sampleText: string;
      sampleEmailSubject: string;
      compareList: Array<{
        feature: string;
        audit: boolean;
        rebuild: boolean;
        governance: boolean;
      }>;
    };
  };

  outcomes: {
    title: string;
    intro: string;
    metrics: Array<{
      value: string;
      label: string;
      explanation: string;
    }>;
    stories: Array<{
      clientType: string;
      challenge: string;
      intervention: string;
      result: string;
    }>;
    ndaReassurance: string;
  };

  ctaStrip: {
    text: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    durationNote: string;
  };
}

export const siteContent: SiteContent = {
  brandName: "Clearline Docs Studio",
  tagline: "Turn your docs into your best support agent.",
  description: "Clearline Docs Studio is a boutique documentation and support-experience studio for B2B SaaS teams. It blends technical writing, information architecture, and UX design to turn fragmented API references, onboarding guides, and support articles into a cohesive, branded knowledge base that actually deflects tickets.",
  targetAudience: "Heads of Support, Documentation Leads, and Product Managers at mid-sized B2B SaaS companies with complex products and overloaded support teams.",
  location: "Remote-first, headquartered in Amsterdam, Netherlands",
  contactEmail: "hello@clearlinedocs.studio",
  services: "Documentation audits, knowledge base IA redesign, API & developer docs structuring, in-product help patterns, support playbooks, and long-term docs governance.",
  
  hero: {
    badge: "DOCUMENTATION SYSTEMS DESIGN",
    headline: "Docs that quietly close your support tickets.",
    subheadline: "We redesign your knowledge base, API reference, and in-app help so customers find answers before they ever hit ‘Contact support’.",
    painParagraph: "Most support backlogs aren't full because of a buggy product. They are full because your documentation is a dense, hard-to-navigate graveyard of legacy articles. We step in to analyze your ticket patterns, redesign your information architecture, and rewrite your articles into clear steps that solve problems in real-time.",
    primaryCtaText: "Book a documentation audit",
    secondaryCtaText: "See how we clean up docs",
    trustNote: "Built for growing B2B SaaS teams with complex products.",
    beforeLabel: "Before — Fragmented & Scattered",
    beforeImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    beforeText: "Disorganized guides and long blocks of text force users to give up and open high-cost support tickets.",
    afterLabel: "After — Structured & Searchable",
    afterImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    afterText: "A high-trust, guided support environment that allows users to instantly self-solve complex queries."
  },

  diagnostic: {
    title: "Review Last Week's Tickets.",
    description: "Here's where your current docs are quietly failing your support team and frustrating users day after day.",
    steps: [
      {
        day: "Monday",
        problem: "Same onboarding questions asked 17 separate times.",
        metric: "43% of tickets",
        solutionHint: "Could have been deflated by a 1-page quickstart guide on the homepage."
      },
      {
        day: "Tuesday",
        problem: "Users can't find how to set up the Webhook integration.",
        metric: "29% of technical cases",
        solutionHint: "The article search keyword triggers return zero useful results."
      },
      {
        day: "Wednesday",
        problem: "Outdated pricing macro sent out by 4 different support agents.",
        metric: "12% of agent confusion",
        solutionHint: "No automated syncing between documentation updates and support macros."
      },
      {
        day: "Thursday",
        problem: "Enterprise client requests custom PDF due to hard API access.",
        metric: "8 hours of engineering time",
        solutionHint: "The developer reference hasn't been updated since last major release."
      },
      {
        day: "Friday",
        problem: "Users hit a brick wall during team roles configuration.",
        metric: "35% drop-off",
        solutionHint: "No in-app contextual link guiding the user to the correct setup page."
      }
    ],
    summaryCard: {
      title: "The Common Thread",
      triggersTitle: "You likely need structured docs as a system, if:",
      triggers: [
        "No clear information architecture (IA) keeps users clicking in circles.",
        "Product updates ship regularly but help center is 6 months behind.",
        "Your help center has 300+ legacy articles with zero structural hierarchy.",
        "Support macros exist entirely in isolation from official documentation."
      ],
      footerNote: "SaaS support shouldn't be an answering service for issues that can be solved by an elegant, scannable handbook."
    }
  },

  framework: {
    badge: "THE CLEARLINE FORMULA",
    title: "The Clearline Support-Ready Docs Framework",
    description: "We don't just write copy. We build complete, high-trust documentation systems designed to map human questions to exact solutions.",
    mapCard: {
      title: "Our Structured Process",
      phases: [
        {
          name: "1. Ticket Audit",
          description: "Analyze your support backlog to map queries to content gaps.",
          outputs: ["Ticket category matrix", "Content gap report"]
        },
        {
          name: "2. Architecture Design",
          description: "Redesigned taxonomy, category paths, and search journeys.",
          outputs: ["Navigation schema", "Search layout blueprint"]
        },
        {
          name: "3. Precision Rewrite",
          description: "Convert cluttered articles into scannable, outcome-focused guides.",
          outputs: ["High-service template", "Polished core articles"]
        },
        {
          name: "4. Support Patterns",
          description: "Align support macros and in-product help triggers to documentation.",
          outputs: ["Macro-to-article library", "In-app context links"]
        },
        {
          name: "5. Active Governance",
          description: "Keep the knowledge base updated synchronously with product releases.",
          outputs: ["Release-readiness guide", "Style standards notebook"]
        }
      ]
    },
    detailCard1: {
      category: "TAXONOMY & ARCHITECTURE",
      title: "Eliminating Search Panic",
      bullets: [
        "Designing intuitive hierarchies mapped to user mental models.",
        "Clear priority pathways (Admin, API, Core Setup, Billing).",
        "Configuring taxonomy keywords so internal search actually returns the right helper.",
        "Standardizing naming rules so users don't encounter conflicting terms."
      ]
    },
    detailCard2: {
      category: "SCANNER-FRIENDLY REWRITES",
      title: "Writing for the Anxious User",
      bullets: [
        "Stripping out conversational filler to target swift resolution.",
        "Using bold action triggers, step lists, and visual alert blocks.",
        "Structuring code examples and JSON snippets for quick copy-paste utility.",
        "Placing a single action prompt at the end of every tutorial."
      ]
    }
  },

  gallery: {
    title: "See the Difference Structure Makes.",
    intro: "We transform cluttered, text-heavy support dumps into beautiful, guided knowledge bases.",
    items: [
      {
        id: "img-1-before",
        type: "before",
        label: "Before: Crowded Help Center",
        title: "Competing categories, zero structural index",
        imageUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
        caption: "Resulted in 43% of users abandoning search and opening high-cost tickets immediately."
      },
      {
        id: "img-1-after",
        type: "after",
        label: "After: Guided Entry Points",
        title: "Top user journeys elevated and prioritized",
        imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        caption: "Prioritized paths for 'Onboarding' and 'Billing Setup' reduced onboarding tickets by 28% in 30 days."
      },
      {
        id: "img-2-before",
        type: "before",
        label: "Before: Complex Developer Reference",
        title: "Drowning developers in abstract parameters",
        imageUrl: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
        caption: "Users could not copy examples easily, forcing complex email exchanges with developers."
      },
      {
        id: "img-2-after",
        type: "after",
        label: "After: Dual-pane Interactive Reference",
        title: "Unified layout combining structure & copy-paste blocks",
        imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
        caption: "Clean syntax highlighting, interactive curl testing, and clean sidebar indices."
      }
    ],
    thumbnails: [
      {
        title: "In-product contextual advice banner snippet layout",
        imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        description: "Inline alert guidelines designed to match SaaS dark/light UI frameworks, deflecting simple how-to-click inputs."
      },
      {
        title: "Information Architecture visual flow whiteboard drafting",
        imageUrl: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80",
        description: "Mapping client data models to elegant nested folders to simplify complex user paths."
      }
    ]
  },

  engagement: {
    title: "Work with us the way your team needs.",
    intro: "Choose the documentation service mode that fits your stage, support velocity, and product complexity.",
    modes: [
      {
        name: "Snapshot Audit",
        whoFor: "Support leaders who suspect their documentation is failing but need an expert blueprint to fix it internal-first.",
        timeline: "Delivery in 2 weeks",
        deliverables: [
          "Complete Content & Help Center Inventory",
          "Information Architecture (IA) & Search Critique",
          "Top 20 ticket backlog mapping to key gap list",
          "Prioritized 30-day rewrite checklist"
        ],
        recommended: false
      },
      {
        name: "Knowledge Base Rebuild",
        whoFor: "Teams launching a major product version, moving help platforms, or swamped by simple support tickets.",
        timeline: "Collaborative 6–8 week engagement",
        deliverables: [
          "Complete Sitemap & Taxonomy redesign",
          "Rewrite of up to 45 core help articles",
          "Interactive API reference layout structure",
          "Support macro-to-article code integration",
          "Reusable documentation components library"
        ],
        recommended: true
      },
      {
        name: "Continuous Governance",
        whoFor: "Rapidly shipping B2B SaaS companies who need their docs to move synchronously with weekly releases.",
        timeline: "Ongoing partnership (Retainer)",
        deliverables: [
          "Monthly product release documentation sync",
          "Backlog grooming based on ticket trends Analytics",
          "Custom onboarding guide creation for new features",
          "Continuous help center SEO/search mapping",
          "Support agents tool training & alignment"
        ],
        recommended: false
      }
    ],
    ctaBar: {
      compareText: "Need something highly specific?",
      sampleText: "Request a sample audit report",
      sampleEmailSubject: "Requesting Clearline Docs Studio Sample Audit Report",
      compareList: [
        { feature: "Support Backlog Analysis", audit: true, rebuild: true, governance: true },
        { feature: "Sitemap & IA Redesign", audit: true, rebuild: true, governance: true },
        { feature: "Full Content Rewriting", audit: false, rebuild: true, governance: true },
        { feature: "Custom API Doc Structure", audit: false, rebuild: true, governance: true },
        { feature: "Monthly Release Integration", audit: false, ...{ rebuild: false, governance: true } }
      ]
    }
  },

  outcomes: {
    title: "Tangible Support Deflection.",
    intro: "We don't count vanity metrics. We measure documentation performance by how it unburdens your human support specialists.",
    metrics: [
      {
        value: "28%",
        label: "ticket deflection in 90 days",
        explanation: "Fewer simple questions means your support engineers focus on genuine tech incidents."
      },
      {
        value: "40%",
        label: "faster time-to-first-answer",
        explanation: "Agents use our structured internal articles to find and send verified responses instantly."
      },
      {
        value: "3x",
        label: "article engagement rate surge",
        explanation: "Customers actually read beautifully formatted, scannable tutorials rather than closing the tab."
      }
    ],
    stories: [
      {
        clientType: "Enterprise Billing Platform, 120 support agents",
        challenge: "Drowned in complex webhook and signature validation setup queries from developers.",
        intervention: "We extracted hidden PDF guides into a dual-pane interactive API reference and created 5 copy-ready webhook snippets.",
        result: "Reduced advanced API support volume by 37% and slashed technical sales demonstration friction."
      },
      {
        clientType: "Medical CRM SaaS, 35 agents",
        challenge: "High friction during HIPAA setup forced manual account onboarding reviews.",
        intervention: "Designed a step-by-step checklist article with visual callouts and synced support macros to link directly to steps.",
        result: "Onboarding stage time dropped from 7 days to under 2 hours, saving 30+ team hours weekly."
      },
      {
        clientType: "Logistics Analytics Tool, 15 agents",
        challenge: "Constant releases left the team with 150 outdated articles and angry billing emails.",
        intervention: "Implemented our Continuous Governance pattern, audited core journeys, and redesigned the central dashboard homepage index.",
        result: "Help center search abandonment fell to a low of 8%, meaning users easily found the answers self-service."
      }
    ],
    ndaReassurance: "All client metrics and setups are fully anonymized to comply with Strict Enterprise NDA guidelines."
  },

  ctaStrip: {
    text: "Show us last week's tickets and we’ll show you what your docs are missing.",
    primaryCtaText: "Request a docs & support audit",
    secondaryCtaText: "View sample audit outline",
    durationNote: "Starts with a 15-minute diagnostic call. No shared database access required."
  }
};
