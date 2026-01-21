# Inventory Management System

A full-stack inventory management application built with React TypeScript frontend and Laravel PHP backend.

## Project Structure

This project consists of two main components:

### 🎨 Frontend - React Application
**Location**: `apps-inventory-management/`
- **Technology Stack**: React + TypeScript + Vite + Material UI
- **Description**: Modern, responsive web interface for inventory management
- **Setup**: Please refer to [apps-inventory-management/README.md](apps-inventory-management/README.md) for detailed installation and setup instructions

### ⚙️ Backend - Laravel API Service
**Location**: `service-inventory-management/`
- **Technology Stack**: Laravel PHP + MySQL/SQLite
- **Description**: RESTful API service handling inventory data and business logic
- **Setup**: Please refer to [service-inventory-management/README.md](service-inventory-management/README.md) for detailed installation and setup instructions

## Quick Start

1. **Setup Backend Service**:
   ```bash
   cd service-inventory-management/
   # Follow the README.md instructions in this folder
   ```

2. **Setup Frontend Application**:
   ```bash
   cd apps-inventory-management/
   # Follow the README.md instructions in this folder
   ```

3. **Start Development**:
   - Backend will typically run on `http://localhost:8000`
   - Frontend will typically run on `http://localhost:5173`

## Getting Help

For specific setup instructions and troubleshooting:
- **Frontend issues**: See [apps-inventory-management/README.md](apps-inventory-management/README.md)
- **Backend issues**: See [service-inventory-management/README.md](service-inventory-management/README.md)

## Architecture Overview

```
┌─────────────────────────────────┐     ┌─────────────────────────────────┐
│        Frontend (React)         │────▶│       Backend (Laravel)         │
│                                 │     │                                 │
│  • React + TypeScript          │     │  • Laravel PHP Framework       │
│  • Vite Build Tool             │     │  • RESTful API Endpoints       │
│  • Material UI Components      │     │  • Database Management         │
│  • Responsive Design           │     │  • Business Logic              │
│                                 │     │                                 │
│  Port: 5173 (dev)              │     │  Port: 8000 (dev)              │
└─────────────────────────────────┘     └─────────────────────────────────┘
```
