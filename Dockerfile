ARG NODE_VERSION
FROM node:${NODE_VERSION}-alpine

WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install --global "pnpm@$(node -p 'require("./package.json").engines.pnpm')" \
    && pnpm install --prod --frozen-lockfile
COPY . .

ARG IP_SOURCE=forwarded_for
ENV IP_SOURCE=${IP_SOURCE}
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "index.ts"]
