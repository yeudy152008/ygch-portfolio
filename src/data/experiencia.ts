// Cada entrada se muestra como una "línea de log" en la sección Experiencia.
// color: 'accent' (verde) para trabajos actuales, 'blue' para anteriores.
export interface Experiencia {
  periodo: string;
  puesto: string;
  empresa: string;
  resumen: string;        // una línea que describe el trabajo
  logros: string[];       // puntos concretos, uno por línea
  tecnologias?: string;
  color: 'accent' | 'blue';
}

export const experiencia: Experiencia[] = [
  {
    periodo: 'dic 2022 → hoy',
    puesto: 'Ingeniero en Rendimiento de Aplicaciones',
    empresa: 'Prodeo Innovation',
    resumen: 'Observabilidad con Dynatrace para entidades financieras de Centroamérica.',
    logros: [
      'Implementación, configuración y administración de la plataforma Dynatrace para aplicaciones e infraestructura.',
      'Supervisión del rendimiento mediante métricas, trazas distribuidas y monitoreo de experiencia de usuario (RUM).',
      'Diseño de dashboards, KPIs y alertas para la detección temprana de incidentes.',
      'Diagnóstico y resolución de problemas de rendimiento con análisis de causa raíz (RCA).',
      'Recomendaciones técnicas para optimizar el rendimiento, la disponibilidad y la estabilidad de los sistemas.',
    ],
    color: 'accent',
  },
  {
    periodo: 'ago 2022 – ago 2023',
    puesto: 'Desarrollador de software (medio tiempo)',
    empresa: 'Factor-K',
    resumen: 'Desarrollo de aplicaciones web full-stack en equipo, a partir de un backlog de producto priorizado.',
    logros: [
      'Interfaces de usuario y componentes en Angular.',
      'Funcionalidades del lado del servidor con C#, .NET y ASP.NET MVC.',
      'Diseño, consulta e integración de bases de datos MySQL.',
      'Corrección de errores y optimización de funcionalidades para mejorar la experiencia de usuario.',
    ],
    tecnologias: 'Angular · ASP.NET MVC · .NET Core / C# · MySQL',
    color: 'blue',
  },
];

// Trabajos anteriores fuera del área técnica (línea DEBUG)
export const otraExperiencia = ['Cajero', 'Planchador', 'Ventas'];
