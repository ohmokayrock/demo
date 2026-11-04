import * as fs from 'fs';
import * as path from 'path';

export const getTsFiles = (dirPath?: string): string[] => {
    if (!dirPath) {
        throw new Error('dirPath is undefined');
    }
    const files = fs.readdirSync(dirPath);
    return files.filter(file => file.endsWith('.ts'));
};

export const loadAllTestCasesFromTS = (dirPath: string): any[] => {
    const files = getTsFiles(dirPath);
    const allCases: any[] = [];
    for (const file of files) {
        const fullPath = path.resolve(dirPath, file);
        const module = require(fullPath);
        let data;
        if (typeof module.default === 'function') {
            data = module.default();
        } else {
            data = module.default;
        }
        allCases.push({
            fileName: file,
            data
        });
    }
    return allCases;
};

export function loadTestCaseByFileName(fileName: string, dirPath: string) {

    const fullPath = path.resolve(dirPath, fileName);
    console.log(`Loading test case from file: ${fileName} in directory: ${dirPath} full path: ${fullPath}`);
    delete require.cache[require.resolve(fullPath)];

    const module = require(fullPath);

    if (typeof module.default === 'function') {
        return module.default();
    }

    return module.default;
}