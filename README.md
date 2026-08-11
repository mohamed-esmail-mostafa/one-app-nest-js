# 🚀 One App - NestJS Backend

![NestJS Version](https://img.shields.io/badge/NestJS-v11.0-e31b23?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-v5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-v7.7-2d3748?style=for-the-badge&logo=prisma&logoColor=white)
![MariaDB / MySQL](https://img.shields.io/badge/Database-MariaDB%2FMySQL-003545?style=for-the-badge&logo=mariadb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/WebSockets-Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![License](https://img.shields.io/badge/License-UNLICENSED-yellow?style=for-the-badge)

A powerful, scalable, multi-tenant eCommerce & Delivery Platform API built with **NestJS**, **TypeScript**, **Prisma ORM**, **MariaDB/MySQL**, and **Socket.IO**. 

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Database Models](#-database-models)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Setup](#database-setup)
- [Running the Application](#-running-the-application)
- [Testing](#-testing)
- [Project Structure](#-project-structure)
- [License](#-license)

---

## 🌟 Overview

**One App Backend** provides a complete backend infrastructure for multi-vendor marketplaces, food/grocery delivery applications, and service management systems. It supports multi-role users (Customers, Vendors, Delivery Drivers, Admins), real-time order tracking via WebSockets, media asset management with Cloudinary, push notifications, and customizable app settings.

---

## ⚡ Key Features

- 🔐 **Authentication & Authorization**:
  - Multi-provider authentication (Email/Password, Phone, Google, Apple, Facebook).
  - Fine-grained Role-Based Access Control (RBAC) with dynamic `Role` & `Permission` mappings.
  - JWT token-based authentication (`passport-jwt`).

- 🏪 **Multi-Vendor Marketplace**:
  - Store management (Store Types, Categories, Stores, Operating Hours, Delivery Times, Ratings).
  - Product management with simple & dynamic variant product attributes (`ProductAttribute`, `AttributeValue`).
  - Store verification, active status toggling, and featured store promotions.

- 🛒 **Order Management & Group Orders**:
  - Single store orders & multi-store aggregated **Order Groups** (`OrderGroup`).
  - Real-time status tracking: `pending` ➔ `accepted` ➔ `preparing` ➔ `on_the_way` ➔ `delivered` | `cancelled`.
  - Multiple payment methods (`cash`, `credit_card`, `vodafone_cash`, `instapay`).

- 🚚 **Delivery & Fleet Management**:
  - Driver & Vehicle registration (license verification, capacity, insurance, availability).
  - Geographical service coverage broken down by **Places** and **Areas** with customizable delivery fees.
  - Real-time delivery location tracking via WebSockets.

- 🔔 **Notifications & Real-time Communication**:
  - **Socket.IO Gateway** for live order updates and notifications.
  - Targeted push notifications segmented by audience (`all`, `user`, `store`, `role`, `delivery_man`, `admin`).
  - Device registration and token management (`UserDevice`).

- ☁️ **Media & Communications**:
  - Cloudinary integration for secure image uploads (avatars, product images, store banners, licenses).
  - Transactional Email Notifications powered by Nodemailer & EJS template rendering.

- ⚙️ **System Control & Dynamic Configuration**:
  - Mobile App version control (force update triggers, min versions, update messages for iOS & Android).
  - Maintenance mode control and dynamic platform settings.

---

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) (v11)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (v5.7)
- **ORM**: [Prisma](https://www.prisma.io/) (v7.7)
- **Database**: MariaDB / MySQL
- **Real-Time Engine**: [Socket.IO](https://socket.io/)
- **Media Storage**: Cloudinary API
- **Mail Engine**: Nodemailer with EJS templates
- **Logging**: Pino & `nestjs-pino`
- **Validation**: `class-validator` & `class-transformer`

---

## 🏗️ Project Architecture

```mermaid
graph TD
    Client[Client Apps - iOS / Android / Web]
    API[NestJS API Gateway]
    Auth[Auth & RBAC Guards]
    PrismaDB[(MariaDB / MySQL via Prisma)]
    Cloudinary[(Cloudinary Storage)]
    Socket[Socket.IO Gateway]
    Mail[Nodemailer Mailer]

    Client -->|HTTP / REST| API
    Client <-->|WebSockets| Socket
    API --> Auth
    API --> PrismaDB
    API --> Cloudinary
    API --> Mail
    API <--> Socket
```

---

## 🗄️ Database Models

The database schema manages a rich set of relational entities:

| Category | Entities |
| :--- | :--- |
| **User & Auth** | `User`, `UserDevice`, `Role`, `Permission`, `RolePermission` |
| **Geography** | `Place`, `Area`, `PlaceStoreType`, `Address`, `DeliveryLocation` |
| **Marketplace** | `StoreType`, `Category`, `Store`, `StoreCategory` |
| **Catalog** | `Product`, `Attribute`, `AttributeValue`, `ProductAttribute` |
| **Orders** | `Order`, `OrderGroup`, `OrderItem`, `Review`, `Coupon` |
| **Fleet** | `Vehicle` |
| **Engagement** | `Notification`, `NotificationAudience`, `NotificationRead`, `banner`, `Page` |
| **System** | `Setting` |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** `>= 18.x`
- **npm** `>= 9.x`
- **MariaDB** or **MySQL** server running locally or remotely

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mohamed-esmail-mostafa/one-app-nest-js.git
   cd "One App Nest Backend"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Environment Variables

Create environment configuration files based on your deployment stage (e.g., `.env.development`, `.env.production`, `.env.testing`, or `.env`):

```env
# Application Environment
NODE_ENV=development
PORT=3000

# Database Configuration
DATABASE_URL="mysql://root:password@localhost:3306/one_app_db"
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=one_app_db
DATABASE_USER=root
DATABASE_PASSWORD=password

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key

# Cloudinary Storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Mail Service (SMTP / Gmail)
GMAIL_USER=your_email@gmail.com
GMAIL_PASSWORD=your_app_password
```

### Database Setup

1. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

2. **Run Database Migrations / Sync**:
   ```bash
   npx prisma db push
   ```

---

## 🏃 Running the Application

```bash
# Development mode (with auto-reload)
npm run start:dev

# Debug mode
npm run start:debug

# Production build
npm run build

# Start production server
npm run start:prod
```

> **Note**: The build script automatically copies EJS email templates (`src/views`) to the `dist` folder via `npm run copy-views`.

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Generate test coverage report
npm run test:cov
```

---

## 📁 Project Structure

```text
src/
├── address/             # Address management endpoints & logic
├── areas/               # Geographical area coverage
├── auth/                # Authentication strategies, JWT guards, social login
├── banners/             # Promotional banners management
├── categories/          # Product categories
├── cloudinary/          # Cloudinary upload service integration
├── delivery-location/   # Real-time delivery driver locations
├── notifications/       # Push & in-app notifications
├── orders/              # Order placement, status workflow, order groups
├── permission/          # Permission management
├── places/              # Main locations/cities
├── product-attributes/  # Dynamic product variations & specs
├── products/            # Product catalog management
├── reviews/             # Store reviews and ratings
├── role/                # Role management & RBAC setup
├── send-mail/           # Nodemailer integration & EJS email templates
├── settings/            # App-wide dynamic configurations & force update flags
├── socket/              # WebSockets gateway for real-time events
├── store-types/         # Marketplace store categorizations
├── stores/              # Vendor store management
├── user-devices/        # User push notification tokens & devices
├── users/               # User profiles, wallets, reward points
├── vehicles/            # Delivery drivers vehicle registration & specs
├── views/               # EJS template files for emails & web views
├── app.module.ts        # Root NestJS application module
└── main.ts              # Entry point bootstrap file
```

---

## 📄 License

This project is private software. All rights reserved.
