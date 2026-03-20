FROM node as builder

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./

RUN npm ci

COPY . .

# Ensure the logs directory exists and has proper permissions
RUN mkdir -p /usr/src/app/logs && chmod -R 777 /usr/src/app/logs

RUN npm run build

FROM node:slim

ENV NODE_ENV production
USER node

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./

RUN npm ci --production

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3042
CMD [ "node", "dist/server.js" ]