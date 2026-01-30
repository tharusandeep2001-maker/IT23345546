const { test, expect } = require('@playwright/test');

test('Pos_Fun_0001 - Convert simple daily sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  
  // Type Singlish input
  await page.fill('#singlishInput', 'mama gedhara yanavaa!');
  
  // Wait for Sinhala output
  const output = await page.textContent('#sinhalaOutput');
  
  // Assert expected output
  expect(output.trim()).toBe('මම ගෙදර යනවා!');
});

const { test, expect } = require('@playwright/test');

test('Pos_Fun_0001 - Simple sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'mama gedhara yanavaa!');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('මම ගෙදර යනවා!');
});

test('Pos_Fun_0002 - Compound sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'api hootalayata kanna yanavaa saha iita passee saththu vaththa balanna yanavaa.');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('අපි හෝටලයට කන්න යනවා සහ ඊට පස්සේ සත්තු වත්ත බලන්න යනවා.');
});

test('Pos_Fun_0003 - Conditional sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'oyaa enavanam mama oona tharam velaa balan innavaa.');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('ඔයා එනවනම් මම ඕන තරම් වෙලා බලන් ඉන්නවා.');
});

test('Pos_Fun_0004 - Interrogative sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'oyaa mokadhdha aedhagena innee?');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('ඔයා මොකද්ද ඇදගෙන ඉන්නේ?');
});

test('Pos_Fun_0005 - Imperative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'vahaama paeminenna.');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('වහාම පැමිනෙන්න.');
});

test('Pos_Fun_0006 - Negative sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'Mama kavadhaavathma oyaata ehema karannee nae.');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('මම කවදාවත්ම ඔයාට එහෙම කරන්නේ නැ.');
});

test('Pos_Fun_0007 - Polite request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'karunaakarala mata mee meesaya ussalaa athanin thiyanna udhav karanna puluvandha?');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('කරුනාකරල මට මේ මේසය උස්සලා අතනින් තියන්න උදව් කරන්න පුලුවන්ද?');
});

test('Pos_Fun_0008 - Informal phrasing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'ooka ivara karapan');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('ඕක ඉවර කරපන්');
});

test('Pos_Fun_0009 - Repeated word emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'hari hari eyaa hodhayi');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('හරි හරි එයා හොදයි');
});

test('Pos_Fun_0010 - Past tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('#singlishInput', 'mama iiyee kaempas giyaa.');
  const output = await page.textContent('#sinhalaOutput');
  expect(output.trim()).toBe('මම ඊයේ කැම්පස් ගියා.');
});
