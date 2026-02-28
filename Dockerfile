FROM node:18

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

EXPOSE 3006

# Use npx to find the local vite installation
CMD ["npx", "vite", "--port", "3006", "--host"]