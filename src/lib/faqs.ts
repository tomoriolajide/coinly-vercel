export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; label: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        q: "What is Coinly?",
        a: "Coinly is an app for sending, receiving and holding crypto. You can pay friends in seconds, swap between coins at low cost and track the market, all from one wallet.",
      },
      {
        q: "Which countries is Coinly available in?",
        a: "Coinly is live in the UK, the EU, Nigeria, Ghana, Kenya and South Africa. We add new countries as we receive the licences to operate there.",
      },
      {
        q: "Do I need any crypto experience?",
        a: "No. Coinly is designed for first-time buyers as well as seasoned traders. Every screen explains what will happen before you confirm anything.",
      },
      {
        q: "Is the app free to download?",
        a: "Yes. The app is free on iOS and Android, and opening an account costs nothing. You only pay small network and swap fees when you move coins.",
      },
    ],
  },
  {
    id: "payments",
    label: "Payments",
    items: [
      {
        q: "What types of accounts can I open with Coinly?",
        a: "You can open a personal account in minutes. Business accounts, with multiple team members and a company card, are available after a short extra verification step.",
      },
      {
        q: "How long does it take to send coins?",
        a: "Transfers between Coinly users are instant. Sending to an external wallet depends on the network: usually under a minute for Solana and USDC, and a few minutes for Bitcoin.",
      },
      {
        q: "What are the fees?",
        a: "Sending to another Coinly user is free. Swaps cost 0.5%, and external transfers pass on the network fee with no mark-up. You always see the total before you confirm.",
      },
      {
        q: "How are the coins stored? What is the security and insurance?",
        a: "Most assets are held in cold storage with our custodial partners, who carry over $200M in insurance against hacks and theft. Your account is protected with encryption, biometrics and multi-factor authentication.",
      },
      {
        q: "How do I add money to my account?",
        a: "Top up by bank transfer or debit card. Deposits of up to $5,000 are available to trade instantly while your bank transfer clears.",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      {
        q: "Which coins can I buy and hold?",
        a: "Bitcoin, Ethereum, Solana, USDC, USDT, BNB, TON and more. We list new assets only after an internal security and liquidity review.",
      },
      {
        q: "Can I set price alerts?",
        a: "Yes. Tap the bell on any coin to get notified when it crosses a price or moves by a percentage you choose.",
      },
      {
        q: "Do you offer a card?",
        a: "The Coinly card lets you spend your balance anywhere that accepts Visa. You can freeze and unfreeze it from the app at any time.",
      },
    ],
  },
  {
    id: "career",
    label: "Career",
    items: [
      {
        q: "Is Coinly hiring?",
        a: "Yes. We hire across engineering, design, compliance and customer care. Send us a note through the contact form with the role you are interested in.",
      },
      {
        q: "Can I work remotely?",
        a: "Most roles are remote-friendly within two hours of GMT. We meet in person a few times a year.",
      },
      {
        q: "What does the interview process look like?",
        a: "An intro call, a practical exercise that reflects the real work, and a final conversation with the team. We aim to give you a decision within two weeks.",
      },
    ],
  },
  {
    id: "care",
    label: "Customer care",
    items: [
      {
        q: "I'm new to crypto. What kind of support can I get?",
        a: "Our help centre covers the basics in plain English, and our support team is available 24/7 in the app chat. New customers also get a guided first transfer.",
      },
      {
        q: "How do I contact support?",
        a: "Open the app and tap Help, or use the contact form on this site. We reply to most messages within an hour.",
      },
      {
        q: "How do I close my account?",
        a: "Withdraw or send your remaining balance, then go to Settings → Account → Close account. We'll email a confirmation once it's done.",
      },
    ],
  },
];
