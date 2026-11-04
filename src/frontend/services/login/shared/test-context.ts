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

export const nameService: string = "login Service";
export const urlBase: string = frontendConfig.env == "SIT" ? frontendConfig.web.url.sit : frontendConfig.web.url.uat;
export const allPageLogin = {
    homePage: {
        homePage: "Home Page",
        clickSubmitLogin: "Click Submit Login",
    },
    afterLogin: {
        afterLogin: "After login Page",
    }
}

