# Guía de Contribución - MOUL HARCK

## Antes de Empezar

1. Asegúrate de haber leído [SECURITY.md](SECURITY.md)
2. Revisa las [Issues abiertas](https://github.com/elmesiassalvador302-netizen/moul-harck/issues)
3. Verifica el [Roadmap](README.md#-roadmap)

## Workflow de Contribución

### 1. Fork y Clone
```bash
git clone https://github.com/tu-usuario/moul-harck.git
cd moul-harck
git remote add upstream https://github.com/elmesiassalvador302-netizen/moul-harck.git
```

### 2. Crea una rama
```bash
git checkout develop
git pull upstream develop
git checkout -b feature/tu-feature
```

Formato de rama:
- `feature/descripcion` - Nueva funcionalidad
- `bugfix/descripcion` - Corrección de bugs
- `security/descripcion` - Parches de seguridad
- `docs/descripcion` - Documentación

### 3. Haz cambios
```bash
# Realiza tus cambios...
# Asegúrate de que los tests pasen
pytest tests/ -v

# Formatea el código
black backend/ frontend/
isort backend/

# Verifica calidad de código
flake8 backend/
mypy backend/
bandit -r backend/
```

### 4. Commit
```bash
git add .
git commit -m "type: descripción

Descripción detallada del cambio.

Fixes #123
"
```

Formatos de commit:
- `feat:` - Nueva funcionalidad
- `fix:` - Corrección de bug
- `security:` - Parche de seguridad
- `docs:` - Documentación
- `test:` - Tests
- `refactor:` - Refactorización
- `chore:` - Cambios de configuración

### 5. Push y Pull Request
```bash
git push origin feature/tu-feature
```

En GitHub, abre un Pull Request a la rama `develop`.

## Estándares de Código

### Python (Backend)
- PEP 8
- Type hints obligatorios
- Docstrings en formato Google
- Cobertura mínima: 80%

### JavaScript/TypeScript (Frontend)
- ESLint config
- Prettier for formatting
- TypeScript strict mode
- Cobertura mínima: 80%

## Testing

```bash
# Unitarios
pytest tests/unit/ -v

# Integración
pytest tests/integration/ -v

# Con cobertura
pytest --cov=backend --cov-report=html

# Seguridad
bandit -r backend/
safety check
```

## Documentación

- Documenta cambios en API con docstrings
- Actualiza README.md si es necesario
- Crea/actualiza docs en `/docs` para cambios mayores

## Proceso de Review

1. ✅ Tests pasan
2. ✅ Cobertura ≥ 80%
3. ✅ Código formateado
4. ✅ Documentación actualizada
5. ✅ 2 approvals mínimo

## Código de Conducta

- Sé respetuoso
- Acepta crítica constructiva
- Enfócate en problemas, no en personas
- Reporta comportamiento inapropiado a maintainers

## Licencia

Al contribuir, aceptas que tus contribuciones se licencien bajo MIT.

---

**¡Gracias por contribuir a MOUL HARCK!**
