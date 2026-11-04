import { expect } from '@playwright/test';
import * as typeBase from '../../../../../../core/types/customer';

export function checkResponseSuccess(
    responseBody: typeBase.ResponseAddCustomer,
    expectedResponse: typeBase.ResponseAddCustomer,
) {
    expect(responseBody).toEqual(expectedResponse);
}


