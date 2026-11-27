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

// Visual "traza": barras tipo cascada de Dynatrace
export interface VisualTraza {
  tipo: 'traza';
  titulo: string;
  spans: { etiqueta: string; sangria: number; ancho: number; color: Color }[];
  nota: string;
}

// Visual "sesión": pasos de seguridad + ejemplo de bitácora
export interface VisualSesion {
  tipo: 'sesion';
  titulo: string;
  pasos: { etiqueta: string; color: Color }[];
  consulta: string;
  logs: { nivel: string; texto: string; color: Color }[];
  nota: string;
}

// Visual "orden": pasos del flujo + comprobante térmico de ejemplo
export interface VisualOrden {
  tipo: 'orden';
  titulo: string;
  pasos: { etiqueta: string; color: Color }[];
  comprobante: { k: string; v: string }[];
  nota: string;
}

export interface ProyectoDestacado {
  estado: string;
  titulo: string;
  descripcion: string;
  etiquetas: string[];
  tecnologias: string;
  visual: VisualTraza | VisualSesion | VisualOrden;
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
    visual: {
      tipo: 'traza',
      titulo: 'traza de una petición',
      spans: [
        { etiqueta: 'Navegador · RUM', sangria: 0, ancho: 100, color: 'accent' },
        { etiqueta: 'CloudFront → API Gateway', sangria: 8, ancho: 88, color: 'blue' },
        { etiqueta: 'Lambda-Gateway · Node.js', sangria: 16, ancho: 72, color: 'blue' },
        { etiqueta: 'Backend .NET · EC2', sangria: 24, ancho: 58, color: 'purple' },
        { etiqueta: 'SQL Server · RDS', sangria: 36, ancho: 30, color: 'purple' },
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
    visual: {
      tipo: 'sesion',
      titulo: 'flujo de sesión segura',
      pasos: [
        { etiqueta: 'Login → token de acceso (15 min)', color: 'accent' },
        { etiqueta: 'Token de renovación · cookie HttpOnly', color: 'blue' },
        { etiqueta: 'Autorización por rol y permiso', color: 'blue' },
        { etiqueta: 'Cada cambio queda en bitácora', color: 'purple' },
      ],
      consulta: 'fetch bitacora | sort timestamp desc',
      logs: [
        { nivel: 'AUDIT', texto: 'usuario=agente.01 acción=expediente.actualizar', color: 'purple' },
        { nivel: 'AUDIT', texto: 'usuario=admin acción=rol.permisos.editar', color: 'purple' },
        { nivel: 'AUTH', texto: 'usuario=agente.02 evento=token.renovado', color: 'blue' },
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
    visual: {
      tipo: 'orden',
      titulo: 'flujo de una orden de trabajo',
      pasos: [
        { etiqueta: 'Recepción del equipo → orden nueva', color: 'accent' },
        { etiqueta: 'Diagnóstico y reparación', color: 'blue' },
        { etiqueta: 'Seguimiento del estado', color: 'blue' },
        { etiqueta: 'Entrega → comprobante impreso', color: 'purple' },
      ],
      comprobante: [
        { k: 'ORDEN', v: '#0001' },
        { k: 'EQUIPO', v: 'Laptop' },
        { k: 'ESTADO', v: 'En reparación' },
        { k: 'INGRESO', v: '27/11/2026' },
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
