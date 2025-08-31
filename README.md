# Microservices-Based Web Hosting Platform  

This project is a **microservices-based web hosting platform** that allows users to deploy web applications directly from their GitHub repositories. By simply providing a GitHub URL, users can obtain a deployed link with a custom subdomain.  

---

## 🚀 Features  

- **GitHub Integration** – Users provide a GitHub repository URL, and the platform automatically handles the deployment.  
- **Automated Build Service** – Dockerized build system that compiles React apps with `npm`, manages Docker images with AWS ECR, and uploads build artifacts to S3.  
- **API Service** – Handles incoming GitHub URLs, triggers AWS ECS tasks via AWS SDK, and returns hosted links.  
- **Reverse Proxy Service** – Built with **Express.js**, dynamically routes requests to S3 buckets based on subdomains for seamless request handling.  
- **Scalable Microservices** – Each service is containerized, ensuring modularity, scalability, and maintainability.  

---

## 🛠️ Architecture  

The platform consists of multiple microservices:  

1. **Build Service**  
   - Uses Docker to build React projects.  
   - Pushes Docker images to AWS ECR.  
   - Uploads compiled files to AWS S3.  

2. **API Service**  
   - Accepts GitHub repository URLs.  
   - Triggers AWS ECS tasks for building and deployment.  
   - Returns a deployed link with a custom subdomain.  

3. **Reverse Proxy Service**  
   - Routes traffic based on subdomains.  
   - Forwards requests to the appropriate S3 bucket.  
   - Built with **Express.js** for efficient proxying.  

---

## ⚙️ Tech Stack  

- **Backend:** Node.js, Express.js  
- **Containerization:** Docker, AWS ECS  
- **Storage & Hosting:** AWS S3  
- **Image Registry:** AWS ECR  
- **CI/CD:** Automated build and deployment pipeline  
- **Cloud SDK:** AWS SDK for service interaction  

---

## 📦 Setup & Installation  

### Prerequisites  
- Node.js (>=16)  
- Docker  
- AWS CLI (configured with credentials)  
- Git  

### Steps  

1. **Clone the Repository**  
2. **Install Dependencies**
3. **Setup Environment Variables**

