import {type Locator, type Page} from '@playwright/test';

export class HeaderComponent
{

    readonly cartLink :Locator;
    readonly cartBadge:Locator;
    readonly menuButton:Locator;
    readonly logo:Locator;


    constructor(page:Page)
    {
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.menuButton = page.getByRole('button',{name:'Open Menu'});
        this.logo = page.locator('.app_logo');

    }

    async openCart():Promise<void>
    {
       await this.cartLink.click();
    }

    async openMenu():Promise<void>
    {
        await this.menuButton.click();
    }

}