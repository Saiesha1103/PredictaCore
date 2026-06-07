# PredictaCore – AI-Powered Predictive Maintenance Platform

## Overview

PredictaCore is a full-stack predictive maintenance platform designed to help industrial facilities monitor machine health, predict failures before they occur, and optimize maintenance planning using machine learning.

The platform analyzes sensor data such as temperature, torque, rotational speed, and tool wear to generate health scores, risk levels, failure probabilities, and maintenance recommendations.

---

## Features

### Machine Health Monitoring

* Real-time monitoring of industrial machines
* Health score calculation and visualization
* Risk categorization (Healthy, Warning, Critical)
* Machine search and filtering

### AI Failure Prediction

* Machine learning–based failure prediction
* Failure probability scoring
* Risk-tier classification
* Predictive maintenance insights

### Alert Management

* Critical and warning alerts
* Alert acknowledgment workflow
* Machine-specific notifications

### Analytics Dashboard

* Health score distribution analysis
* Failure prediction trend visualization
* Temperature distribution analytics
* Torque distribution analytics

### Reports

* Downloadable CSV reports
* Custom report generation
* Maintenance and fleet summaries

### Settings & Preferences

* User profile management
* Notification preferences
* Prediction threshold configuration

---

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Recharts

### Backend

* REST API
* Python

### Machine Learning

* Random Forest Classifier
* Predictive Maintenance Dataset

---

## Screenshots

### Landing Page

![Landing](screenshots/landing.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Machine Health

![Machine Health](screenshots/machine-health.png)

### Analytics

![Analytics](screenshots/analytics.png)

### Reports

![Reports](screenshots/reports.png)

---

## Key Outcomes

* Monitors 10,000+ machine records
* Predicts equipment failures before breakdown
* Enables proactive maintenance planning
* Reduces dependency on reactive maintenance strategies

---

## Installation

```bash
npm install
npm run dev
```

---

## Future Enhancements

* User authentication
* Role-based access control
* Real-time WebSocket updates
* Cloud deployment
* Advanced maintenance scheduling
