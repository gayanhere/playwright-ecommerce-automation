import {expect, test} from '@playwright/test'
import {SingleItemPage} from '../../src/pages/SingleItemPage'
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';


test.beforeEach(async({page}) => {


const login = new LoginPage(page);
const inventory = new InventoryPage(page);

await login.goto();
await login.login('standard_user','secret_sauce');
await inventory.openProduct('Sauce Labs Backpack');





})

test("verify item name", { tag: '@smoke' },async({page}) =>{

const item = new SingleItemPage(page);

await expect(item.productName).toContainText('Sauce Labs Backpack');

})

