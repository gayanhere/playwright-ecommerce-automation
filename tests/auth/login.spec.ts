import {test, expect} from '@playwright/test';
import {LoginPage} from  '../../src/pages/LoginPage';
import { url } from 'node:inspector';


test("locked out user sees an error", async({page})=>{
const loginPage = new LoginPage(page);

await loginPage.goto();
await loginPage.login('locked_out_user','secret_sauce');

await expect (loginPage.errorMessage).toContainText('locked out');


});

test("valid credentials login", { tag: '@smoke' }, async ({page}) => {

const login = new LoginPage(page);
await login.goto();
await login.login('standard_user', 'secret_sauce');

await expect(page).toHaveURL('/inventory.html');
})

test ("invalid credentials login", async({page}) => {

const login = new LoginPage(page);

await login.goto();
await login.login('invalid_username', 'invalid_password');
await expect(login.errorMessage).toContainText('Username and password do not match any user in this service');

})


test("empty username login", async({page}) => {
const login = new LoginPage(page);

await login.goto();
await login.login('', 'secret_sauce');
await expect(login.errorMessage).toContainText('Username is required');

})


test ("Empty password login", async({page}) =>{
const login = new LoginPage(page);


await login.goto();
await login.login('standard_user','');
await expect(login.errorMessage).toContainText('Password is required');




})

