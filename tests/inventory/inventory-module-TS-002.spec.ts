import {test, expect} from '../../fixtures/hooks-fixture.ts';
import productsData from '../../test-data/products.data.json';
import {ProductName} from "../../utils/constants";

test.describe('Scenario-SC-006: Product Listing', {tag: [`@SC-006`, `@Product Listing`]}, () => {

        test('TC-INV-001', {tag: ['@TS-002', `@TC-INV-001`]}, async ({inventory}) => {
            test.info().annotations.push(
                {
                    type: "Test Suite",
                    description: "TS-002-Inventory & Products"
                },
                {
                    type: "Test Scenario",
                    description: `SC-006: Product Listing`
                },
                {
                    type: "Test Case ID",
                    description: 'TC-INV-001'
                }
            );

            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });
            await test.step('Verify tite', async () => {
                await expect(inventory.appLogo).toHaveText('Swag Labs');
                await expect(inventory.pageTitle).toHaveText('Products');
            });
        })


        test('TC-INV-002', {tag: ['@TS-002', `@TC-INV-002`, '@Visual']}, async ({inventory}) => {

            test.info().annotations.push(
                {
                    type: "Test Suite",
                    description: "TS-002-Inventory & Products"
                },
                {
                    type: "Test Scenario",
                    description: `SC-006: Product Listing`
                },
                {
                    type: "Test Case ID",
                    description: 'TC-INV-002'
                }
            );

            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });

            for (const product of Object.values(productsData)) {
                const productImage = inventory.getProductImage(product.name as ProductName);
                await test.step(`Verify product image: ${product.name}`, async () => {
                    await expect(productImage).toHaveScreenshot(`${product.name}.png`);
                });

            }
        });

        test('TC-INV-003', {tag: [`@TC-INV-003`]}, async ({inventory}) => {

            test.info().annotations.push(
                {
                    type: "Test Suite",
                    description: "TS-002-Inventory & Products"
                },
                {
                    type: "Test Scenario",
                    description: `SC-006: Product Listing`
                },
                {
                    type: "Test Case ID",
                    description: 'TC-INV-003'
                }
            );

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

test.describe('Scenario-SC-007: Product Information', {tag: [`@SC-007`, '@Product-Information']}, () => {

    test('TC-INV-004', {tag: ['@TS-002', '@TC-INV-004']}, async ({inventory, leftNavigation}) => {
        test.info().annotations.push(
            {
                type: "Test Suite",
                description: "TS-002-Inventory & Products"
            },
            {
                type: "Test Scenario",
                description: `SC-007: Product Listing`
            },
            {
                type: "Test Case ID",
                description: 'TC-INV-004'
            }
        );

        test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        for (const productData of Object.values(productsData)) {
            const productName = productData.name as ProductName;
            await test.step(`Verify Add to Cart functionality for product: ${productData.name}`, async () => {
                await inventory.addProductToCart(productName);
            });
            await test.step(`Verify product: ${productData.name} is added to cart'`, async () => {
                await expect(inventory.shoppingCart).toHaveText('1');
            });
            await test.step(`Verify Button text changed to Remove`, async () => {
                await expect(inventory.getProductButton(productName)).toHaveText(`Remove`);
            });
            await test.step('Change button to `Add to Cart`', async () => {
                await inventory.removeProductFromCart(productName);
            });
        }
    })

    test('TC-INV-005', {tag: ['@TS-002', '@TC-INV-005']}, async ({inventory, leftNavigation}) => {
        test.info().annotations.push(
            {
                type: "Test Suite",
                description: "TS-002-Inventory & Products"
            },
            {
                type: "Test Scenario",
                description: `SC-007: Product Listing`
            },
            {
                type: "Test Case ID",
                description: 'TC-INV-005'
            }
        );

        test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        let productAddedToCart = 1;
        for (const productData of Object.values(productsData)) {
            const productName = productData.name as ProductName;
            await test.step(`Verify Add to Cart functionality for product: ${productData.name}`, async () => {
                await inventory.addProductToCart(productName);
            });
            await test.step(`Verify product: ${productData.name} is added to cart'`, async () => {
                await expect(inventory.shoppingCart).toHaveText(`${productAddedToCart++}`);
            });
            await test.step(`Verify Button text changed to Remove`, async () => {
                await expect(inventory.getProductButton(productName)).toHaveText(`Remove`);
            });
        }

    })


})

test.describe('Scenario-SC-008: Product Sorting', {tag: [`@SC-008`, '@Product-Sorting']}, () => {

})



