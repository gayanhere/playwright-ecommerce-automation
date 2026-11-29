import { Page,Locator} from '@playwright/test';
import {BasePage} from './BasePage';



export class SingleItemPage
{
    readonly url = /inventory-item\.html\?id=\d+/;
    readonly productName :Locator;
    readonly productPrice:Locator;
    readonly addToCartButton:Locator;
     

    public constructor(page:Page)
    {
        this.productName = page.locator('.inventory_details_name.large_size');
        this.productPrice = page.locator('.inventory_details_price');
        this.addToCartButton = page.getByRole('button',{name:'add-to-cart'});
    }



    async addToCart()
    {
        await this.addToCartButton.click();

    }


    

}