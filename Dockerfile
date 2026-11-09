FROM node:24-bookworm-slim

WORKDIR /app

ENV HEADLESS=true \
    PLAYWRIGHT_BROWSERS_PATH=/ms-playwright \
    PLAYWRIGHT_HTML_OPEN=never \
    TZ=Asia/Bangkok

# Keep devDependencies: Playwright and TypeScript are needed to run the tests.
COPY package.json package-lock.json ./
RUN npm ci --include=dev \
    && npx playwright install --with-deps chromium \
    && npm cache clean --force \
    && rm -rf /var/lib/apt/lists/*

COPY playwright.config.ts tsconfig.json ./
COPY core ./core
COPY src ./src

# Supply environment-specific configuration with a read-only runtime mount.
RUN mkdir -p config playwright-report test-results

CMD ["npx", "playwright", "test", "--project=backend", "--project=frontend-chrome"]
