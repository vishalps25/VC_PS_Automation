import { test, expect } from '@playwright/test'
test('Login in the application and take screenshot', async ({ page }) => {
    
    await page.goto("https://www.saucedemo.com/")
    
    await page.click('id=user-name')

    await page.fill('#user-name', 'standard_user')    
    await page.fill('id=password', 'secret_sauce')
    
    await page.click('id=login-button')
    await page.waitForLoadState("domcontentloaded")    

    const headerTitle=await page.locator(':text("Swag Labs")')
    
    await expect(headerTitle).toBeVisible();
    
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
    
    const products = page.locator('.inventory_item');
    
    // Assertion for product counts
    await expect(products).toHaveCount(6);
    console.log(`Total products found: ${await products.count()}`);
    // Validate each product is visible
    for (let i = 0; i < await products.count(); i++) {        
        await expect(products.nth(i)).toBeVisible(); 
    }
   // Screenshot on successful login
    await page.screenshot({
        path: 'screenshots/login-success.png',
        fullPage: true
    });    
})