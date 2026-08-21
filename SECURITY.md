# Política de Seguridad - MOUL HARCK

## Reporte Responsable de Vulnerabilidades

En MOUL HARCK tomamos la seguridad muy en serio. Si descubres una vulnerabilidad, por favor:

### ⚠️ NO hagas lo siguiente:
- No publiques la vulnerabilidad en GitHub Issues
- No compartas públicamente detalles de la vulnerabilidad
- No realices ataques que causen daño

### ✅ Haz lo siguiente:
1. Envía un email a: **security@moul-harck.local** con:
   - Descripción detallada de la vulnerabilidad
   - Pasos para reproducir
   - Impacto potencial
   - Tu información de contacto

2. Permite 48 horas para confirmación
3. Trabajaremos contigo en una solución
4. Serás reconocido en el SECURITY.md una vez que se haya parcheado

## Estándares de Seguridad

### Encriptación
- ✅ AES-256-GCM para datos en reposo
- ✅ TLS 1.3+ para datos en tránsito
- ✅ HKDF para derivación de claves
- ✅ PBKDF2 para almacenamiento de contraseñas

### Autenticación
- ✅ JWT con HS256
- ✅ MFA TOTP obligatorio para admin
- ✅ API Keys con hash SHA-256
- ✅ Session management seguro

### Autorización
- ✅ RBAC (Role-Based Access Control)
- ✅ ABAC (Attribute-Based Access Control)
- ✅ Principle of Least Privilege

### OWASP Top 10
- ✅ A01: Broken Access Control
- ✅ A02: Cryptographic Failures
- ✅ A03: Injection
- ✅ A04: Insecure Design
- ✅ A05: Security Misconfiguration
- ✅ A06: Vulnerable Components
- ✅ A07: Authentication Failures
- ✅ A08: Data Integrity Failures
- ✅ A09: Logging Failures
- ✅ A10: SSRF

## Compliance
- ✅ GDPR
- ✅ HIPAA
- ✅ ISO 27001
- ✅ SOC 2 Type II

## Auditoría

Todas las operaciones críticas son auditadas:
- Cambios de autenticación
- Acceso a datos sensibles
- Cambios de permisos
- Intentos fallidos de acceso

## Actualizaciones de Seguridad

Nos comprometemos a:
- Parchear vulnerabilidades críticas en 24 horas
- Parchear vulnerabilidades altas en 7 días
- Parchear vulnerabilidades medias en 30 días
- Notificar a usuarios afectados

---

**Gracias por ayudarnos a mantener MOUL HARCK seguro.**
