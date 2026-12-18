FROM node:23-alpine3.19
COPY . .
RUN npm i 
RUN npm i -g typescript
CMD ["npm", "run", "start"]
EXPOSE 8081
