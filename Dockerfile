FROM node:22-alpine
WORKDIR /app
COPY package.json index.js index.test.js worker.js ./
COPY vendor ./vendor
RUN ! command -v qpdf
CMD ["npm", "test"]
