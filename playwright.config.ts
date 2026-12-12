import { execFileSync } from 'node:child_process';
import { defineConfig, devices } from '@playwright/test';

// Port: PW_PORT if set (fails loudly when taken), else 4327 (picks the next free port and logs it when taken).
// Never attaches to a server it did not start: reuseExistingServer is false.
const isFree = (port: number): boolean => {
  try {
    execFileSync(process.execPath, ['-e', `const s=require('net').createServer();s.once('error',()=>process.exit(1));s.listen(${port},()=>s.close(()=>process.exit(0)));`], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

// Playwright reloads this config in every worker. Resolve the port once in the main process and pass it
// on through the environment, so the webServer, baseURL and workers all agree.
const resolvePort = (): number => {
  if (process.env.PW_RESOLVED_PORT) return Number(process.env.PW_RESOLVED_PORT);
  const explicit = process.env.PW_PORT;
  const preferred = Number(explicit || 4327);
  if (!Number.isInteger(preferred) || preferred < 1024 || preferred > 65535) {
    throw new Error(`PW_PORT must be an integer between 1024 and 65535, got "${explicit}"`);
  }
  let port = preferred;
  if (!isFree(preferred)) {
    if (explicit) {
      throw new Error(`PW_PORT=${preferred} is already in use. Pick another port or stop the process using it; tests will not attach to a foreign server.`);
    }
    port = preferred + 1;
    while (port < preferred + 200 && !isFree(port)) port++;
    if (!isFree(port)) throw new Error(`No free port found between ${preferred} and ${port}.`);
    console.log(`[playwright] port ${preferred} is in use; using free port ${port}.`);
  }
  process.env.PW_RESOLVED_PORT = String(port);
  return port;
};

const port = resolvePort();

export default defineConfig({
  testDir: './tests',
  // Reduced motion: no mid-animation states in tests or captures. Motion itself is covered by the markup checks.
  use: { baseURL: `http://localhost:${port}`, reducedMotion: 'reduce' },
  webServer: {
    command: `npm run build && npm run preview -- --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
