# CICCE - Centro de Capacitación en Ciencias de la Salud

Landing page oficial de CICCE, centro de referencia para la capacitación continua en ciencias de la salud vinculadas al cuidado de las personas.

## 🎓 Sobre CICCE

CICCE ofrece programas de educación continua especializados para profesionales de la salud, incluyendo:

- Enfermería Laboral
- Capacitación en Diagnósticos
- Investigación Clínica

## 🧱 Tecnologías

- **Next.js 16** - Framework React para producción
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework de estilos utility-first
- **Vitest** - Framework de testing
- **ESLint & Prettier** - Linting y formateo de código
- **Husky** - Git hooks para pre-commit

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ (recomendado usar nvm)
- pnpm

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/matiasz8/cicce-landing.git
cd cicce-landing
```

2. Instala nvm (si no lo tienes):
Sigue las instrucciones en [nvm repo](https://github.com/nvm-sh/nvm)

3. Instala y usa la versión correcta de Node:
```bash
nvm install
nvm use
```

4. Instala las dependencias:
```bash
pnpm install
```

### Desarrollo

Inicia el servidor de desarrollo:
```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo
- `pnpm build` - Genera el build de producción
- `pnpm start` - Inicia el servidor de producción
- `pnpm lint` - Ejecuta el linter
- `pnpm format` - Formatea el código con Prettier
- `pnpm test` - Ejecuta los tests en modo watch
- `pnpm test:ui` - Abre la interfaz visual de Vitest
- `pnpm test:coverage` - Genera reporte de cobertura

## 📁 Estructura del Proyecto

```
cicce-landing/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables
│   │   └── ui/         # Componentes de UI (Button, Card, Badge)
│   ├── lib/            # Utilidades
│   ├── pages/          # Páginas de Next.js (Pages Router)
│   └── styles/         # Estilos globales
├── eslint.config.js    # Configuración de ESLint
├── tailwind.config.ts  # Configuración de Tailwind
├── vitest.config.ts    # Configuración de Vitest
└── next.config.mjs     # Configuración de Next.js
```

## 🧪 Testing

El proyecto utiliza Vitest con React Testing Library:

```bash
# Ejecutar tests
pnpm test

# Tests con interfaz visual
pnpm test:ui

# Cobertura de código
pnpm test:coverage
```

## 📝 Linting y Formateo

Pre-commit hooks automáticos configurados con Husky:

- Ejecuta build antes de cada commit
- Formatea automáticamente el código
- Ejecuta linter en archivos staged

## 🚢 Despliegue

El proyecto está optimizado para despliegue en Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/matiasz8/cicce-landing)

## 📄 Licencia

Todos los derechos reservados © 2025 CICCE

## 👥 Contacto

- Email: info@cicce.edu
- Teléfono: +1 (555) 123-4567

---

Desarrollado con ❤️ para profesionales de la salud
