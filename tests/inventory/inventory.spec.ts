import {test, expect} from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage} from '../../src/pages/InventoryPage';
import { HeaderComponent } from '../../src/components/HeaderComponent';


test.beforeEach ("Login", async ({page}) => {

const login = new LoginPage(page);
await login.goto();
await login.login('standard_user','secret_sauce');

 })


test ("Verify URL", async  ({page})=>
{
const inventory = new InventoryPage(page);
const expectedUrl = inventory.url;
await expect(page).toHaveURL(expectedUrl);

})  

test("Verify site logo", async({page}) => {

const header = new HeaderComponent(page);
await expect(header.logo).toHaveText('Swag Labs');

})

test("Verify cart logo exists", async({page}) =>{

const inventory  = new InventoryPage(page);
await expect(inventory.cartIcon).toBeVisible();

})

test ("Verify sort functionality",{ tag: '@smoke' }, async ({page}) =>{
const inventory = new InventoryPage(page);

await inventory.sortBy('lohi');
await expect(inventory.itemPrices.first()).toHaveText('$7.99');

})

test("Verify sort by price ascending", async ({page}) => {

const inventory = new InventoryPage(page);
await inventory.sortBy('lohi');
const priceTexts = await inventory.itemPrices.allTextContents();
const prices = priceTexts.map(text => Number(text.replace('$','')));
expect(prices).toEqual([...prices].sort((a,b) => a -b ));

})

test("Verify sort by name ascending", async({page}) =>{

const inventory = new InventoryPage(page);
await inventory.sortBy('az');
const itemNames =await inventory.productNames.allTextContents();
expect(itemNames).toEqual([...itemNames].sort((a,b) => a.localeCompare(b)));

})

test ("Verify sort by price descending", async ({page}) => {

const inventory = new InventoryPage(page);

await inventory.sortBy('hilo');
const priceTexts = await inventory.itemPrices.allTextContents();
const prices = priceTexts.map(text =>Number(text.replace('$','')));
expect(prices).toEqual([...prices].sort((a,b) => (b -a)));


})


test("Verify add to cart reflects in cart badge", async ({page}) => {

const inventory = new InventoryPage(page);

await inventory.addToCart('Sauce Labs Backpack');
await expect(inventory.shoppingCartBadge).toHaveText('1');
})


test("Open item", async ({page}) =>{

const inventory = new InventoryPage(page);

await inventory.openProduct('Sauce Labs Backpack');
 
await expect(page).toHaveURL(/inventory-item\.html/)

})

test ("Verify remove from cart", async ({page}) =>{

    const inventory = new InventoryPage(page);

    await inventory.addToCart('Sauce Labs Backpack');
    await expect (inventory.shoppingCartBadge).toHaveText('1');

    await inventory.removeFromCart('Sauce Labs Backpack');
    await expect(inventory.shoppingCartBadge).toBeHidden();



})











