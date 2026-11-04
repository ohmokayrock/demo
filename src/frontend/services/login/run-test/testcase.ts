import * as testContext from '../shared/test-context';
import * as utils from '../../../../../core/utils/utils';
import * as typeForClaim from '../shared/type';
// Page
import * as loginMenu from '../all-menu/login-page';
import * as afterLoginMenu from '../all-menu/after-login-page';

export let transactionRow: typeForClaim.TransactionItem[] = [];

export const businessCase = {
    "LoginCase": {
        'Normal Case': {
            step1: [
                utils.captureScreenShort({
                    basePath: 'test-results/screenshots',
                    fileName: 'before Login',
                    delayTime: 1000,
                }),
                loginMenu.loginPage({
                    username: () => testContext.frontendConfig.web.tester.username,
                    password: () => testContext.frontendConfig.web.tester.password,
                    transactionRow: () => transactionRow
                }),
            ],
            step2: [
                afterLoginMenu.afterLogin({
                    transactionRow: () => transactionRow
                }),
                utils.captureScreenShort({
                    basePath: 'test-results/screenshots',
                    fileName: 'after-login',
                    delayTime: 1000,
                }),
            ]
        },
    }
};
