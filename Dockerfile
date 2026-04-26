# Use an official Python runtime as a parent image
FROM python:3.11-slim

# Set the working directory in the container
WORKDIR /app

# Install system dependencies if any (e.g., for certain python packages)
# RUN apt-get update && apt-get install -y --no-install-recommends build-essential && rm -rf /var/lib/apt/lists/*

# Copy the backend requirements file into the container at /app
COPY backend/requirements.txt .

# Install any needed packages specified in requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend source code into the container at /app
# We copy specifically from the backend folder so the container root contains main.py
COPY backend/ .

# Make port 8080 available to the world outside this container
# Render and Cloud Run use the $PORT environment variable, but EXPOSE is good practice
EXPOSE 8080

# Run uvicorn when the container launches
# Using sh -c to ensure environment variables like $PORT are expanded correctly
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}"]
