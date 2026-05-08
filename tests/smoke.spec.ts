import { test, expect } from '@playwright/test';

test.describe('Arbitrary smoke test suite', () => {



  
  test('Scenario: Vi kan surfa till sidan', {
      tag: ['@smoke'],
    }, async ({ page }) => {   

    
    await test.step('vi kan surfa till sidan', async () => {
      
      //surfa till sidan
      await page.goto('https://the-internet.herokuapp.com/');

      //läs av vilken sida vi hamnade på, kolla om det var som den vi förväntade
      await expect(page).toHaveURL('https://the-internet.herokuapp.com/');  

    });
    
  });





  // ---------------------------------------------------------------------------
  test('Scenario: Vi kan se korrekt titel när vi har surfat till sidan', {
      tag: ['@smoke'],
    }, async ({ page }) => {   
    
    await test.step('vi kan surfa till sidan', async () => {
      
      //surfa till sidan
      await page.goto('https://the-internet.herokuapp.com/');

      //läs av vilken sida vi hamnade på, kolla om det blev som den vi förväntade
      await expect(page).toHaveURL('https://the-internet.herokuapp.com/');  

    });

    
    await test.step('sidan har titeln "The Internet"', async () => {

      // förvänta att titeln är "The Internet"
      await expect(page).toHaveTitle('The Internet');
  
    });

  });
})