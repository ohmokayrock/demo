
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


