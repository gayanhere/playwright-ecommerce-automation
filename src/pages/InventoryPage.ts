import { Page, Locator } from "@playwright/test";
import {BasePage} from './BasePage';
import { HeaderComponent } from "../components/HeaderComponent";

export type sortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage
{
    readonly url = '/inventory.html';

    //components
    readonly header:HeaderComponent;

    //Locators
    readonly title: Locator;
    readonly sortDropdown: Locator;
    readonly productCards: Locator;
    readonly productNames: Locator;
    readonly cartIcon: Locator;
    readonly itemPrices: Locator;
    readonly shoppingCartBadge: Locator;
  

    constructor(page: Page)
    {
        super(page);
        this.title = page.getByTestId('title');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.productCards = page.getByTestId('inventory-item');
        this.productNames = page.getByTestId('inventory-item-name');
        this.cartIcon = page.getByTestId('shopping-cart-link');
        this.itemPrices = page.getByTestId('inventory-item-price');
        this.shoppingCartBadge = page.getByTestId('shopping-cart-badge');
        this.header = new HeaderComponent(page);

    }

//Helpers

private productCard(productName:string):Locator
{
return this.productCards.filter({has:this.page.getByTestId('inventory-item-name').getByText(productName,{exact:true}),});

}

//Actions
async addToCart  (productName:string) :Promise<void>
{
 await this.productCard(productName).getByRole('button',{name:'Add to cart'}).click();
}


async removeFromCart(productName:string):Promise<void>
{
    await this.productCard(productName).getByRole('button',{name:'Remove'}).click();
}

async sortBy(option:sortOption):Promise<void>
{
    await this.sortDropdown.selectOption(option);
}

async getProductName(productName:string):Promise<void>
{
    await this.productNames.allTextContents();
}


async openProduct(productName:string)
{
    await this.productCard(productName).getByTestId('inventory-item-name').click();
    await this.page.waitForURL(/inventory-item\.html/);

}

}
