FROM node:22-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN apt-get update && apt-get install -y python3 make g++
RUN npm install lightningcss --build-from-source
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist/saas-web/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
