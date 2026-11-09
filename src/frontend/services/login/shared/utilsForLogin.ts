

export const createScreenshotManager = (caseName: string) => {
    let screenshotSequence = 1;
    return {
        reset() {
            screenshotSequence = 1;
        },
        getPath(pageName: string) {
            const number = screenshotSequence;
            screenshotSequence++;
            return {
                folder: caseName,
                fileName: `${number}. ${pageName}`
            };
        }
    };
};
