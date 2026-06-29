FROM node:20-bullseye-slim
WORKDIR /app

RUN apt-get update && apt-get install -y openssl libssl1.1 && rm -rf /var/lib/apt/lists/*

COPY backend/package.json backend/package-lock.json ./
RUN npm install

COPY backend/tsconfig.json ./
COPY prisma.config.ts ./
COPY prisma ./prisma
COPY backend/src ./src

ENV DATABASE_URL=postgres://postgres:postgres@postgres:5432/financeapp
RUN npx prisma generate
RUN npm run build

EXPOSE 4000
CMD ["node", "dist/index.js"]
