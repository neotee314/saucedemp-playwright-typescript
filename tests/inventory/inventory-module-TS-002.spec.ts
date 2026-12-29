import {test, expect} from '../../fixtures/hooks-fixture.ts';
import productsData from '../../test-data/products.data.json';
import {ProductName, SortOption} from "../../utils/constants";

test.describe('Scenario-SC-006: Product Listing',
    {
        tag: ['@TS-002', `@SC-006`, `@Product-Listing`],
        annotation: [
            {type: "Test Suite", description: "TS-002-Inventory & Products"},
            {type: "Test Scenario", description: `SC-006: Product Listing`,}
        ]
    }, () => {

        test('TC-INV-001: Verify inventory page', {
            tag: [`@TC-INV-001`],
            annotation: [{type: "Test Case ID", description: 'TC-INV-001'}]
        }, async ({inventory}) => {
            await test.step('Open inventory page', async () => {
                await inventory.openInventoryPage();
            });
            await test.step('Verify tite', async () => {
                await expect(inventory.appLogo).toHaveText('Swag Labs');
                await expect(inventory.pageTitle).toHaveText('Products');
            });
        })


        test('TC-INV-002: Verify product images', {
            tag: [`@TC-INV-002`, '@Visual'],
            annotation: [{type: "Test Case ID", description: 'TC-INV-002'}]
        }, async ({inventory}) => {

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

        test('TC-INV-003: Verify Product prices', {
            tag: [`@TC-INV-003`],
            annotation: [{type: "Test Case ID", description: 'TC-INV-003'}]
        }, async ({inventory}) => {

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

test.describe('Scenario-SC-007: Product Information', {
    tag: ['@TS-002', `@SC-007`, `@Product-Information`],
    annotation: [
        {type: "Test Suite", description: "TS-002-Inventory & Products"},
        {type: "Test Scenario", description: `SC-007: Product Information`,}
    ]
}, () => {

    test('TC-INV-004: Verify Add to Cart functionality', {
        tag: ['@TC-INV-004'],
        annotation: [{type: "Test Case ID", description: 'TC-INV-004'}]
    }, async ({inventory}) => {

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
            await test.step('Change button to `Add to Cart`', async () => {
                await inventory.removeProductFromCart(productName);
            });

        }
    })

    test('TC-INV-005', {
        tag: ['@TS-002', '@TC-INV-005'],
        annotation: [{type: "Test Case ID", description: 'TC-INV-005'}]
    }, async ({inventory}) => {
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

    test('TC-INV-006', {
        tag: ['@TC-INV-006'],
        annotation: [{type: "Test Case ID", description: 'TC-INV-006'}]
    }, async ({inventory}) => {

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


})

test.describe('Scenario-SC-008: Product Sorting', {
    tag: ['@TS-002', `@SC-008`, '@Product-Sorting'],
    annotation: [
        {
            type: 'TS-002',
            description: 'TS-002-Inventory & Products'
        },
        {
            type: "Test Scenario",
            description: `SC-008-Product Sorting`
        }]
}, () => {

    test('TC-INV-007:Sort by Name A-Z', {
        tag: [`@TC-INV-007`],
        annotation: {type: "Test Case ID", description: 'TC-INV-007'}
    }, async ({inventory}) => {

        await test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        await test.step('Sort by Name A-Z', async () => {
            await inventory.sortProducts(SortOption.NAME_A_TO_Z);
        });
        await test.step('Verify products are sorted by name', async () => {
            const productNames = await inventory.getProductNames();
            expect(productNames).toEqual([...productNames].sort((a, b) => a.localeCompare(b)));
        });

    });

    test('TC-INV-008:Sort by Name Z-A', {
        tag: [`@TC-INV-007`],
        annotation: {type: "Test Case ID", description: 'TC-INV-008'}
    }, async ({inventory}) => {

        await test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        await test.step('Sort by Name Z-A', async () => {
            await inventory.sortProducts(SortOption.NAME_Z_TO_A);
        });
        await test.step('Verify products are sorted by name', async () => {
            const productNames = await inventory.getProductNames();
            expect(productNames).toEqual([...productNames].sort((a, b) => b.localeCompare(a)));
        });

    });

    test('TC-INV-009:Sort by Price Low-High', {
        tag: [`@TC-INV-009`],
        annotation: {type: "Test Case ID", description: 'TC-INV-009'}
    }, async ({inventory}) => {

        await test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        await test.step('Sort by Price Low-High', async () => {
            await inventory.sortProducts(SortOption.PRICE_LOW_TO_HIGH);
        });
        await test.step('Verify products are sorted by name', async () => {
            const productPrices = await inventory.getProductPrices();
            expect(productPrices).toEqual([...productPrices].sort((a, b) => a - b));
        });

    });

    test('TC-INV-010:Sort by Price High-Low', {
        tag: [`@TC-INV-010`],
        annotation: {type: "Test Case ID", description: 'TC-INV-010'}
    }, async ({inventory}) => {

        await test.step('Open inventory page', async () => {
            await inventory.openInventoryPage();
        });
        await test.step('Sort by Price High-Low', async () => {
            await inventory.sortProducts(SortOption.PRICE_HIGH_TO_LOW);
        });
        await test.step('Verify products are sorted by name', async () => {
            const productPrices = await inventory.getProductPrices();
            expect(productPrices).toEqual([...productPrices].sort((a, b) => b - a));
        });

    });

})



