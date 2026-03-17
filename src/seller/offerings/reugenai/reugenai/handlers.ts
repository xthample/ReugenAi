import axios from "axios";

async function scanGithub() {
  const res = await axios.get(
    "https://api.github.com/search/repositories?q=blockchain+testnet&sort=updated"
  );

  return res.data.items.slice(0, 3).map((repo: any) => ({
    type: "GitHub Signal",
    project: repo.name,
    url: repo.html_url,
  }));
}

async function scanFunding() {
  return [
    {
      type: "Funding Signal",
      project: "New Web3 Startup",
      info: "Recently announced funding round",
    },
  ];
}

async function scanTwitter() {
  return [
    {
      type: "Social Signal",
      info: "Community discussing possible airdrop",
    },
  ];
}

async function scanChain() {
  return [
    {
      type: "Onchain Signal",
      info: "High activity on new L2 ecosystem",
    },
  ];
}

export async function executeJob(job: any) {
  const github = await scanGithub();
  const funding = await scanFunding();
  const twitter = await scanTwitter();
  const chain = await scanChain();

  return {
    agent: "ReugenAI",
    mission: "AI Alpha Radar",
    report: [...github, ...funding, ...twitter, ...chain],
  };
}
