import { test, expect } from '@playwright/test';

test.describe('test med login-funktionalitet', () => {


  // ---------------------------------------------------------------------------
  test('Scenario: Vi loginfunktionaliteten fungerar som förväntat', {
      tag: ['@smoke'],
    }, async ({ page }) => {   
    
    await test.step('vi kan surfa till sidan', async () => {
      
      //surfa till sidan
      await page.goto('https://the-internet.herokuapp.com/');

      //läs av vilken sida vi hamnade på, kolla om det blev som den vi förväntade
      await expect(page).toHaveURL('https://the-internet.herokuapp.com/');  

    });

    
    await test.step('när vi klickar på länken "Form Authentication" hamnar vi på login-sidan', async () => {

        //leta upp länken och klicka på den
        await page.getByRole('link', { name: 'Form Authentication' }).click();

        //läs av vilken sida vi hamnade på, verifiera att det blev som den vi förväntade
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');  
        
    });

        
    await test.step('när vi fyller i felaktigt Username blir vi upplysta om felaktigheten när vi klickar på login', async () => {

        //leta upp Username-rutan och skriv in "Kalle Anka"
        await page.getByRole('textbox', { name: 'Username' }).fill("Kalle Anka");

        //leta upp Password-rutan och skriv in "SuperSecretPassword!"
        await page.getByRole('textbox', { name: 'Password' }).fill("SuperSecretPassword!");

        //klicka
        await page.getByRole('button', { name: 'Login', exact: false }).click();

        await expect(page.locator('#flash')).toContainText("Your username is invalid!");        
    });

    await test.step('när vi fyller i felaktigt Password blir vi upplysta om felaktigheten när vi klickar på login', async () => {

        //leta upp Username-rutan och skriv in "tomsmith"
        await page.getByRole('textbox', { name: 'Username' }).fill("tomsmith");

        //leta upp Password-rutan och skriv in "skokräm"
        await page.getByRole('textbox', { name: 'Password' }).fill("skokräm");

        //klicka
        await page.getByRole('button', { name: 'Login', exact: false }).click();

        await expect(page.locator('#flash')).toContainText("Your password is invalid!");        
    });
    
    await test.step('när vi fyller i korrekta credentials, och klickar på login, ser vi en grön skylt som säger at vi har loggat in', async () => {

        //leta upp Username-rutan och skriv in "tomsmith"
        await page.getByRole('textbox', { name: 'Username' }).fill("tomsmith");

        //leta upp Password-rutan och skriv in "SuperSecretPassword!"
        await page.getByRole('textbox', { name: 'Password' }).fill("SuperSecretPassword!");

        //klicka
        await page.getByRole('button', { name: 'Login', exact: false }).click();

        await expect(page.locator('#flash')).toContainText("You logged into a secure area!");     
        await expect(page.locator('//div[@id="flash" and contains(@class, "success")]')).toContainText("You logged into a secure area!");  
    });

  });
})