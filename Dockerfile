# Playwright image with browsers preinstalled – keep the version in sync with package.json
FROM mcr.microsoft.com/playwright:v1.56.1-noble

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

CMD ["npx", "playwright", "test"]
