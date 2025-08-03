import puppeteer from 'puppeteer';

export async function submitKarnatakaRTI(user, questions) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  await page.goto('https://rtionline.karnataka.gov.in');
  await page.type('#applicant_name', user.name);
  await page.type('#mobile', user.phone);
  
  // Fill questions
  await page.type('#question1', questions[0]);
  await page.type('#question2', questions[1]);
  
  // Submit
  await page.click('#submit');
  const rtiId = await page.evaluate(() => 
    document.querySelector('.ref-no').innerText.trim()
  );
  
  await browser.close();
  return rtiId;
}