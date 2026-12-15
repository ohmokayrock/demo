1. จัดให้เป็น folder แบบนี้เท่านั้น และในไฟล์ 

![alt text](image.png)

example : 
//
name: Playwright tests
on:
  push:
    branches: [main, master]
  pull_request:
  workflow_dispatch:

permissions:
  contents: read
  
env:
  CI: 'true'
  HEADLESS: 'true'
  PLAYWRIGHT_HTML_OPEN: 'never'
  TZ: Asia/Bangkok

jobs:
  test:
    name: ${{ matrix.suite }}-tests
    runs-on: ubuntu-24.04
    timeout-minutes: 60

    strategy:
      fail-fast: false
      matrix:
        include:
          - suite: frontend
            command: npm run test:all:frontend:chrome

          - suite: backend
            command: npm run test:all:backend:chrome

    steps:
      - name: Checkout repository
        uses: actions/checkout@v6

      - name: Setup Node.js
        uses: actions/setup-node@v6
        with:
          node-version: '24'
          cache: npm

      - name: Prepare configs
        shell: bash
        env:
          BACKEND_CONFIG: ${{ secrets.PLAYWRIGHT_BACKEND_CONFIG }}
          FRONTEND_CONFIG: ${{ secrets.PLAYWRIGHT_FRONTEND_CONFIG }}
        run: |
          if [[ -z "$BACKEND_CONFIG" || -z "$FRONTEND_CONFIG" ]]; then
            echo "Missing Playwright configuration files"
            exit 1
          fi

          umask 077
          mkdir -p config

          printf '%s' "$BACKEND_CONFIG" > config/config-backend.yaml
          printf '%s' "$FRONTEND_CONFIG" > config/config-frontend.yaml

      - name: Install dependencies
        run: npm ci

      - name: Install Chromium
        if: matrix.suite == 'frontend'
        run: npx playwright install --with-deps chromium

      - name: Run ${{ matrix.suite }} tests
        run: ${{ matrix.command }}

      - name: Remove temporary configs
        if: ${{ always() }}
        run: |
          rm -f config/config-backend.yaml
          rm -f config/config-frontend.yaml

      - name: Upload reports and test results
        if: ${{ always() }}
        uses: actions/upload-artifact@v6
        with:
          name: playwright-results-${{ matrix.suite }}
          path: |
            playwright-report/
            test-results/
          if-no-files-found: ignore
          retention-days: 14
//

2. set file credential
![alt text](set-variable.png)

![alt text](set-page.png)

![alt text](set-finish.png)

