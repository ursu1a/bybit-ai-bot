FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run lint

RUN npm run build

RUN npm prune --production

CMD ["node", "dist/index.js"]