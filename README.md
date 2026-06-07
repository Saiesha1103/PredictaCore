# PredictaCore – AI-Powered Predictive Maintenance Platform

## Overview

PredictaCore is a full-stack predictive maintenance platform designed to help industrial facilities monitor machine health, predict equipment failures, and optimize maintenance planning using machine learning and sensor analytics.

The system analyzes industrial machine telemetry including temperature, torque, rotational speed, and tool wear to generate health scores, failure probabilities, alerts, and maintenance insights.

---

## Features

### Machine Health Monitoring

* Real-time machine health dashboard
* Health score and risk classification
* Machine search and filtering
* Detailed machine-level analytics

### AI Failure Prediction

* Failure probability estimation
* Predictive maintenance insights
* Risk-tier categorization
* Early warning alerts

### Alert Center

* Critical, warning, and info alerts
* Alert acknowledgment workflow
* Machine-specific alert tracking

### Analytics Dashboard

* Health score distribution
* Failure prediction trends
* Temperature analytics
* Torque analytics

### Reports

* CSV report generation
* Maintenance reporting
* Fleet performance summaries
* Custom report builder

### Settings & Preferences

* User profile management
* Notification preferences
* Threshold configuration

---

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Recharts

### Backend

* Node.js
* Express.js
* REST APIs

### Data Processing

* Industrial sensor analytics
* Predictive maintenance dataset
* Failure risk modeling

---

## Project Structure

```text
PredictaCore/
├── predictacore-frontend/
├── predictacore-backend/
├── screenshots/
└── README.md
```

---

## Installation

### Frontend

```bash
cd predictacore-frontend
npm install
npm run dev
```

### Backend

```bash
cd predictacore-backend
npm install
npm start
```

---

## Future Improvements

* User authentication
* Role-based access control
* Real-time WebSocket updates
* Cloud deployment
* Advanced maintenance scheduling
