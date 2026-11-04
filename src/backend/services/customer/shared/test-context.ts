import * as typeCheckResponse from './type';

export const backendConfig: any = process.env.BACKEND_CONFIG != null
    && process.env.BACKEND_CONFIG != "" ?
    JSON.parse(process.env.BACKEND_CONFIG!) : "";

export const frontendConfig: any = process.env.FRONTEND_CONFIG != null
    && process.env.FRONTEND_CONFIG != "" ?
    JSON.parse(process.env.FRONTEND_CONFIG!) : "";

export const baseUrl = backendConfig.env == "SIT" ?
    backendConfig.all_item.url.sit :
    backendConfig.all_item.url.uat;

export const nameApiAddCustomer: string = backendConfig.all_item.services.customer.post_customer.api.name_api;
export const nameApiGetCustomer: string = backendConfig.all_item.services.customer.get_customer.api.name_api;
export const nameApiPostToken: string = backendConfig.all_item.services.auth.post_token.api.name_api;

export const testCasePath = {
    addCustomer: backendConfig.all_item.services.customer.base_path +
        backendConfig.all_item.services.customer.post_customer.test_case_path,
    getCustomer: backendConfig.all_item.services.customer.base_path +
        backendConfig.all_item.services.customer.get_customer.test_case_path,
}

