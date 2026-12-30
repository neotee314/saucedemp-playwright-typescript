import {test, expect} from '../../fixtures/hooks-fixture';

import productsData from '../../test-data/products.data.json';
import {ProductName} from "../../utils/constants";


test.describe('Test Scenario SC-009: Product Navigatoin & Details Validation',
    {
        tag: ['@TS-003', '@SC-009', '@Product-Navigation'],
        annotation: [
            {type: "Test Suite", description: "TS-003-Product Details"},
            {type: "Test Scenario", description: `SC-009:Product Navigation`,}]
    }, () => {

        test('Verify product detail navigation for all products', {
            tag: ['@TC-PD-001', '@VISUAL'],
            annotation: [{type: "Test Case ID", description: `TC-PD-001`},]
        }, async ({openLoginPage, page, inventory, productDetail}) => {

            await inventory.openInventoryPage();

            for (const product of Object.values(productsData)) {

                await test.step(`Open ${product.name} detail page by clicking on name`, async () => {
                    await inventory.openProductDetailByName(product.name as ProductName);
                });
                await test.step('Wait for product detail page to load', async () => {
                    await expect(productDetail.backToProductsButton).toBeVisible();
                })

                await test.step('Verify name', async () => {
                    await expect(productDetail.productName).toHaveText(product.name as ProductName);
                })
                await test.step('Verify price', async () => {
                    await expect(productDetail.productPrice).toHaveText(`$${product.price}`);
                })
                await test.step('Verify Image', async () => {
                    await expect(productDetail.productImage).toHaveScreenshot(product.image);
                })
                await test.step('Back to inventory page', async () => {
                    await productDetail.backToInventory();
                });

            }

            for (const product of Object.values(productsData)) {

                await test.step(`Open ${product.name} detail page by clicking on Image`, async () => {
                    await inventory.openProductDetailByImage(product.name as ProductName);
                });
                await test.step('Wait for product detail page to load', async () => {
                    await expect(productDetail.backToProductsButton).toBeVisible();
                })

                await test.step('Verify name', async () => {
                    await expect(productDetail.productName).toHaveText(product.name as ProductName);
                })
                await test.step('Verify price', async () => {
                    await expect(productDetail.productPrice).toHaveText(`$${product.price}`);
                })
                await test.step('Verify Image', async () => {
                    await expect(productDetail.productImage).toHaveScreenshot(product.image);
                })
                await test.step('Back to inventory page', async () => {
                    await productDetail.backToInventory();
                });

            }
        })

        test('Add product from detail page', {
            tag: ['@TC-PD-002'],
            annotation: [{type: "Test Case ID", description: `TC-PD-002`},]
        }, async ({openLoginPage, page, inventory, productDetail}) => {

            await inventory.openInventoryPage();

            let productAdded = 1;
            for (const product of Object.values(productsData)) {

                await test.step(`Open ${product.name} detail page by clicking on name`, async () => {
                    await inventory.openProductDetailByName(product.name as ProductName);
                });
                await test.step('Wait for product detail page to load', async () => {
                    await expect(productDetail.backToProductsButton).toBeVisible();
                })

                await test.step('Add product to cart', async () => {
                    await productDetail.addToCart();
                });

                await test.step('Verify product added to shopping cart', async () => {
                    await expect(productDetail.cartBadge).toHaveText(`${productAdded++}`);
                });
                await test.step('Verify Button changed to Remove', async () => {
                    await expect(productDetail.getCartButton('Remove')).toHaveText('Remove');
                })

                await test.step('Back to inventory page', async () => {
                    await productDetail.backToInventory();
                });

            }

        })

    })