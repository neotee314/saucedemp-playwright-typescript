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

            for (const [productId, product] of Object.entries(productsData)) {

                await test.step(`Verify product image: ${product.name}`, async () => {
                    const productImage = inventory.getProductImage(product.name as ProductName);
                    await expect(productImage).toHaveScreenshot(`${product.name}.png`);
                });

            }
        });

    }
)


