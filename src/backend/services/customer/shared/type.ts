
import * as typeBaseCustomer from '../../../../../core/types/customer';
import * as typeBaseAuth from '../../../../../core/types/token';

export interface TypeForCheckRequest {
    request: any;
    nameApi: string
}

export interface typeForPage {
    statusCode: number,
    expectResponse: any,
    responseBody: any,
    nameApiForCheck: string
}

export interface TestCaseExecutionResult {
    status: string;
    description: string;
    statusCode?: number;
    request?: unknown;
    response?: unknown;
}

export interface AllResponse {
    requestBodyGetCustomer?: typeBaseCustomer.RequestGetCustomer;
    responseBodyGetCustomer?: typeBaseCustomer.ResponseGetCustomer;
    requestBodyPostToken?: typeBaseAuth.RequestLogin;
    responseBodyPostToken?: typeBaseAuth.ResponseLogin;
}

