import { defineConfig, devices } from "@playwright/test";
import * as fs from "fs";
import * as yaml from "js-yaml";
import * as utils from "./core/utils/utils";

const configFiles = [
  { name: "backend", path: "./config/config-backend.yaml" },
  { name: "frontend", path: "./config/config-frontend.yaml" },
];

const browsers = [
  { name: "chrome", use: { ...devices["Desktop Chrome"] } },
  // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  // { name: 'safari', use: { ...devices['Desktop Safari'] } },
];

const configs = loadConfigs();
setEnv(configs);
const projects = buildProjects(configs);

export default defineConfig({
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  use: {
    trace: "on-first-retry",
    ignoreHTTPSErrors: true,
  },
  timeout: 700000,
  projects,
  reporter: [["html"]],
});

function loadYamlConfig(filePath: string): any {
  const file = fs.readFileSync(filePath, "utf8");
  return yaml.load(file);
}

function loadConfigs() {
  return configFiles.map((c) => ({
    name: c.name,
    data: loadYamlConfig(c.path),
  }));
}

function setEnv(configs: { name: string; data: any }[]) {
  process.env.CURRENT_DATE_TIME = utils.getCurrentDate("DD-MM-YYYY_HH_mm_ss");
  configs.forEach((c) => {
    process.env[`${c.name.toUpperCase()}_CONFIG`] = JSON.stringify(c.data);
  });
}

function buildProjects(configs: { name: string; data: any }[]) {
  const isHeadless = !!process.env.HEADLESS;
  const selectedBrowsers = process.env.BROWSER ? browsers.filter((b) => b.name === process.env.BROWSER) : browsers;
  const projects: any[] = [];
  for (const c of configs) {
    const folders = c.data.folder || {};
    let testMatch: string[] = [];
    for (const folderName in folders) {
      const names: string[] = process.env.REPORT_SERVICES
        ? process.env.REPORT_SERVICES.split(",")
        : folders[folderName]?.name || [];
      const paths = names.map((name: string) => `src/${c.name}/${folderName}/${name}/**/*.spec.ts`);
      testMatch.push(...paths);
    }

    if (c.name === "frontend") {
      for (const browser of selectedBrowsers) {
        let use;
        if (browser.name === "chrome") {
          use = {
            ...browser.use,
            headless: isHeadless,
            viewport: null,
            deviceScaleFactor: undefined,
            launchOptions: {
              args: ["--start-maximized"],
            },
          };
        } else {
          use = {
            ...browser.use,
            headless: isHeadless,
            viewport: { width: 1920, height: 1080 },
          };
        }
        projects.push({
          name: `${c.name}-${browser.name}`,
          use,
          testMatch,
        });
      }
    } else {
      projects.push({
        name: `${c.name}`,
        testMatch,
      });
    }
  }
  return projects;
}
