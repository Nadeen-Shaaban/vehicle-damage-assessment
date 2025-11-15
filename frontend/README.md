# Vehicle Damage Assessment – AI Web App  
A computer-vision web application that detects vehicle damages using an AI model built and deployed with Roboflow. Users can upload car images, visualize detected damages with bounding boxes, and compare “before” vs “after” images.

---

## 🚀 Features
- Upload vehicle images (good car + damaged car)
- Automated damage detection using Roboflow Object Detection
- Bounding-box visualization rendered directly on the frontend
- Fully working end-to-end workflow:
  - React frontend
  - Node.js/Express backend
  - Roboflow Serverless Workflow (Object Detection Model)
- Real-time analysis with smooth UI

---

## 🛠️ Tech Stack

### **Frontend**
- React (Vite)
- JavaScript / JSX
- Tailwind-style inline styling
- Image preview & base64 visualization

### **Backend**
- Node.js
- Express.js
- Multer (memory storage for image upload)
- node-fetch
- Roboflow Serverless API

### **AI / Computer Vision**
- Roboflow Object Detection Model  
- Custom workflow:
  - Inputs → Detection Model → Bounding Box Visualization → Outputs  
- Base64 image rendering with detections

---

## 📦 Installation & Running the Project

### **1️⃣ Clone the repository**
```bash
git clone <your-repo-link>
cd vehicle-damage-assessment

Frontend:
cd frontend
npm install
npm run dev

Backend:
cd backend
npm install
npm run dev

Project Structure:
frontend/
  src/
    App.jsx
backend/
  routes/
    detect-damage.js
  server.js



 Notes & Clarifications:

This project was completed for the assigned challenge.
However, my laptop froze multiple times, which significantly slowed my workflow.
I still delivered the full end-to-end implementation, including:

fully working frontend
backend API
Roboflow workflow creation
detection model integration
bounding-box rendering
UI improvements

I kindly request that this is taken into consideration, as the provided 48 hours were not enough due to the unexpected technical issue.

Despite that, I ensured that the main features are functional and well-structured.
