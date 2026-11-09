import { expect, Page } from "@playwright/test";
import * as testContext from '../shared/test-context';
import * as typeForLogin from '../shared/type';
import * as coreMenu from './core-menu';

const timeOut: number = 3000;

export const loginPage = (
    data: {
        transactionRow: () => typeForLogin.TransactionItem[]
        username: () => string;
        password: () => string;
    }
) => {
    return async (page: Page) => {
        const parametor = {
            username: data.username(),
            password: data.password(),
            transactionRow: data.transactionRow(),
        }
        console.log(`${testContext.allPageLogin.homePage.homePage} : Login`);
        // verify 
        await coreMenu.verifyTabMenu(page);
        await page.locator('#username').fill(parametor.username, { timeout: timeOut });
        await page.waitForTimeout(timeOut);
        await page.locator('#password').fill(parametor.password, { timeout: timeOut });
        await page.waitForTimeout(timeOut);
        await page.getByRole('button', { name: 'submit' }).click({ timeout: timeOut });
        // Add to Array list
        parametor.transactionRow[0] = {} as typeForLogin.TransactionItem;
        parametor.transactionRow[0].username = parametor.username;
        parametor.transactionRow[0].password = parametor.password;
    };
};
