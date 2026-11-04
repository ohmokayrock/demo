import { Page, test } from '@playwright/test';
import * as testcase from './testcase';
import * as testContext from '../shared/test-context';
import * as utilsForLogin from '../shared/utilsForLogin';

const delayTime: number = 2000;

for (const [groupName, group] of Object.entries(testcase.businessCase)) {
    test.describe(`${testContext.nameService} - ${groupName}`, () => {
        for (const [caseName, caseData] of Object.entries(group)) {
            test(`${testContext.nameService} : ${caseName}`, async ({ page }) => {
                console.log(`\ncaseName : ${JSON.stringify(caseName, null, 2)}`);
                const screenshotManager = utilsForLogin.createScreenshotManager(caseName);
                testcase.transactionRow.length = 0;
                await page.goto(testContext.urlBase);
                for (const [stepKey, stepValue] of Object.entries(caseData)) {
                    if (!stepKey.startsWith('step') || !Array.isArray(stepValue)) continue;
                    for (const step of stepValue as Step[]) {
                        if (typeof step === 'function') {
                            await step(page, { screenshotManager });
                        } else {
                            throw new Error(`Unknown step`);
                        }
                    }
                }
            });
        }
        test.afterEach(async () => {
            await new Promise(resolve => setTimeout(resolve, delayTime));
            console.log("transactioNRow " + JSON.stringify(testcase.transactionRow, null, 2));
        });
    });
}

type Step =
    | StepFn
    | {
        request: {
            file: string;
            path: string;
        };
    };
type StepFn = (
    page: Page,
    context: {
        screenshotManager: ReturnType<typeof utilsForLogin.createScreenshotManager>;
    }
) => Promise<void>;
