# Build Stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --immutable --immutable-cache

COPY tsconfig.json ./
COPY src ./src
RUN yarn build

# Runtime Stage
FROM node:22-alpine

WORKDIR /app

# Copy only runtime files
COPY package.json yarn.lock ./
RUN yarn install --immutable --immutable-cache --mode=skip-build

# Copy compiled JS from build stage
COPY --from=build /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/server.js"]
