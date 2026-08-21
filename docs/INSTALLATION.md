# Guía de Instalación - MOUL HARCK

## Requisitos Previos

### Necesarios
- Docker 24.0+
- Docker Compose 2.20+
- Git 2.40+

### Opcionales (para desarrollo local)
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Redis 7+

## Instalación con Docker (Recomendado)

### 1. Clonar el repositorio
```bash
git clone https://github.com/elmesiassalvador302-netizen/moul-harck.git
cd moul-harck
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
# Editar .env con valores reales
```

### 3. Levantar los servicios
```bash
# Crear volúmenes y redes
docker-compose up -d

# Esperar a que todos los servicios estén listos (~30 segundos)
```

### 4. Ejecutar migraciones
```bash
docker-compose exec backend alembic upgrade head
```

### 5. Crear usuario admin
```bash
docker-compose exec backend python -m scripts.create_admin
```

### 6. Acceder a la aplicación
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/api/docs
- **Grafana**: http://localhost:5000 (admin/grafana_admin_pass)

## Instalación en Desarrollo Local

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt

# Base de datos
createdb moul_harck
alembic upgrade head

# Ejecutar servidor
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Comandos Útiles

```bash
# Ver logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Ejecutar tests
docker-compose exec backend pytest tests/

# Acceder a PostgreSQL
docker-compose exec postgres psql -U moul -d moul_harck

# Redis CLI
docker-compose exec redis redis-cli

# Parar servicios
docker-compose down

# Eliminar volúmenes (¡cuidado!)
docker-compose down -v
```

## Troubleshooting

### Puerto ya en uso
```bash
# Cambiar puertos en docker-compose.yml
# O matar el proceso que usa el puerto
lsof -i :3000  # Encontrar proceso
kill -9 <PID>  # Matar proceso
```

### Permisos en MacOS/Linux
```bash
chmod +x backend/scripts/*.py
chmod +x scripts/*.sh
```

### Base de datos no inicia
```bash
docker-compose down -v
docker-compose up -d postgres
docker-compose exec postgres psql -U moul -d postgres -c "CREATE DATABASE moul_harck;"
```

## Siguientes Pasos

1. Leer [ARCHITECTURE.md](ARCHITECTURE.md)
2. Revisar [API.md](API.md)
3. Explorar [examples/](../examples/)
4. Ver [CONTRIBUTING.md](../CONTRIBUTING.md)
