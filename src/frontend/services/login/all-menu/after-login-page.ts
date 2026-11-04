import { expect, Page } from "@playwright/test";
import * as testContext from '../shared/test-context';
import * as typeForLogin from '../shared/type';
import * as coreMenu from './core-menu';

const timeOut: number = 3000;

export const afterLogin = (
    data: {
        transactionRow: () => typeForLogin.TransactionItem[]
    }
) => {
    return async (page: Page) => {
        const parametor = {
            transactionRow: data.transactionRow(),
        }
        console.log(`${testContext.allPageLogin.afterLogin.afterLogin}`);
        // verify 
        await coreMenu.verifyTabMenu(page);
        await expect(page.getByRole('heading', { name: 'Logged In Successfully', exact: true })).toBeVisible({ timeout: timeOut });
        await expect(page.getByText('Congratulations student. You successfully logged in!',
            { exact: true })).toBeVisible({ timeout: timeOut });
        await expect(page.getByRole('link', { name: 'Log out', exact: true }))
            .toBeVisible({ timeout: timeOut });
        await expect(page.getByRole('link', { name: 'Log out', exact: true }))
            .toHaveAttribute('href', 'https://practicetestautomation.com/practice-test-login/', { timeout: timeOut });
        // Add to Array
        parametor.transactionRow[0].wordingAfterLogin = "login success"
    };
};
