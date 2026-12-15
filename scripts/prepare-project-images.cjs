const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const sharp = require("sharp");

// Concept artwork supplied by the portfolio owner. Keep input originals untouched.
// PaperX's Indian-stock illustrations are intentionally omitted: its documented scope is crypto.
const sources = {
  interviewllm: [
    ["InterviewLLM Live Interview Dashboard.png", "live-interview", "Live interview workspace", "InterviewLLM concept preview with preparation notes, a live transcript and AI assistance"],
    ["InterviewLLM Preparation Dashboard.png", "preparation", "Interview preparation", "InterviewLLM concept preview with a document library and preparation chat"],
  ],
  fixo: [
    ["FIXO Home Services Dashboard-1.png", "home-services", "Home services marketplace", "FIXO concept preview with home-service categories and worker bids on mobile"],
    ["FIXO Service Booking Workflow-2.png", "booking-workflow", "Service booking workflow", "FIXO concept preview showing service requests, bid comparison and booking confirmation"],
    ["FIXO Operations Dashboard-3.png", "operations", "Operations dashboard", "FIXO concept preview with booking management and worker verification"],
  ],
  "fixowa-bot": [
    ["FixoWA-Bot Booking Flow Dashboard-1.png", "booking-assistant", "WhatsApp booking assistant", "FixoWA-Bot concept preview linking a WhatsApp booking conversation to a lead dashboard"],
    ["FixoWA-Bot Home Service Booking-2.png", "customer-booking", "Customer booking conversation", "FixoWA-Bot concept preview with service selection, time slots and booking confirmation"],
    ["FixoWA-Bot Leads Dashboard-3.png", "leads-dashboard", "Lead management", "FixoWA-Bot concept preview with booking leads and a conversation panel"],
  ],
  paperx: [
    ["PaperX Crypto Trading Dashboard-1.png", "crypto-trading", "Crypto paper trading", "PaperX concept preview with a crypto chart, virtual balance and simulated order controls"],
  ],
  "sewak-ai": [
    ["Sewak AI Workspace Dashboard-1.png", "ai-workspace", "Private AI workspace", "Sewak concept preview with AI chat, agents and a local model selector"],
    ["Sewak AI Research Workspace-2.png", "research", "Research workspace", "Sewak concept preview showing a research request, document, sources and notes"],
    ["Sewak Local Model Management Dashboard-3.png", "local-models", "Local model management", "Sewak concept preview with a model cookbook, hardware compatibility and model routing"],
  ],
  tradellm: [
    ["TradeLLM AI Trading Dashboard-1.png", "trading-analysis", "Trading analysis workspace", "TradeLLM concept preview with a market chart, WAIT signal and risk analysis"],
    ["TradeLLM Indian Options Planner Dashboard-2.png", "options-planner", "Indian options planner", "TradeLLM concept preview with an Indian option chain and risk-check panel"],
    ["TradeLLM AI Chart Analysis Dashboard-3.png", "chart-analysis", "AI chart analysis", "TradeLLM concept preview showing a chart, quantitative cross-checks and analysis notes"],
  ],
  "expenses-tracker": [
    ["ExpensesFlow Expense Dashboard-1.png", "expense-dashboard", "Team expense dashboard", "ExpensesFlow concept preview with team expenses, category spending and approvals"],
    ["ExpensesFlow Expense Approval Dashboard-2.png", "expense-approval", "Expense submission and approval", "ExpensesFlow concept preview with an expense form and manager approval queue"],
    ["ExpensesFlow Monthly Report Dashboard-3.png", "monthly-report", "Monthly expense report", "ExpensesFlow concept preview with spending trends, category breakdown and report exports"],
  ],
  pridito: [
    ["Pridito Living Storyboard Dashboard-1.png", "living-storyboard", "Living storyboard", "Pridito concept preview with a creative brief, scene cards and a video preview"],
    ["Pridito Storyboard Planning Dashboard-2.png", "storyboard-planning", "Storyboard planning", "Pridito concept preview with four scenes, a script draft and human review"],
    ["Pridito AI Video Production Dashboard-3.png", "video-production", "AI video production", "Pridito concept preview showing assets, narration, captions and rendering stages"],
  ],
  connectllm: [
    ["ConnectLLM Multi-Provider Gateway Dashboard.png", "provider-gateway", "Multi-provider AI gateway", "ConnectLLM concept preview connecting one API gateway to multiple providers and a management dashboard"],
  ],
};

async function main() {
  const input = process.argv[2];
  if (!input) throw new Error("Usage: node scripts/prepare-project-images.cjs <source-folder>");
  const root = path.resolve(__dirname, "..");
  const manifest = {};
  let originalBytes = 0;
  let optimizedBytes = 0;
  for (const [id, images] of Object.entries(sources)) {
    const destination = path.join(root, "public", "projects", id);
    await fs.mkdir(destination, { recursive: true });
    manifest[id] = [];
    for (const [filename, slug, caption, alt] of images) {
      const file = path.join(path.resolve(input), filename);
      const buffer = await sharp(file).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 88, effort: 6, smartSubsample: true }).toBuffer();
      const { width, height } = await sharp(buffer).metadata();
      const hash = crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 10);
      const output = `${slug}.${hash}.webp`;
      await fs.writeFile(path.join(destination, output), buffer);
      manifest[id].push({ src: `/projects/${id}/${output}`, width, height, alt, caption });
      originalBytes += (await fs.stat(file)).size;
      optimizedBytes += buffer.length;
    }
  }
  await fs.writeFile(path.join(root, "src", "content", "project-images.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(JSON.stringify({ projects: Object.keys(manifest).length, images: Object.values(manifest).flat().length, originalBytes, optimizedBytes, reductionPercent: Math.round((1 - optimizedBytes / originalBytes) * 100) }, null, 2));
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
