import { config } from "dotenv";
import fs from "fs";

config();

const FILE_KEY = "ay1EXAZkoBWwgoTivuIGni";
const TOKEN = process.env.FIGMA_TOKEN;

const FLOWS = [
  { name: "auth-flow",    nodeId: "1939-2413,1960-2986,1939-2415" },
  { name: "vehicle-flow", nodeId: "1948-6248" },
  { name: "payment-flow", nodeId: "1959-8522" },
  { name: "home-flow",    nodeId: "1991-2892" },
];

async function fetchFlow(flow) {
  console.log(`Fetching ${flow.name}...`);

  const res = await fetch(
    `https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${flow.nodeId}`,
    { headers: { "X-Figma-Token": TOKEN } }
  );

  const data = await res.json();

  if (data.status === 429) {
    console.error("❌ Rate limited — wait 1 minute and try again");
    return;
  }

  if (!data.nodes) {
    console.error(`❌ No nodes returned for ${flow.name}:`, JSON.stringify(data));
    return;
  }

  if (!fs.existsSync("figma")) fs.mkdirSync("figma");

  fs.writeFileSync(
    `figma/${flow.name}.json`,
    JSON.stringify(data.nodes, null, 2)
  );

  console.log(`✅ ${flow.name} saved`);
}

async function main() {
  if (!TOKEN) {
    console.error("❌ No FIGMA_TOKEN found in .env file");
    return;
  }

  for (const flow of FLOWS) {
    await fetchFlow(flow);
  }

  console.log("\n🎉 Done! Check your figma/ folder");
}

main().catch(console.error);