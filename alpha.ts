import axios from "axios";
import fs from "fs";
import cron from "node-cron";

async function scanGithub() {
  const res = await axios.get(
    "https://api.github.com/search/repositories?q=blockchain&sort=updated"
  );

  const keywords = ["zk", "rollup", "testnet", "chain", "ethereum", "layer2", "l2", "modular"];

  const repos = res.data.items
    .filter((repo: any) => {
      const text = (repo.name + " " + (repo.description || "")).toLowerCase();

      return (
        repo.stargazers_count > 5 &&
        !repo.name.includes("bot") &&
        keywords.some((k) => text.includes(k))
      );
    })
    .slice(0, 5);

  return repos;
}

function generateReport(repos: any[]) {
  let report = "ReugenAI Alpha Radar\n\n";

  if (repos.length === 0) {
    report += "No strong signals detected.\n\n";
  } else {
    repos.forEach((repo: any) => {
      report += `• ${repo.name} (${repo.stargazers_count}⭐)\n`;
      report += `${repo.html_url}\n\n`;
    });
  }

  report += "#Web3 #Airdrop #ReugenAI";

  return report;
}

function createTweetLink(text: string) {
  const encoded = encodeURIComponent(text);

  return `https://x.com/intent/tweet?text=${encoded}`;
}

async function run() {
  console.log("\n=== ReugenAI Alpha Engine ===\n");

  const repos = await scanGithub();

  const report = generateReport(repos);

  console.log(report);

  fs.writeFileSync("alpha-report.txt", report);

  console.log("Report saved to alpha-report.txt\n");

  const tweetURL = createTweetLink(report);

  console.log("Tweet link:\n", tweetURL, "\n");
}

run();

cron.schedule("*/20 * * * *", () => {
  run();
});
