
import { request, APIRequestContext, Page, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import dayjs from 'dayjs';

export function scrollElementById(
  id: {
    value: string;
  }
) {
  return async (page: Page) => {
    const element = page.locator(`#${id.value}`);
    const el = element.first();
    await el.waitFor({ state: 'visible' });
    await el.evaluate((e) => {
      e.scrollIntoView({ block: 'center' });
    });
  }
}

export function scrollElementByName(
  name: {
    role: Parameters<Page['getByRole']>[0];
    value: string;
  }
) {
  return async (page: Page) => {
    const element = page.getByRole(name.role, { name: name.value });
    const el = element.first();
    await el.waitFor({ state: 'visible' });
    await el.evaluate((e) => {
      e.scrollIntoView({ block: 'center' });
    });
  }
}

export function scrollElementByText(
  textMss: {
    value: string;
    class: string;
  }
) {
  return async (page: Page) => {
    const locator = page.locator(textMss.class).filter({
      hasText: textMss.value
    });
    await expect(locator.first()).toBeVisible();
    await locator.waitFor({ state: 'visible' });
    await locator.evaluate((e) => {
      e.scrollIntoView({ block: 'center' });
    });
  }
}

export function captureScreenShort(
  options: {
    basePath: string;
    fileName: string;
    delayTime: number;
    pageResolver?: (
      currentPage: Page,
      pages?: {
        oldPage?: Page;
        newPage?: Page;
      }
    ) => Page;
  }
) {
  return async (
    page: Page,
    context: {
      screenshotManager: {
        getPath: (pageName: string) => {
          folder: string;
          fileName: string;
        };
      };
      pages?: {
        oldPage?: Page;
        newPage?: Page;
      };
    }
  ) => {

    await page.waitForTimeout(options.delayTime);
    const targetPage = options.pageResolver
      ? options.pageResolver(page, context.pages)
      : page;
    const generated = context.screenshotManager.getPath(options.fileName);
    const safeFolder = generated.folder.replace(/[<>:"\\|?*]+/g, '_');
    const safeFileName = generated.fileName.replace(/[<>:"/\\|?*]+/g, '_');
    const folderPath = path.join(
      options.basePath,
      safeFolder
    );
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, {
        recursive: true
      });
    }
    const filePath = path.join(folderPath, `${safeFileName}.png`);
    await targetPage.screenshot({
      path: filePath,
      fullPage: true
    });
    console.log(`📸 Screenshot saved: ${filePath}`);
  };
}

interface BaseApi {
  url: string;
  method: string;
  params?: Record<string, string>;
  headers?: Record<string, string>;
  body?: Record<string, unknown>;
  form?: Record<string, string>;
}

interface InputBaseAPI {
  method: | 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
}

const methodMap = {
  GET: callApiGET,
  POST: callApiPOST,
  PUT: callApiPUT,
  PATCH: callApiPATCH,
  DELETE: callApiDELETE,
};

export const formatDate = (format: string, date: string,): string => {
  const parsedDate = dayjs(date);
  if (!parsedDate.isValid()) {
    return date;
  }
  return parsedDate.format(format);
};

type DateFormat =
  | 'YYYY-MM-DD'
  | 'DD/MM/YYYY'
  | 'YYYY-MM-DD HH:mm:ss'
  | 'YYYY-MM-DD_HH_mm_ss'
  | 'HH:mm';

export function getCurrentDate(format: DateFormat | string = 'YYYY-MM-DD'): string {
  const now = new Date();
  const fullYear = now.getFullYear();
  const shortYear = String(fullYear).slice(-2);
  const map: Record<string, string> = {
    YYYY: fullYear.toString(),
    YY: shortYear,
    MM: String(now.getMonth() + 1).padStart(2, '0'),
    M: String(now.getMonth() + 1),
    DD: String(now.getDate()).padStart(2, '0'),
    D: String(now.getDate()),
    HH: String(now.getHours()).padStart(2, '0'),
    H: String(now.getHours()),
    mm: String(now.getMinutes()).padStart(2, '0'),
    m: String(now.getMinutes()),
    ss: String(now.getSeconds()).padStart(2, '0'),
    s: String(now.getSeconds()),
  };
  let result = format;
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    result = result.replace(new RegExp(key, 'g'), map[key]);
  }
  return result;
}

export function getCurrentThaiDate(format: DateFormat | string = 'DD/MM/YYYY'): string {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const year = parts.find(p => p.type === 'year')!.value;
  const month = parts.find(p => p.type === 'month')!.value;
  const day = parts.find(p => p.type === 'day')!.value;

  const map: Record<string, string> = {
    YYYY: year,
    YY: year.slice(-2),
    MM: month,
    M: String(Number(month)),
    DD: day,
    D: String(Number(day)),
    HH: String(now.getHours()).padStart(2, '0'),
    H: String(now.getHours()),
    mm: String(now.getMinutes()).padStart(2, '0'),
    m: String(now.getMinutes()),
    ss: String(now.getSeconds()).padStart(2, '0'),
    s: String(now.getSeconds()),
  };

  let result = format;
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);

  for (const key of keys) {
    result = result.replace(new RegExp(key, 'g'), map[key]);
  }

  return result;
}

export function getCurrentDateISO(): string {
  return new Date().toISOString();
}

export async function callApiPOST(data: BaseApi) {
  const api: APIRequestContext = await request.newContext();
  const response = await api.post(data.url, {
    headers: data.headers,
    params: data.params,
    form: data.form,
    data: data.body,
    failOnStatusCode: false,
  });;
  return response;
}

export async function callApiGET(data: BaseApi) {
  const api: APIRequestContext = await request.newContext();
  const response = await api.get(data.url, {
    headers: data.headers,
    params: data.params,
    form: data.form,
    data: data.body,
    failOnStatusCode: false,
  });;
  return response;
}

export async function callApiPATCH(data: BaseApi) {
  const api: APIRequestContext = await request.newContext();
  const response = await api.get(data.url, {
    headers: data.headers,
    params: data.params,
    form: data.form,
    data: data.body,
    failOnStatusCode: false,
  });;
  return response;
}

export async function callApiPUT(data: BaseApi) {
  const api: APIRequestContext = await request.newContext();
  const response = await api.get(data.url, {
    headers: data.headers,
    params: data.params,
    form: data.form,
    data: data.body,
    failOnStatusCode: false,
  });;
  return response;
}

export async function callApiDELETE(data: BaseApi) {
  const api: APIRequestContext = await request.newContext();
  const response = await api.get(data.url, {
    headers: data.headers,
    params: data.params,
    form: data.form,
    data: data.body,
    failOnStatusCode: false,
  });;
  return response;
}

export function requireFields(obj: any, fields: string[]) {
  for (const field of fields) {
    const value = field.split('.').reduce((o, k) => o?.[k], obj);
    console.log("value ", value);
    if (value === undefined || value === null || value === '') {
      console.log(`Missing field: ${field}`);
      throw new Error(`Missing field: ${field}`);
    }
  }
}

export function replaceFileNameJson(fileName: any) {
  const replaceJsonName = fileName.replace(/\.js$|\.json$/, '')
  return replaceJsonName;
}

export async function inputForCallApi(methodApi: InputBaseAPI, requestAll: BaseApi) {
  const method = methodApi.method;
  if (!method || !(method in methodMap)) {
    throw new Error(`Invalid API method: ${method}`);
  }
  return methodMap[methodApi.method](requestAll);
}

export function checkString(data: string) {
  let isCheckData: boolean = false;
  if (data != null && data != "") {
    isCheckData = true
  }
  return isCheckData
}

export function generateRandomDigit(number: number): string {
  const max = 10 ** number;
  const num = Math.floor(Math.random() * max);
  return num.toString().padStart(number, '0');
}

export function extractApiList(input: any) {
  const result: any[] = [];
  if (Array.isArray(input)) {
    for (const item of input) {
      for (const value of Object.values(item)) {
        if (value && Array.isArray((value as any).api)) {
          result.push(...(value as any).api);
        }
      }
    }
  }
  else if (typeof input === 'object') {
    for (const value of Object.values(input)) {
      if (value && Array.isArray((value as any).api)) {
        result.push(...(value as any).api);
      }
    }
  }
  return result;
}

export async function sumStringArray(number: string[]) {
  let netAmountSum = 0;
  for (const sum of number) {
    netAmountSum += parseFloat(sum.replace(/,/g, ''));
  }
  const formatter: string = netAmountSum.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return formatter;
}

export const createScreenshotManager = (caseName: string) => {
  let screenshotSequence = 1;
  return {
    reset() {
      screenshotSequence = 1;
    },
    getPath(pageName: string) {
      const number = String(screenshotSequence).padStart(2, '0');
      screenshotSequence++;
      return {
        folder: caseName,
        fileName: `${number}_${pageName}`
      };
    }
  };
};