import {test, expect} from '@playwright/test';
import {LoginPage} from  '../../src/pages/LoginPage';
import loginCases from '../../test-data/login-cases.json';
import {LoginCase} from '../../src/data/types';
import { validUser } from '../../src/data/users';
import { url } from 'node:inspector';



test("valid credentials login", { tag: '@smoke' }, async ({page}) => {

const login = new LoginPage(page);
await login.goto();
await login.login(validUser.username, validUser.password);

await expect(page).toHaveURL('/inventory.html');
})


// Data-driven tests: one test per row in login-cases.json
for (const data of loginCases as LoginCase[]){

test(`login fails: ${data.id}`,async({page}) => {

const login = new LoginPage(page);
await login.goto();
await login.login(data.username, data.password);
await expect(login.errorMessage).toHaveText(data.expectedError);


})

}



