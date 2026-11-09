import { expect } from '@playwright/test';
import * as typeBase from '../../../../../../core/types/token';

export function checkResponseSuccess(
    responseBody: typeBase.ResponseLogin,
    expectedResponse: typeBase.ResponseLogin,
) {
    expect(responseBody).toHaveProperty('accessToken');
    expect(responseBody).toHaveProperty('refreshToken');
    expect(responseBody).toHaveProperty('id', expectedResponse.id);
    expect(responseBody).toHaveProperty('username', expectedResponse.username);
    expect(responseBody).toHaveProperty('email', expectedResponse.email);
    expect(responseBody).toHaveProperty('firstName', expectedResponse.firstName);
    expect(responseBody).toHaveProperty('lastName', expectedResponse.lastName);
    expect(responseBody).toHaveProperty('gender', expectedResponse.gender);
    expect(responseBody).toHaveProperty('image', expectedResponse.image);
}


