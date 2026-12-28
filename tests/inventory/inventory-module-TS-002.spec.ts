import {test, expect} from '../../fixtures/hooks-fixture.ts';
import productsData from '../../test-data/products.data.json';
import {ProductName} from "../../utils/constants";

test.describe('Scenario-SC-006: Product Listing', {tag: [`@SC-006`, `@Product Listing`]}, () => {

        test('TC-INV-001', {tag: [`@TC-INV-001`]}, async ({inventory}) => {

            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });
            await test.step('Verify tite', async () => {
                await expect(inventory.appLogo).toHaveText('Swag Labs');
                await expect(inventory.pageTitle).toHaveText('Products');
            });
        })


        test('TC-INV-002', {tag: [`@TC-INV-002`, '@Visual']}, async ({inventory}) => {

            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });

            for (const product of Object.values(productsData)) {

                await test.step(`Verify product image: ${product.name}`, async () => {
                    const productImage = inventory.getProductImage(product.name as ProductName);
                    await expect(productImage).toHaveScreenshot(`${product.name}.png`);
                });

            }
        });

        test('TC-INV-003', {tag: [`@TC-INV-003`]}, async ({inventory}) => {

            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });

            for (const productData of Object.values(productsData)) {

                await test.step(`Verify product prices: ${productData.name}`, async () => {
                    const productName = productData.name as ProductName;
                    const productPrice = inventory.getProductPrice(productName);
                    console.log("productPrice = ", productPrice);
                    await expect(productPrice).toHaveText('$' + `${productData.price}`);
                });

            }
        });

    }
)

test.describe('Scenario-SC-007: Product Information',{tag: [`@SC-007`,'@Product-Information']}, () => {


})

test.describe('Scenario-SC-008: Product Sorting',{tag: [`@SC-008`,'@Product-Sorting']}, () => {

})



