import { execFileSync } from 'node:child_process';
import { validateDirectory } from './validate.mjs';

async function main() {
  const {
    screenshot_directory: directory,
    store_target: target,
    fail_on_review: failOnReview = 'false',
    BITRISE_SOURCE_DIR: workspace = process.cwd(),
  } = process.env;
  if (!directory || !target) throw new Error('Set screenshot_directory and store_target.');
  if (!['true', 'false'].includes(failOnReview)) throw new Error('fail_on_review must be true or false.');

  const report = await validateDirectory(directory, target, workspace);
  for (const { name, message } of report.errors) console.error(`${JSON.stringify(name)}: ${message}`);
  for (const result of report.results) {
    for (const check of result.checks) {
      if (check.tone !== 'pass') console.log(`${JSON.stringify(result.name)}: ${check.detail}`);
    }
  }
  if (report.countCheck.tone !== 'pass') console.log(report.countCheck.detail);
  console.log(`${report.files} files, ${report.failures} failures, ${report.reviews} review items (${target}).`);

  if (process.env.BITRISE_SOURCE_DIR) {
    for (const key of ['files', 'failures', 'reviews']) {
      execFileSync('envman', ['add', '--key', `SCREENSHOT_PREFLIGHT_${key.toUpperCase()}`,
        '--value', String(report[key])], { stdio: 'inherit' });
    }
  }
  if (report.failures > 0 || (failOnReview === 'true' && report.reviews > 0)) process.exitCode = 1;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
