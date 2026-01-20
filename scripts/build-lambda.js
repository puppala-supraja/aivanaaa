import { build } from "esbuild";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

async function buildLambda() {
  console.log("Building Lambda function...");

  if (!fs.existsSync("dist")) {
    fs.mkdirSync("dist");
  }

  await build({
    entryPoints: ["server/lambda.ts"],
    bundle: true,
    platform: "node",
    target: "node20",
    outfile: "dist/lambda.js",
    format: "cjs",
    minify: true,
    sourcemap: false,
  });

  console.log("Lambda function built successfully!");
  console.log("Output: dist/lambda.js");
}

async function buildFrontend() {
  console.log("Building React frontend...");
  execSync("npm run build", { stdio: "inherit" });
  console.log("Frontend built successfully!");
  console.log("Output: dist/public/");
}

const args = process.argv.slice(2);

if (args.includes("--lambda")) {
  buildLambda().catch(console.error);
} else if (args.includes("--frontend")) {
  buildFrontend().catch(console.error);
} else {
  Promise.all([buildLambda(), buildFrontend()])
    .then(() => console.log("All builds complete!"))
    .catch(console.error);
}
