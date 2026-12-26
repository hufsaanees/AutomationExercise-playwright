import { mkdir } from 'node:fs/promises';
import path from 'node:path';

import { test as base, expect } from '@playwright/test';
import { createPageObjects, PageObjects } from './PageObjects';
import { UiActions } from './UiActions';

function artifactName(testInfo: { title: string }): { folder: string; stamp: string } {
  const tc = testInfo.title.match(/TC\d+/i)?.[0].toUpperCase() ?? 'UNKNOWN';
  const scenario = testInfo.title
    .replace(/TC\d+\s*[-:]?\s*/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const folder = `${tc}-${scenario || 'test'}`;
  const now = new Date();
  const stamp = `${now.toISOString().replace(/[-:TZ.]/g, '').slice(0, 17)}-${process.pid}`;
  return { folder, stamp };
}

const sensitiveFieldMask = `
  input[type="password"],
  input[data-qa="card-number"],
  input[data-qa="cvc"],
  input[data-qa="expiry-month"],
  input[data-qa="expiry-year"] {
    color: transparent !important;
    caret-color: transparent !important;
    text-shadow: none !important;
  }
`;

type FrameworkFixtures = {
  actions: UiActions;
  pages: PageObjects;
};

export const test = base.extend<FrameworkFixtures>({
  page: async ({ page }, use, testInfo) => {
    // Leave enough time for the headed browser video to flush during teardown.
    testInfo.setTimeout(Math.max(testInfo.timeout, 60_000));
    const { folder, stamp } = artifactName(testInfo);
    const screenshotDir = path.resolve('screenshots', folder);
    const videoDir = path.resolve('videos', folder);
    await mkdir(screenshotDir, { recursive: true });
    await mkdir(videoDir, { recursive: true });

    await page.addInitScript((styleText) => {
      const installMask = () => {
        const style = document.createElement('style');
        style.textContent = styleText;
        (document.head ?? document.documentElement).appendChild(style);
      };
      if (document.head || document.documentElement) {
        installMask();
      } else {
        document.addEventListener('DOMContentLoaded', installMask, { once: true });
      }
    }, sensitiveFieldMask);

    await page.addStyleTag({
      content: sensitiveFieldMask,
    });

    let checkpoint = 0;
    let screenshotQueue = Promise.resolve();
    const captureCheckpoint = (label: string) => {
      const number = String(++checkpoint).padStart(2, '0');
      screenshotQueue = screenshotQueue.then(async () => {
        try {
          await page.screenshot({
            path: path.join(screenshotDir, `${number}-${label}-${stamp}.png`),
            fullPage: true,
            timeout: 3000,
          });
        } catch {
          // Continue teardown if a transient page state cannot be captured.
        }
      });
    };

    page.on('load', () => captureCheckpoint('page-loaded'));
    page.on('framenavigated', (frame) => {
      if (frame === page.mainFrame()) {
        captureCheckpoint('navigation-complete');
      }
    });
    captureCheckpoint('test-start');

    try {
      await use(page);
    } finally {
      captureCheckpoint('test-end');
      await screenshotQueue;

      const video = page.video();
      if (video) {
        const videoSave = video.saveAs(path.join(videoDir, `${folder}-${stamp}.webm`));
        await page.close();
        await videoSave;
      }
    }
  },
  actions: async ({ page }, use) => {
    await use(new UiActions(page));
  },
  pages: async ({ page, actions }, use) => {
    await use(createPageObjects(page, actions));
  },
});

export { expect };
