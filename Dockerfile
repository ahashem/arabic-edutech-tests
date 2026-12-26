# Runs the suite and serves the results. The tag must match the playwright version in package.json.
FROM mcr.microsoft.com/playwright:v1.66.1-noble
WORKDIR /work
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV HOST=0.0.0.0
CMD ["npm", "start"]
