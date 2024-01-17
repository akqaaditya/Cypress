# Use an official Node.js runtime as a base image
FROM node:16

# Set the working directory inside the container
WORKDIR /Users/Aditya.Pare/Documents/automation/cypress_revolution_automation

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install application dependencies
RUN npm install


# Expose the application port (if your application uses one)
EXPOSE 8080

# Define the command to run your application
CMD [ "npm", "start" ]