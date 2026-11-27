// Colores disponibles (corresponden a variables de global.css)
export type Color = 'accent' | 'blue' | 'purple';

export interface Nodo {
  icono: string;
  lineas: string[]; // texto debajo del ícono, una línea por elemento
  color: Color;
}

export interface Diagrama {
  titulo: string;
  nodos: Nodo[];
  nota: string;
}

// Un tramo (span) de la traza, como en la vista de cascada de Dynatrace.
// nivel:  cuánto se mete el texto (0 = raíz, 1 = hijo, 2 = nieto…)
// inicio: dónde empieza la barra, en % del ancho total
// ancho:  largo de la barra, en % del ancho total
export interface Span {
  etiqueta: string;
  nivel: number;
  inicio: number;
  ancho: number;
  color: Color;
}

export interface Traza {
  titulo: string;
  spans: Span[];
  nota: string;
}

export interface ProyectoDestacado {
  estado: string;
  titulo: string;
  descripcion: string;
  etiquetas: string[];
  tecnologias: string;
  traza: Traza;
  diagrama: Diagrama;
}

export const destacados: ProyectoDestacado[] = [
  {
    estado: 'en producción',
    titulo: 'Workshop OS',
    descripcion:
      'Sistema de gestión para un taller mecánico: órdenes de trabajo, inventario, compras, facturación, roles y bitácoras. Desplegado en AWS con integración y entrega continuas, e instrumentado con Dynatrace de punta a punta. Proyecto de graduación universitaria.',
    etiquetas: ['RUM', 'trazas distribuidas', 'logs', 'business events', 'release monitoring', 'SRG'],
    tecnologias: 'Angular · .NET / C# · SQL Server · AWS · Dynatrace',
    traza: {
      titulo: 'traza de una petición',
      spans: [
        { etiqueta: 'Navegador · RUM', nivel: 0, inicio: 0, ancho: 100, color: 'accent' },
        { etiqueta: 'CloudFront → API Gateway', nivel: 1, inicio: 8, ancho: 81, color: 'blue' },
        { etiqueta: 'Lambda-Gateway · Node.js', nivel: 2, inicio: 16, ancho: 60, color: 'blue' },
        { etiqueta: 'Backend .NET · EC2', nivel: 3, inicio: 24, ancho: 44, color: 'purple' },
        { etiqueta: 'SQL Server · RDS', nivel: 4, inicio: 36, ancho: 19, color: 'purple' },
      ],
      nota: 'ilustrativo · flujo real del sistema',
    },
    diagrama: {
      titulo: 'arquitectura · AWS',
      nodos: [
        { icono: 'browser', lineas: ['Angular', 'S3 + CloudFront'], color: 'accent' },
        { icono: 'cloud', lineas: ['API Gateway'], color: 'blue' },
        { icono: 'lambda', lineas: ['Lambda', 'Node.js'], color: 'blue' },
        { icono: 'server', lineas: ['API .NET', 'EC2'], color: 'purple' },
        { icono: 'db', lineas: ['SQL Server', 'RDS'], color: 'purple' },
        { icono: 'eye', lineas: ['Dynatrace', 'observa todo'], color: 'accent' },
      ],
      nota: 'CI/CD con GitHub Actions en cada push',
    },
  },
  {
    estado: 'sector público',
    titulo: 'Sistema de registro institucional',
    descripcion:
      'Sistema web para una institución pública que gestiona información sensible. Diseñado con la seguridad y la trazabilidad como base: cada acceso y cada modificación quedan auditados, y cada usuario opera únicamente dentro de los permisos de su rol.',
    etiquetas: ['gestión de expedientes', 'roles y permisos', 'bitácoras de auditoría', 'JWT + refresh token', 'cookies HttpOnly'],
    tecnologias: 'Angular · .NET / C# · SQL Server · IIS',
    traza: {
      titulo: 'traza de una consulta protegida',
      spans: [
        { etiqueta: 'Navegador · Angular', nivel: 0, inicio: 0, ancho: 100, color: 'accent' },
        { etiqueta: 'IIS · API .NET', nivel: 1, inicio: 6, ancho: 90, color: 'blue' },
        { etiqueta: 'Validación de token JWT', nivel: 2, inicio: 10, ancho: 14, color: 'purple' },
        { etiqueta: 'Autorización por rol', nivel: 2, inicio: 26, ancho: 12, color: 'purple' },
        { etiqueta: 'SQL Server · consulta', nivel: 2, inicio: 40, ancho: 36, color: 'purple' },
        { etiqueta: 'Bitácora · registro de auditoría', nivel: 2, inicio: 78, ancho: 14, color: 'accent' },
      ],
      nota: 'ilustrativo · sin datos reales',
    },
    diagrama: {
      titulo: 'arquitectura · instalación on-premise',
      nodos: [
        { icono: 'user', lineas: ['Usuarios', 'por rol'], color: 'accent' },
        { icono: 'lock', lineas: ['JWT + cookie', 'HttpOnly'], color: 'blue' },
        { icono: 'server', lineas: ['IIS', 'API .NET'], color: 'purple' },
        { icono: 'db', lineas: ['SQL Server'], color: 'purple' },
        { icono: 'list', lineas: ['Bitácora', 'de auditoría'], color: 'accent' },
      ],
      nota: 'corre en la infraestructura de la institución',
    },
  },
  {
    estado: 'instalación local',
    titulo: 'SmartLab OS',
    descripcion:
      'Sistema de órdenes de trabajo para un centro de servicio técnico: recepción, seguimiento y entrega de equipos, con impresión de comprobantes en impresora térmica. Instalado localmente en la tienda como aplicación web progresiva.',
    etiquetas: ['órdenes de trabajo', 'PWA', 'impresión térmica', 'instalación local'],
    tecnologias: 'Angular · .NET / C# · SQL Server',
    traza: {
      titulo: 'traza de la creación de una orden',
      spans: [
        { etiqueta: 'Navegador · PWA', nivel: 0, inicio: 0, ancho: 100, color: 'accent' },
        { etiqueta: 'API .NET · crear orden', nivel: 1, inicio: 6, ancho: 90, color: 'blue' },
        { etiqueta: 'SQL Server · guardar orden', nivel: 2, inicio: 12, ancho: 34, color: 'purple' },
        { etiqueta: 'Impresora térmica · comprobante', nivel: 2, inicio: 50, ancho: 40, color: 'accent' },
      ],
      nota: 'ilustrativo · sin datos reales',
    },
    diagrama: {
      titulo: 'arquitectura · instalación local',
      nodos: [
        { icono: 'browser', lineas: ['Navegador', 'PWA'], color: 'accent' },
        { icono: 'code', lineas: ['Angular'], color: 'blue' },
        { icono: 'server', lineas: ['API .NET'], color: 'purple' },
        { icono: 'db', lineas: ['SQL Server'], color: 'purple' },
        { icono: 'printer', lineas: ['Impresora', 'térmica'], color: 'accent' },
      ],
      nota: 'instalación local en la tienda',
    },
  },
];

// Proyectos en formato de tarjeta sencilla (vacío por ahora)
export const secundarios: { estado: string; titulo: string; descripcion: string; tecnologias: string }[] = [];
