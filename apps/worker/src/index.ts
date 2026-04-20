import { runHealthJob } from "./jobs/health";

async function main() {
  await runHealthJob();
}

main().catch((error) => {
  console.error("Worker bootstrap failed", error);
  process.exitCode = 1;
});

