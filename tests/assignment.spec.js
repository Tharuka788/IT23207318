import { test, expect } from '@playwright/test';

const INPUT_SELECTOR = 'textarea[placeholder="Type in Singlish..."]'; 
const OUTPUT_SELECTOR = 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap';

test.describe('Assignment 1 - 24 Pos, 10 Neg, 1 UI', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  // ==========================================
  // POSITIVE TEST CASES (24 Scenarios)
  // ==========================================

  test('Pos_01: Simple Present', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('mama dhaen office ekee vaeda karanavaa');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මම දැන් office එකේ වැඩ කරනවා');
  });

  test('Pos_02: Compound Sentence', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('heta nivaadu dhavasak. ee nisaa api trip trip ekak yamuu.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('හෙට නිවාඩු දවසක්. ඒ නිසා අපි trip trip එකක් යමූ.');
  });

  test('Pos_03: Complex Condition', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('oyaa free nam vitharak mata call ekak ganna.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('ඔයා free නම් විතරක් මට call එකක් ගන්න.');
  });

  test('Pos_04: Polite Request', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('karunaakara mage account balance eka balaaganna puluvandha?');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('කරුනාකර mage account balance එක බලාගන්න පුලුවන්ද?');
  });

  test('Pos_05: Imperative Command', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('mee file eka download karalaa save karaganna');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මේ file එක download කරලා save කරගන්න');
  });

  test('Pos_06: Mixed English (Tech)', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('oyaage browser eke cache clear karalaa balanna.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('ඔයාගෙ browser eke cache clear කරලා බලන්න.');
  });

  test('Pos_07: Mixed English (Brand)', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('api heta havasa pizza hut ekata gihin kamuu');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('අපි හෙට හවස pizza hut එකට ගිහින් කමූ');
  });

  test('Pos_08: Greeting', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('suba dhavasak! oyaata kohomadha?');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('සුබ දවසක්! ඔයාට කොහොමද?');
  });

  test('Pos_09: Interrogative', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('meeting eka patan ganne kiiyatadha?');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('meeting එක පටන් ගන්නෙ කීයටද?');
  });

  test('Pos_10: Emphasis', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('podi podi dheeval gaena vadha venna epaa');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('පොඩි පොඩි දේවල් ගැන වද වෙන්න එපා');
  });

  test('Pos_11: Future Tense', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('magee yaaluvoo set eka labana maasee lankaavata enavaa');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මගේ යාලුවෝ සෙට් එක ලබන මාසේ ලන්කාවට එනවා');
  });

  test('Pos_12: Past Tense', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('mama iiye raee oyaata email ekak evvaa.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මම ඊයෙ රෑ ඔයාට email එකක් එව්වා.');
  });

  test('Pos_13: Plural', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('api okkoma ekathuvelaa meeka visadha gamu.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('අපි ඔක්කොම එකතුවෙලා මේක විසද ගමු.');
  });

  test('Pos_14: Informal Slang', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('machan mata podi support ekak ooni.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මචන් මට පොඩි support එකක් ඕනි.');
  });

  test('Pos_15: Short Input', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Mata badaginii.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මට බඩගිනී.');
  });

  test('Pos_16: Medium Input (Numbers)', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('mata data card valata rs.500k yanavaa haemadhaama.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මට data card වලට rs.500ක් යනවා හැමදාම.');
  });

  test('Pos_17: Long Input Stress Test', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    const text = 'mee project ekee requirement hariyata theerenne naethi nisaa apita thava kal ooni venavaa vaeda tika ivara kara ganna';
    await inputBox.fill(text);
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මේ project එකේ requirement හරියට තේරෙන්නෙ නැති නිසා අපිට තව කල් ඕනි වෙනවා වැඩ ටික ඉවර කර ගන්න');
  });

  test('Pos_18: Joined Words', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('matavathuratikakbonnaoonii.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මටවතුරටිකක්බොන්නඕනී.');
  });

  test('Pos_19: Punctuation', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('harii, mama eeka karannam.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('හරී, මම ඒක කරන්නම්.');
  });

  test('Pos_20: Dates', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('api january 1st idhan gym yanna patan gamuu.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('අපි january 1st ඉදන් gym යන්න පටන් ගමූ.');
  });

  test('Pos_21: Specific Location', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('bus eka kandy valata aevith thiyenne.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('bus එක kandy වලට ඇවිත් තියෙන්නෙ.');
  });

  test('Pos_22: Collocation', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('hodha velaavata oyaa aavee.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('හොද වෙලාවට ඔයා ආවේ.');
  });

  test('Pos_23: Response', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('ov, eeka niyamayi.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('ඔව්, ඒක නියමයි.');
  });

  test('Pos_24: Abbreviation', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('HR department eken mata call karaa.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('HR department එකෙන් මට call කරා.');
  });


  // NEGATIVE TEST CASES (10 Scenarios)

  test('Neg_01: Simple Negation', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Mama heta office enne nae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මම හෙට ඔෆිස් එන්නේ නෑ.');
  });

  test('Neg_02: Prohibition', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Ethanata yanna epa, eka bayanakayi.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('එතනට යන්න එපා, ඒක භයානකයි.');
  });

  test('Neg_03: Inability', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Mata me file eka open karanna bae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මට මේ ෆයිල් එක ඕපන් කරන්න බෑ.');
  });

  test('Neg_04: Compound Negative', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Mama try kara, eth password eka hari giye nae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මම ට්‍රයි කළා, ඒත් පාස්වර්ඩ් එක හරි ගියේ නෑ.');
  });

  test('Neg_05: Complex Negative', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Oyaa kiyanne naththam mama kohomath eka karanne nae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('ඔයා කියන්නේ නැත්නම් මම කොහොමත් ඒක කරන්නේ නෑ.');
  });

  test('Neg_06: Polite Refusal', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Samavenna, mata eka accept karanna widihak nae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('සමාවෙන්න, මට ඒක ඇක්සෙප්ට් කරන්න විදිහක් නෑ.');
  });

  test('Neg_07: Informal Refusal', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Pissu kelinna epa ban.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('පිස්සු කෙළින්න එපා බං.');
  });

  test('Neg_08: Mixed Tech Error', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Server eka connect wenne nae, error ekak enava.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('සර්වර් එක කනෙක්ට් වෙන්නේ නෑ, එරර් එකක් එනවා.');
  });

  test('Neg_09: Mixed Brand Issue', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Mage iPhone eka charge wenne nae.');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('මගේ අයිෆෝන් (iPhone) එක චාර්ජ් වෙන්නේ නෑ.');
  });

  test('Neg_10: Negative Question', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    await inputBox.fill('Oyaata eka therune nadda?');
    await page.waitForTimeout(3000);
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).toHaveText('ඔයාට ඒක තේරුණේ නැද්ද?');
  });

  // ==========================================
  // UI TEST SCENARIO (1 Scenario)
  // ==========================================

  test('UI_01: Verify Real-time Updating', async ({ page }) => {
    const inputBox = page.locator('textarea').first();
    // Typing character by character to check reactivity
    await inputBox.pressSequentially('Mama dan office eke wada karanava.', { delay: 100 });
    const outputBox = page.locator(OUTPUT_SELECTOR);
    await expect(outputBox).not.toBeEmpty();
    await expect(outputBox).toContainText('මම දැන් ඔෆිස් එකේ වැඩ කරනවා.');
  });

});