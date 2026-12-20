const templates = {
  tech: {
    label: "AI & Tech Tools",
    topics: ["hidden AI websites", "browser automation", "free AI video editors", "prompt shortcuts"],
    hashtags: "#aitools #techhacks #youtubeshorts #productivity #ai"
  },
  finance: {
    label: "Personal Finance",
    topics: ["the 50/30/20 rule", "high-yield savings", "index fund myths", "impulse spending"],
    hashtags: "#personalfinance #moneytips #investing #wealth #shorts"
  },
  fitness: {
    label: "Fitness & Health",
    topics: ["10,000 steps a day", "protein timing", "desk posture fixes", "sleep quality"],
    hashtags: "#fitnesstips #healthylifestyle #workout #wellness #reels"
  },
  motivation: {
    label: "Productivity & Mindset",
    topics: ["the 2-minute rule", "dopamine detox", "deep work blocks", "morning habits"],
    hashtags: "#productivity #mindset #selfimprovement #habits #shorts"
  },
  storytelling: {
    label: "Facts & Storytelling",
    topics: ["forgotten inventions", "psychology tricks", "billion-dollar pivots", "everyday design secrets"],
    hashtags: "#didyouknow #storytime #facts #interesting #youtubeshorts"
  }
};

const hookFormats = {
  curiosity: (topic) => `Nobody is talking about how ${topic} can save you 5 hours every single week.`,
  mistake: (topic) => `Stop doing ${topic} the hard way—here is why 90% of people get it wrong.`,
  listicle: (topic) => `3 things about ${topic} I wish I knew sooner (Number 3 is a game changer).`,
  story: (topic) => `I tested ${topic} for 30 days straight, and here is what actually happened.`
};

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const resultSection = document.getElementById("resultSection");
const historyList = document.getElementById("historyList");

let savedIdeas = JSON.parse(localStorage.getItem("aydu_reel_ideas")) || [];

function renderHistory() {
  if (savedIdeas.length === 0) {
    historyList.innerHTML = `<li class="empty-msg">No saved ideas yet. Click generate above!</li>`;
    return;
  }
  historyList.innerHTML = savedIdeas
    .map((item) => `<li><strong>[${item.niche}]</strong> ${item.hook}</li>`)
    .join("");
}

generateBtn.addEventListener("click", () => {
  const nicheKey = document.getElementById("niche").value;
  const toneKey = document.getElementById("tone").value;
  const customKeyword = document.getElementById("keyword").value.trim();

  const nicheData = templates[nicheKey];
  const randomTopic =
    customKeyword || nicheData.topics[Math.floor(Math.random() * nicheData.topics.length)];

  const hook = hookFormats[toneKey](randomTopic);
  const body = `[0:03 - 0:15] Show a fast screen recording or visual demo of ${randomTopic} in action.\n[0:15 - 0:30] Break down the exact 3 steps anyone can copy today without expensive gear.\n[0:30 - 0:40] Show the before-and-after result clearly on screen.`;
  const cta = `Save this Reel so you don't lose it, and comment "${randomTopic.split(" ")[0].toUpperCase()}" if you want the full breakdown!`;
  const caption = `${hook} 👇\n\n${nicheData.hashtags}`;

  document.getElementById("resultBadge").textContent = nicheData.label;
  document.getElementById("hookOutput").textContent = hook;
  document.getElementById("bodyOutput").innerText = body;
  document.getElementById("ctaOutput").textContent = cta;
  document.getElementById("captionOutput").innerText = caption;

  resultSection.classList.remove("hidden");

  savedIdeas.unshift({ niche: nicheData.label, hook });
  savedIdeas = savedIdeas.slice(0, 6);
  localStorage.setItem("aydu_reel_ideas", JSON.stringify(savedIdeas));
  renderHistory();
});

copyBtn.addEventListener("click", () => {
  const fullText = `HOOK:\n${document.getElementById("hookOutput").textContent}\n\nSCRIPT:\n${document.getElementById("bodyOutput").innerText}\n\nCTA:\n${document.getElementById("ctaOutput").textContent}\n\nCAPTION:\n${document.getElementById("captionOutput").innerText}`;
  navigator.clipboard.writeText(fullText);
  copyBtn.textContent = "✅ Copied!";
  setTimeout(() => (copyBtn.textContent = "📋 Copy Script"), 2000);
});

clearHistoryBtn.addEventListener("click", () => {
  savedIdeas = [];
  localStorage.removeItem("aydu_reel_ideas");
  renderHistory();
});

renderHistory();
