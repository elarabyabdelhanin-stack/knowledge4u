// ============================================================
//  POSTS DATABASE — أضف مقالاتك هنا
//  لإضافة مقال جديد: انسخ الكتلة { ... } وعدّل البيانات
// ============================================================

const POSTS = [
  {
    id: 1,
    title: "5 Science-Backed Techniques to Supercharge Your Memory",
    category: "Study",
    emoji: "🎓",
    date: "March 26, 2026",
    readTime: "3 min read",
    summary: "Discover methods proven by neuroscience to improve long-term retention — from spaced repetition and active recall to the Feynman Technique.",
    content: `
      <p>Learning how to learn is one of the most valuable skills you can develop. Here are five techniques that neuroscience has proven to work:</p>
      <h3>1. Spaced Repetition</h3>
      <p>Instead of cramming, review material at increasing intervals. This exploits the "spacing effect" — your brain retains information better when it's revisited over time.</p>
      <h3>2. Active Recall</h3>
      <p>Don't just re-read your notes. Close the book and try to recall what you learned. This forces your brain to strengthen memory pathways.</p>
      <h3>3. The Feynman Technique</h3>
      <p>Explain the concept in simple words as if teaching a child. If you struggle, you've found the gaps in your knowledge.</p>
      <h3>4. Interleaved Practice</h3>
      <p>Mix different topics or problem types in a single study session instead of focusing on one at a time.</p>
      <h3>5. Sleep & Consolidation</h3>
      <p>Your brain consolidates memories during sleep. A good night's sleep after studying is as important as the study session itself.</p>
    `
  },
  {
    id: 2,
    title: "How to Start Saving Even on a Tight Budget",
    category: "Economics",
    emoji: "💰",
    date: "March 25, 2026",
    readTime: "2 min read",
    summary: "The 50/30/20 rule and free tools that help you build real financial awareness from day one.",
    content: `
      <p>You don't need a high income to start saving. You need a system.</p>
      <h3>The 50/30/20 Rule</h3>
      <p>Divide your income into three buckets:</p>
      <ul>
        <li><strong>50%</strong> — Needs (rent, food, utilities)</li>
        <li><strong>30%</strong> — Wants (entertainment, dining out)</li>
        <li><strong>20%</strong> — Savings and debt repayment</li>
      </ul>
      <h3>Start Small</h3>
      <p>Even saving 5% is better than nothing. Automate your savings so you never see the money in the first place.</p>
      <h3>Track Every Purchase</h3>
      <p>Use a free app or a simple spreadsheet. Awareness alone reduces spending by 15-20% for most people.</p>
    `
  },
  {
    id: 3,
    title: "The Art of Active Listening: Build Deeper Connections",
    category: "Society",
    emoji: "🤝",
    date: "March 24, 2026",
    readTime: "3 min read",
    summary: "Active listening isn't just silence — it's full presence. Here's how to master it in 7 practical steps.",
    content: `
      <p>Most people listen to reply, not to understand. Active listening is a rare skill that transforms your relationships.</p>
      <h3>7 Steps to Active Listening</h3>
      <ol>
        <li>Put your phone away completely</li>
        <li>Make comfortable eye contact</li>
        <li>Don't interrupt — ever</li>
        <li>Ask clarifying questions</li>
        <li>Reflect back what you heard</li>
        <li>Acknowledge emotions, not just facts</li>
        <li>Resist the urge to offer solutions immediately</li>
      </ol>
      <p>Practice one step at a time. Within a week, people around you will notice the difference.</p>
    `
  },
  {
    id: 4,
    title: "10 Minutes of Walking Makes a Real Difference",
    category: "Health",
    emoji: "🏥",
    date: "March 23, 2026",
    readTime: "2 min read",
    summary: "Research reveals how short daily walks improve mood, energy levels, and long-term cardiovascular health.",
    content: `
      <p>You don't need a gym membership to improve your health. A 10-minute walk is more powerful than most people think.</p>
      <h3>What Happens in Your Body</h3>
      <p>Within minutes of walking, your body releases endorphins, your blood pressure drops, and blood flow to your brain increases by up to 15%.</p>
      <h3>Long-Term Benefits</h3>
      <ul>
        <li>Reduces risk of heart disease by 30%</li>
        <li>Improves mood and reduces anxiety</li>
        <li>Boosts creative thinking</li>
        <li>Helps regulate blood sugar</li>
      </ul>
      <h3>Make It a Habit</h3>
      <p>Attach your walk to an existing habit — right after lunch, before your morning coffee, or after dinner. Consistency matters more than duration.</p>
    `
  },
  {
    id: 5,
    title: "Inflation Explained: What It Really Means for Your Wallet",
    category: "Economics",
    emoji: "📊",
    date: "March 22, 2026",
    readTime: "3 min read",
    summary: "A plain-language breakdown of how inflation works and three habits that protect your purchasing power.",
    content: `
      <p>Inflation isn't just a news headline — it affects every purchase you make. Here's what it actually means.</p>
      <h3>What Is Inflation?</h3>
      <p>When prices rise over time, each unit of currency buys less than before. A coffee that cost $2 five years ago might cost $3.50 today.</p>
      <h3>Why Does It Happen?</h3>
      <p>Too much money chasing too few goods, supply chain disruptions, and rising production costs all contribute to inflation.</p>
      <h3>3 Ways to Protect Yourself</h3>
      <ol>
        <li><strong>Invest</strong> — cash loses value, assets tend to keep up with inflation</li>
        <li><strong>Buy durable goods early</strong> — if you need something, buy it before prices rise</li>
        <li><strong>Increase your income</strong> — a fixed salary during high inflation is effectively a pay cut</li>
      </ol>
    `
  },
  {
    id: 6,
    title: "Why Saying No Is a Healthy Social Skill",
    category: "Society",
    emoji: "🧠",
    date: "March 21, 2026",
    readTime: "2 min read",
    summary: "Setting boundaries respectfully isn't selfish — it's the foundation of sustainable relationships and wellbeing.",
    content: `
      <p>Many people struggle to say no, fearing conflict or rejection. But the inability to set limits is one of the leading causes of burnout and resentment.</p>
      <h3>Why We Can't Say No</h3>
      <p>We're wired for social approval. Saying no feels like a threat to belonging. But constantly saying yes leads to overcommitment and exhaustion.</p>
      <h3>How to Say No Respectfully</h3>
      <ul>
        <li>Be direct: "I can't commit to that right now."</li>
        <li>Offer an alternative if you want to help</li>
        <li>You don't owe anyone a lengthy explanation</li>
        <li>Delay if needed: "Let me check my schedule."</li>
      </ul>
      <p>People who respect your boundaries are the ones worth keeping in your life.</p>
    `
  }
];
