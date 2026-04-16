# Appbot - Sistema de Gestión de Complejo Gastronómico

Una aplicación completa para administrar un centro gastronómico que incluye cafetería y restaurante, con características avanzadas de seguridad y gestión.

## Características

- **Autenticación y Autorización**: Sistema JWT con roles (Admin, Manager, Staff, Customer)
- **Gestión de Menús**: Menús separados para cafetería y restaurante
- **Procesamiento de Pedidos**: Sistema completo de pedidos con seguimiento
- **Gestión de Inventario**: Control de stock con alertas de stock bajo
- **Reservas**: Sistema de reservas para mesas de restaurante
- **Empleados**: Gestión de personal y horarios
- **Pagos**: Integración con Stripe para pagos seguros
- **Programa de Lealtad**: Sistema de puntos para clientes frecuentes
- **Dashboard**: Panel de control con métricas en tiempo real
- **Seguridad Máxima**: SSL/TLS, encriptación de datos, validación de entrada

## Tecnologías

- **Frontend**: Next.js 14 con App Router, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Base de Datos**: PostgreSQL
- **Autenticación**: JWT con bcrypt para hashing de contraseñas
- **Pagos**: Stripe
- **Seguridad**: HTTPS, CSRF protection, input validation con Zod

## Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/charlysdark22/Appbot.git
   cd Appbot
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura la base de datos**
   - Instala PostgreSQL localmente o usa un servicio en la nube
   - Crea una base de datos llamada `appbot_db`

4. **Configura las variables de entorno**
   - Copia `.env.example` a `.env.local`
   - Completa las variables requeridas:
     ```env
     DATABASE_URL="postgresql://username:password@localhost:5432/appbot_db?schema=public"
     JWT_SECRET="tu-clave-jwt-super-secreta-aqui"
     STRIPE_SECRET_KEY="sk_test_..."
     STRIPE_PUBLISHABLE_KEY="pk_test_..."
     ```

5. **Inicializa la base de datos**
   ```bash
   npm run db:push
   npm run db:seed
   ```

6. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

7. **Accede a la aplicación**
   - Abre [http://localhost:3000](http://localhost:3000)
   - Usuario admin: `admin@appbot.com` / `admin123`

## Configuración SSL

Para producción, configura SSL/TLS:

1. Obtén un certificado SSL (Let's Encrypt recomendado)
2. Configura las variables de entorno:
   ```env
   SSL_CERT_PATH="/ruta/a/cert.pem"
   SSL_KEY_PATH="/ruta/a/key.pem"
   ```

3. Next.js automáticamente servirá HTTPS en producción

## Estructura del Proyecto

```
appbot/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── dashboard/         # Dashboard pages
│   └── login/            # Authentication pages
├── components/            # React components
├── lib/                  # Utility functions
├── prisma/               # Database schema and seed
├── public/               # Static assets
└── types/                # TypeScript types
```

## API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

### Menús
- `GET /api/menu` - Obtener items del menú
- `POST /api/menu` - Crear item del menú (Admin/Manager)

### Pedidos
- `GET /api/orders` - Obtener pedidos
- `POST /api/orders` - Crear pedido

### Reservas
- `GET /api/reservations` - Obtener reservas
- `POST /api/reservations` - Crear reserva

## Seguridad

- **Autenticación JWT**: Tokens con expiración de 24 horas
- **Hashing de contraseñas**: bcrypt con salt rounds de 12
- **Validación de entrada**: Zod schemas para todas las APIs
- **Protección CSRF**: Headers de seguridad en Next.js
- **HTTPS obligatorio**: Configurado para producción
- **Auditoría**: Logging de todas las operaciones sensibles

## Desarrollo

### Comandos disponibles
```bash
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Build para producción
npm run start        # Iniciar servidor de producción
npm run lint         # Ejecutar ESLint
npm run db:generate  # Generar cliente Prisma
npm run db:push      # Push schema a base de datos
npm run db:migrate   # Crear migración
npm run db:seed      # Poblar datos iniciales
npm run test         # Ejecutar tests
```

### Testing
```bash
npm run test
```

## Despliegue

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Configura variables de entorno en producción**

3. **Despliega en Vercel, Netlify, o servidor propio**

4. **Configura dominio con SSL**

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## Soporte

Para soporte, abre un issue en GitHub o contacta al equipo de desarrollo.