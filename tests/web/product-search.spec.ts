import { test, expect } from '../../fixtures/pageFixtures';

test('Product search flow @master @sanity @regression @web', async ({
    homePage,
    searchPage,
}) => {
    await test.step('1) Search for MacBook', async () => {
        await homePage.goto();
        await homePage.search('MacBook');
    });

    await test.step('2) Verify search results', async () => {
        expect(await searchPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchPage.isProductVisible('MacBook')).toBeTruthy();
    });

    console.log('✅ Product search returned the expected MacBook!');
});
