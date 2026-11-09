import { expect, Page } from "@playwright/test";
import * as testContext from '../shared/test-context';

const timeOut: number = 3000;

export const verifyTabMenu = async (page: Page) => {
    console.log(`Verify Element On ${testContext.allPageLogin.homePage.homePage}`);
    const menuItems = [
        { name: 'Home', href: 'https://practicetestautomation.com/' },
        { name: 'Practice', href: 'https://practicetestautomation.com/practice/' },
        { name: 'Courses', href: 'https://practicetestautomation.com/courses/' },
        { name: 'AI Workshop', href: 'https://practicetestautomation.com/workshop' },
        { name: 'Blog', href: 'https://practicetestautomation.com/blog/' },
        { name: 'Contact', href: 'https://practicetestautomation.com/contact/' },
    ];

    const menu = page.locator('nav.menu');
    const menuList = menu.locator('#menu-primary-items');

    await expect(menu).toBeVisible({ timeout: timeOut });
    await expect(menuList).toBeVisible({ timeout: timeOut });
    await expect(menuList.locator(':scope > li')).toHaveCount(menuItems.length);

    for (const item of menuItems) {
        const link = menuList.getByRole('link', { name: item.name, exact: true });
        await expect(link).toBeVisible({ timeout: timeOut });
        await expect(link).toHaveAttribute('href', item.href);
    }
};