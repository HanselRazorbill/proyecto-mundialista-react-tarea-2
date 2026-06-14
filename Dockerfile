FROM node:22-alpine
WORKDIR /app-prueba
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 8989
CMD ["npm", "run", "dev"]