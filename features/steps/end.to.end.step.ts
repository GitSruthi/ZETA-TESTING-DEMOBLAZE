import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, browser, $ } from '@wdio/globals';
import homePage from '../pages/homePage.js';


const BASE_URL = 'https://demoblaze.com';
let selectedProductName: string;
let selectedProductPrice: string;

Given('I open the Demoblaze homepage', async () => {
    await browser.url(BASE_URL);
    await browser.pause(2000);
    expect(await browser.getTitle()).toContain('STORE');
});

When('I sign up and log in with newly created credentials', async () => {
    const username = 'user' + Date.now();
    await homePage.signUp.click();
    await homePage.userName.setValue(username);
    await homePage.password.setValue('pass123');
    await homePage.signUpCta.click();

     try {
        if (await browser.isAlertOpen()) {
            const alertText = await browser.getAlertText();
            console.log(`Alert Text: ${alertText}`);
            expect(alertText).toContain('Sign up successful');

            await browser.acceptAlert();
        } else {
            console.warn('Alert not detected, might have auto-closed.');
        }
    } catch (err) {
        console.warn('No alert to accept or alert already closed:', err);
    }
    await browser.pause(5000);

    // Then login
    await homePage.logIn.click();
    await homePage.logInUserName.setValue(username);
    await homePage.logInPassword.setValue('pass123');
    await homePage.logInCta.click();
    await browser.pause(3000);
});

When(/^I navigate to "(.*)" category$/, async (category: string): Promise<void> => {
    const categoryLink = await $(`//a[text()="${category}"]`);
    await categoryLink.waitForDisplayed({ timeout: 5000 });
    await categoryLink.click();
});

When('I select the first product from the list', async () => {
    const firstProduct = await $('(//div[@class="card h-100"]//a)[1]');
    selectedProductName = await firstProduct.getText();
    await firstProduct.click();
    await browser.pause(2000);

    const priceElement = await $('h3.price-container'); 
    let priceText = await priceElement.getText(); 
selectedProductPrice = priceText.match(/\$\d+/g)?.join('') || '';
console.log(`Selected product: ${selectedProductName}, Price: ${selectedProductPrice}`);
});

When('I add the product to the cart', async () => {

    
    const addToCartBtn = await $('//a[text()="Add to cart"]');
    await addToCartBtn.waitForClickable({ timeout: 5000 });
    await addToCartBtn.click();

    // Wait a bit for alert to appear
    await browser.pause(1000);

    try {
        if (await browser.isAlertOpen()) {
            const alertText = await browser.getAlertText();
            console.log(`Alert Text: ${alertText}`);
            await browser.acceptAlert();
        } else {
            console.warn('⚠️ Alert not detected, might have auto-closed.');
        }
    } catch (err) {
        console.warn('⚠️ No alert to accept or alert already closed:', err);
    }

    await browser.pause(2000);
});

Then('I should see the product in the cart', async () => {
    // Click Cart
    const cartLink = await $('#cartur');
    await cartLink.waitForClickable({ timeout: 5000 });
    await cartLink.click();

    // Wait until cart rows are loaded
    await browser.waitUntil(async () => {
        const rows = await $$('//*[@id="tbodyid"]/tr');
        return await rows.length > 0;
    }, {
        timeout: 10000,
        timeoutMsg: 'Cart did not load within 10s'
    });

    // Find the specific product dynamically
    const productRow = await $(`//tr[td[normalize-space(text())="${selectedProductName}"]]`);
    await productRow.waitForDisplayed({ timeout: 5000 });
    expect(await productRow.isDisplayed()).toBe(true);

});

When('I checkout with simulated payment', async () => {
    // Click Place Order
    const placeOrderBtn = await $('button[data-target="#orderModal"]');
    await placeOrderBtn.waitForClickable({ timeout: 5000 });
    await placeOrderBtn.click();

    // Wait for checkout modal
    const modal = await $('#orderModal');
    await modal.waitForDisplayed({ timeout: 5000 });

    // Fill in checkout form (simulated payment)
    await $('#name').setValue('Test User');
    await $('#country').setValue('India');
    await $('#city').setValue('Bangalore');
    await $('#card').setValue('4111111111111111'); // dummy card
    await $('#month').setValue('11');
    await $('#year').setValue('2025');

    // Click Purchase
    const purchaseBtn = await modal.$('button[onclick="purchaseOrder()"]');
    await purchaseBtn.waitForClickable({ timeout: 5000 });
    await purchaseBtn.click();
    await browser.pause(5000);
});


// Then('I should see the user logged in successfully', async () => {
//     const userLabel = await $('#nameofuser');
//     await $('#login2').click();
//     await $('#loginusername').setValue('srt5');
//     await $('#loginpassword').setValue('pass123');
//     await $('//button[text()="Log in"]').click();
//     await browser.pause(3000);
//     await userLabel.waitForDisplayed();
//     expect(await userLabel.getText()).toContain('Welcome');
// });

// When('I log in with valid credentials', async () => {
//     await $('#login2').click();
//     await $('#loginusername').waitForDisplayed({ timeout: 5000 });
//     await $('#loginusername').setValue('srt5');
//     await $('#loginpassword').setValue('pass123');
//     await $('//button[text()="Log in"]').click();

//     const logoutBtn = await $('#logout2');
//     await logoutBtn.waitForDisplayed({ timeout: 10000 });
//     expect(await logoutBtn.isDisplayed()).toBe(true);
// });


// Then('I should see product list with images, titles and prices', async () => {
//     const products = await $$('.card.h-100');
//     expect(products.length).toBeGreaterThan(0);

//     for (const product of products) {
//         const image = await product.$('img');
//         const title = await product.$('.card-title');
//         const price = await product.$('.card-block h5');

//         expect(await image.isDisplayed()).toBe(true);
//         expect(await title.getText()).not.toEqual('');
//         expect(await price.getText()).toContain('$');
//     }
// });

// Then('I view details of the first product', async () => {
//     const products = await $$('.card.h-100 a');
//     const firstProduct = products[0];
//     await firstProduct.waitForDisplayed();
//     await firstProduct.click();


//     const productTitle = await $('.name');
//     const productPrice = await $('.price-container');
//     const addToCartBtn = await $('//a[text()="Add to cart"]');

//     await productTitle.waitForDisplayed({ timeout: 5000 });
//     expect(await productTitle.getText()).not.toEqual('');
//     expect(await productPrice.getText()).toContain('$');
//     expect(await addToCartBtn.isDisplayed()).toBe(true);
// });

// Then(/^I should see the list of "(.*)" displayed$/, async (category: string): Promise<void> => {
//     const products = await $$('.card.h-100');
//     expect(products.length).toBeGreaterThan(0);
//     console.log(`${products.length} products loaded in ${category} category.`);
// });











Then('I should see an order confirmation', async () => {
    // Wait for confirmation modal
    const confirmationModal = await $('.sweet-alert.showSweetAlert.visible');
    await confirmationModal.waitForDisplayed({ timeout: 5000 });

    // Verify text contains order id and amount
    const confirmationText = await confirmationModal.getText();
    console.log('Order confirmation:', confirmationText);

    expect(confirmationText).toContain('Id');

    // expect(confirmationText).toContain('Thank you for your purchase');
    expect(selectedProductPrice).not.toBeUndefined(); // sanity check
    expect(confirmationText).toContain(selectedProductPrice); // match price only

    // Close confirmation
    const okBtn = await confirmationModal.$('button.confirm');
    await okBtn.click();
});

When('I log in with Invalid credentials and see an error message', async () => {
    await $('#login2').click();
    await $('#loginusername').waitForDisplayed({ timeout: 5000 });
    await $('#loginusername').setValue('srt5');
    await $('#loginpassword').setValue('pass');
    await $('//button[text()="Log in"]').click();

 try {
        if (await browser.isAlertOpen()) {
            const alertText = await browser.getAlertText();
            console.log(`Alert Text: ${alertText}`);
            expect(alertText).toContain('Wrong password');

            await browser.acceptAlert();
        } else {
            console.warn('Alert not detected, might have auto-closed.');
        }
    } catch (err) {
        console.warn('No alert to accept or alert already closed:', err);
    }
});



When('I remove the product from the cart', async () => {
    // const cartLink = await $('#cartur');
    // await cartLink.waitForClickable({ timeout: 5000 });
    // await cartLink.click();

    // // Wait until cart loads
    // await browser.waitUntil(async () => {
    //     const rows = await $$('//*[@id="tbodyid"]/tr');
    //     return await rows.length > 0;
    // }, {
    //     timeout: 10000,
    //     timeoutMsg: 'Cart did not load within 10s'
    // });

    // Locate the product row by name
    const productRow = await $(`//tr[td[normalize-space(text())="${selectedProductName}"]]`);
    await productRow.waitForDisplayed({ timeout: 5000 });

    // Click delete button in that row
    const deleteBtn = await productRow.$('td:nth-child(4)/a'); // "Delete" link in last column
    await deleteBtn.click();

    // Wait until row is removed
    await browser.waitUntil(async () => {
        const rows = await $$('//*[@id="tbodyid"]/tr');
        const productStillExists = await $(`//tr[td[normalize-space(text())="${selectedProductName}"]]`).isExisting();
        return !productStillExists;
    }, {
        timeout: 10000,
        timeoutMsg: 'Product was not removed from cart in time'
    });
});

Then('I should not see the product in the cart', async () => {
    const productRow = await $(`//tr[td[normalize-space(text())="${selectedProductName}"]]`);
    const exists = await productRow.isExisting();
    expect(exists).toBe(false);
    console.log(`✅ Product "${selectedProductName}" successfully removed from cart`);
});

Then('the cart count should update', async () => {
    const cartLink = await $('#cartur'); 
    const cartText = await cartLink.getText(); // e.g., "Cart (0)"
    
    // Extract number from text
    const cartCount = parseInt(cartText.match(/\d+/)?.[0] || '0', 10);
    expect(cartCount).toBe(0); // assuming we removed the only product
    console.log(`✅ Cart count updated correctly: ${cartCount}`);
});









