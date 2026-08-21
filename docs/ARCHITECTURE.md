# Arquitectura - MOUL HARCK

## Visión General

MOUL HARCK está diseñado con una arquitectura modular y escalable basada en microservicios.

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│              - Dashboard                                 │
│              - Real-time Monitoring                      │
│              - Configuration UI                          │
└──────────────────┬──────────────────────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────────────────────┐
│                 API Gateway (FastAPI)                    │
│         - Authentication/Authorization                   │
│         - Rate Limiting                                  │
│         - Request Validation                             │
└──────┬──────────────────────┬──────────────────┬────────┘
       │                      │                  │
   ┌───▼───┐          ┌──────▼──────┐    ┌─────▼────┐
   │Scanning│          │ Monitoring  │    │Encryption│
   │Service │          │   Service   │    │ Service  │
   └───┬───┘          └──────┬──────┘    └─────┬────┘
       │                      │                  │
   ┌───▼──────────────────────▼──────────────────▼────┐
   │          PostgreSQL (Primary Store)              │
   └────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│             Redis (Cache & Sessions)                    │
│             Elasticsearch (Logs)                        │
│             Prometheus (Metrics)                        │
└─────────────────────────────────────────────────────────┘
```

## Componentes Principales

### 1. API Gateway
- Enrutamiento de requests
- Autenticación JWT
- Rate limiting
- CORS handling
- Logging centralizado

### 2. Scanning Service
- Análisis de vulnerabilidades
- Port scanning
- SSL/TLS analysis
- Dependency checking

### 3. Monitoring Service
- Detección de anomalías
- Alertas en tiempo real
- Métricas de salud
- Threat intelligence

### 4. Encryption Service
- Encriptación de datos
- Gestión de claves
- Cifrado en tránsito
- Backup seguro

## Stack Tecnológico

### Backend
```
FastAPI (Framework Web)
  ├─ Pydantic (Validación)
  ├─ SQLAlchemy (ORM)
  ├─ Celery (Tareas asincrónicas)
  └─ Cryptography (Seguridad)
```

### Base de Datos
```
PostgreSQL
  ├─ pgcrypto (Encriptación)
  ├─ uuid-ossp (UUIDs)
  └─ pg_stat_statements (Monitoreo)
```

### Frontend
```
React 18
  ├─ TypeScript (Type Safety)
  ├─ Zustand (State)
  ├─ React Router (Navigation)
  ├─ TailwindCSS (Styling)
  └─ Axios (HTTP Client)
```

### Infrastructure
```
Docker
  ├─ PostgreSQL
  ├─ Redis
  ├─ Elasticsearch
  ├─ Prometheus
  └─ Grafana
```

## Flujo de Datos

### Autenticación
1. Usuario envía credenciales
2. API valida y genera JWT
3. JWT se almacena en cliente
4. Cada request incluye JWT en header
5. API valida JWT antes de procesar

### Scanning
1. Usuario inicia escaneo
2. API enqeua tarea en Celery
3. Worker procesa escaneo
4. Resultados se almacenan en DB
5. Frontend obtiene resultados vía polling/WebSocket

### Monitoring
1. Prometheus scrape métricas
2. Alertas se envían a servicios
3. Grafana visualiza datos
4. Elasticsearch almacena logs

## Seguridad

### En Tránsito
- TLS 1.3+
- HSTS headers
- Certificate pinning

### En Reposo
- AES-256-GCM
- Key derivation con HKDF
- Encrypted database columns

### Autenticación
- MFA TOTP
- API Keys con hash
- Session management

### Autorización
- RBAC
- ABAC
- Principle of Least Privilege

## Escalabilidad

- Stateless backend
- Redis para caching
- Database connection pooling
- Horizontal scaling ready
- Load balancing ready

## Monitoreo

- Prometheus para métricas
- Grafana para dashboards
- Elasticsearch para logs
- Alertas automáticas
- SLA monitoring
