export interface HelpArticle {
  q: string;
  a: string;
}

export interface HelpSection {
  id: string;
  title: string;
  icon: string;
  accent: string; // hex
  accentPale: string; // hex with alpha
  articles: HelpArticle[];
}

export const HELP_SECTIONS: HelpSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: "✦",
    accent: "#89B4C9",
    accentPale: "#89B4C922",
    articles: [
      {
        q: "What is IronSharp?",
        a: "IronSharp is a daily devotional and accountability app built to help you spend real time in God's Word — alone, with a spouse or friend, or alongside a small group. Each devotional is short enough to actually finish and honest enough to matter.",
      },
      {
        q: "How do I create an account?",
        a: "Tap Sign Up on the welcome screen and continue with your email and a password. You'll verify your email, fill out a short profile, and be ready to start.",
      },
      {
        q: "Do I need to pay to use IronSharp?",
        a: "No. IronSharp is free: every plan in the library, groups of any size, one-on-one discipleship, and your Bible Journey. A Pro membership with Commute Mode is coming later, but nothing you use today will ever be taken away.",
      },
      {
        q: "What does a daily devotional look like?",
        a: "You read the specific Bible passage for that day, answer two reflection questions — one that looks inward at your heart, one that calls you toward a specific action — then write freely in the Prayer & Praise section. Most people finish in 10–15 minutes.",
      },
      {
        q: "Can I use IronSharp on more than one device?",
        a: "Yes. Sign in with the same account on any device and your progress, plans, and answers follow you.",
      },
      {
        q: "How do I switch themes?",
        a: "Go to Profile → Appearance. You can pick from Vesper, Parchment, Sage, Dusk, or Slate at any time.",
      },
    ],
  },
  {
    id: "devotionals",
    title: "Your Devotionals",
    icon: "📖",
    accent: "#5C4A3A",
    accentPale: "#5C4A3A22",
    articles: [
      {
        q: "What's inside a daily devotional?",
        a: "Each day shows the exact Bible verses referenced — not the whole chapter — so you're focused on the specific passage. Then two reflection questions and an open Prayer & Praise field where you write whatever you want to bring to God.",
      },
      {
        q: "How long does a devotional take?",
        a: "Most people finish in 10–15 minutes. There's no timer and no pressure — sit longer if you need to.",
      },
      {
        q: "What are the two reflection questions?",
        a: "The first points inward — it asks about your heart, motives, or a tension the passage exposes. The second points outward — a specific action or decision you can act on today. Neither one has a comfortable generic answer.",
      },
      {
        q: "What is the Prayer & Praise section for?",
        a: "It's an open text field. No script, no prompt telling you what to say — just space to bring whatever you have to God. Confession, gratitude, a request, or nothing but silence. It's yours.",
      },
      {
        q: "Are my answers saved?",
        a: "Yes. Your answers save automatically as you type and stay attached to that day's devotional.",
      },
      {
        q: "Where can I see past devotionals?",
        a: "Inside any devotional, tap the bookmark button at the top to see your past entries. Finished plans are under Profile → Completed Plans.",
      },
      {
        q: "What happens if I miss a day?",
        a: "Your streak resets, but your plan picks up exactly where you left off. No content is skipped or locked.",
      },
      {
        q: "Is there a read-aloud or audio option?",
        a: "It's called Commute Mode, and it's coming with Pro. It reads the passage and questions aloud, then lets you answer out loud, hands-free. Pro isn't available yet.",
      },
    ],
  },
  {
    id: "plans",
    title: "Devotional Plans",
    icon: "🗓",
    accent: "#B8A86A",
    accentPale: "#B8A86A22",
    articles: [
      {
        q: "What's a devotional plan?",
        a: "A plan walks through a book of the Bible one passage a day, with two questions to answer and space to pray. Each day builds on the last.",
      },
      {
        q: "How many personal plans can I run at once?",
        a: "One. IronSharp is built for depth, not breadth — finish what's in front of you before starting something new. Group plans are tracked separately and don't count against this limit.",
      },
      {
        q: "What's the difference between a personal plan and a group plan?",
        a: "A personal plan is yours alone. A group plan is the same plan shared with a group — each member reads the same day and the group advances together. You can even do a plan both personally and in a group at the same time; your progress tracks separately for each.",
      },
      {
        q: "How do I start a plan?",
        a: "For a personal plan, open the Plans tab and tap Start a personal plan. For a group, tap New group on the Plans tab: you'll name the group, pick its plan, and invite people, all in one flow.",
      },
      {
        q: "Where do I find new plans?",
        a: "Open the Plans tab and tap Browse the plan library. Plans are listed in Bible order, and you can search by book.",
      },
      {
        q: "What happens when I finish a plan?",
        a: "You'll see a completion screen, the plan moves to your Completed list, and your total completed count updates on your profile.",
      },
    ],
  },
  {
    id: "groups",
    title: "Groups",
    icon: "👥",
    accent: "#A89070",
    accentPale: "#A8907022",
    articles: [
      {
        q: "What is a group?",
        a: "A group is people reading the same plan together, any size you like. Each person does the day on their own time, and the group moves forward together. Groups are where IronSharp's accountability actually happens.",
      },
      {
        q: "How do I create a group?",
        a: "Open the Plans tab and tap New group. Choose Group (any size) or One-on-One (just the two of you, with discipleship tools), name it, pick a plan, and share the invite code.",
      },
      {
        q: "How does someone join my group?",
        a: "Share your group's invite code with them. They open the Plans tab, tap Join with code, and enter it. That's it.",
      },
      {
        q: "How does group day progression work?",
        a: "In groups of 10 or fewer, the group moves to the next day once everyone has finished, so no one gets left behind. Bigger groups move forward one day at a time on the calendar, so one person can't hold everyone up. Missed a day? You can still go back and read it.",
      },
      {
        q: "Where do I open my group's devotional?",
        a: "Tap the group on Home, or open the Plans tab, tap your group, and use Open Devotional.",
      },
      {
        q: "Can I assign a plan to my group?",
        a: "Yes. New group creates the group and picks its plan together. For a group that doesn't have a plan yet, open it from the Plans tab and tap Choose a plan.",
      },
      {
        q: "Who can see my answers?",
        a: "Only members of the group you submitted them in, and you can mark any answer private. Your answers are never public and never used for AI training.",
      },
      {
        q: "How do I leave a group?",
        a: "Open the group and scroll to the bottom. Choose Leave group, or if you started the group, you can end it for everyone.",
      },
    ],
  },
  {
    id: "account",
    title: "Account & Settings",
    icon: "⚙️",
    accent: "#5C8FA8",
    accentPale: "#5C8FA822",
    articles: [
      {
        q: "How do I update my name or profile?",
        a: "Open the Profile tab and tap Profile to update your display name and church information.",
      },
      {
        q: "How do I change my password?",
        a: "Sign out from the Profile tab, then on the sign-in screen tap Forgot password. We'll email you a link to set a new one.",
      },
      {
        q: "How do I delete my account?",
        a: "Open the Profile tab, scroll to the bottom, and tap Delete Account. This permanently removes your profile, answers, and group memberships. Email support@ironsharp.app if you run into any issues.",
      },
      {
        q: "Where is my data stored?",
        a: "On secure cloud infrastructure with encryption in transit and at rest. We never sell your data and never use it to train AI models.",
      },
    ],
  },
  {
    id: "membership",
    title: "Free & Pro",
    icon: "✧",
    accent: "#C49A78",
    accentPale: "#C49A7822",
    articles: [
      {
        q: "Is IronSharp really free?",
        a: "Yes. Every reading plan, groups of any size, one-on-one discipleship, your Bible Journey, and church devotionals are free, with no limits and no ads.",
      },
      {
        q: "What is Pro?",
        a: "Pro will add Commute Mode (listen and answer out loud, hands-free) and the ability to create your own devotional. It isn't available to buy yet. You can see it under Profile → Membership.",
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    icon: "🔧",
    accent: "#7A6248",
    accentPale: "#7A624822",
    articles: [
      {
        q: "The app won't load. What do I do?",
        a: "Force-quit and reopen. If it still won't load, check your internet connection, then sign out and back in. Still stuck? Email support@ironsharp.app.",
      },
      {
        q: "My group isn't advancing to the next day.",
        a: "In groups of 10 or fewer, everyone needs to finish the day before the group moves on. Open the group to see who's done. Bigger groups move forward on their own each day.",
      },
      {
        q: "I assigned a plan to my group but it still shows as personal.",
        a: "Open the devotional from your group (on Home or the Plans tab). That opens the group's copy. Opening the same plan as your personal plan shows your own progress instead.",
      },
      {
        q: "My streak disappeared.",
        a: "Streaks reset after a missed day. If you completed your devotional and the streak still dropped, email support@ironsharp.app with the date and we'll fix it.",
      },
      {
        q: "I found a bug. How do I report it?",
        a: "Email support@ironsharp.app with a short description and a screenshot if you have one. We read every message.",
      },
    ],
  },
];

export const TOTAL_ARTICLES = HELP_SECTIONS.reduce((n, s) => n + s.articles.length, 0);
