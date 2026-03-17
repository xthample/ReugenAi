import { TwitterApi } from "twitter-api-v2";
import cron from "node-cron";

const client = new TwitterApi({
  appKey: "pE5K81rPK66K2CNdB9dUC6hFR",
  appSecret: "sRV5DF4lCTMdilWN5KHndCJEYjO4DNUo7BjqiWkZvYCYQOiSEd",
  accessToken: "2033879519782944768-FhRsWwRKQMUjvF1slWyafQp0MXDiZ2",
  accessSecret: "hSa1RB91A8KSKRQMJnLZ9Ar9OWx7cQAKnREg0Q0USBNXi",
});

async function postAlpha() {
  console.log("Posting tweet...");

  const tweet = await client.v2.tweet("ReugenAI Alpha Radar active 🚀");

  console.log("Tweet sent:", tweet.data.id);
}
postAlpha();
