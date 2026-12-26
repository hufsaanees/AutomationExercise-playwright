import { expect, test } from './fixtures';
import testData from '../data/test-data.json';

test('M16 - Review contact form required data and feedback behavior', async ({ page, pages }) => {
  const { contact } = pages;
  await contact.goto();
  await expect(contact.getInTouchHeading).toBeVisible();
  await contact.fillForm(testData.contact.name, `m16.${Date.now()}@example.com`, testData.contact.emailSubject, testData.contact.emailMessage);
  // Both the valid and invalid submissions can show the site's native alert.
  // Accept every dialog so it cannot block the page or fixture teardown.
  page.on('dialog', dialog => dialog.accept());
  await contact.submit();
  await expect(contact.successMessage).toBeVisible();

  await contact.goto();
  await contact.fillIncompleteForm(testData.contact.name, testData.contact.missingEmailSubject, testData.contact.missingEmailMessage);
  await contact.submit();
  await expect(contact.invalidEmail).toBeVisible();
});
