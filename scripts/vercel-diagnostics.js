const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

console.log("\n========================================");
console.log("PONDLEDGER VERCEL BUILD DIAGNOSTICS");
console.log("========================================\n");

console.log("1. CURRENT WORKING DIRECTORY");
console.log(process.cwd());

console.log("\n2. NODE.JS VERSION");
console.log(process.version);

console.log("\n3. NPM VERSION");
const npmVersion = spawnSync("npm", ["--version"], {
  encoding: "utf8",
});
console.log(npmVersion.stdout || npmVersion.stderr);

console.log("\n4. ROOT DIRECTORY FILES");
console.log(fs.readdirSync(process.cwd()).join("\n"));

console.log("\n5. PACKAGE.JSON CHECK");

const packagePath = path.join(process.cwd(), "package.json");

if (!fs.existsSync(packagePath)) {
  console.error("ERROR: package.json NOT FOUND!");
  process.exit(1);
}

const packageJson = JSON.parse(
  fs.readFileSync(packagePath, "utf8")
);

console.log("Package name:", packageJson.name);
console.log("Package version:", packageJson.version);
console.log("Next dependency:", packageJson.dependencies?.next);
console.log(
  "Next devDependency:",
  packageJson.devDependencies?.next
);

console.log("\n6. NEXT.JS INSTALLATION CHECK");

try {
  const nextPath = require.resolve("next");
  console.log("Next.js module found at:", nextPath);

  try {
    const nextPackagePath = require.resolve("next/package.json");
    const nextPackage = require(nextPackagePath);
    console.log("Installed Next.js version:", nextPackage.version);
  } catch (error) {
    console.log(
      "Could not read Next.js package version:",
      error.message
    );
  }
} catch (error) {
  console.error("NEXT.JS IS NOT INSTALLED OR CANNOT BE RESOLVED.");
  console.error("Exact error:", error.message);
  process.exit(1);
}

console.log("\n7. LOCKFILE CHECK");

["package-lock.json", "npm-shrinkwrap.json", "yarn.lock", "pnpm-lock.yaml"].forEach(
  (file) => {
    console.log(
      file + ":",
      fs.existsSync(path.join(process.cwd(), file))
        ? "FOUND"
        : "NOT FOUND"
    );
  }
);

console.log("\n8. STARTING NEXT.JS BUILD");
console.log("========================================\n");

const build = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: false,
});

if (build.error) {
  console.error("\nBUILD PROCESS ERROR:");
  console.error(build.error.message);
  process.exit(1);
}

if (build.status !== 0) {
  console.error("\nNEXT.JS BUILD FAILED.");
  console.error("Exit code:", build.status);
  process.exit(build.status || 1);
}

console.log("\nPONDLEDGER BUILD COMPLETED SUCCESSFULLY.");