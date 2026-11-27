// Cada entrada se muestra como una "línea de log" en la sección Experiencia.
// color: 'accent' (verde) para trabajos actuales, 'blue' para anteriores.
export interface Experiencia {
  periodo: string;
  puesto: string;
  empresa: string;
  descripcion: string;
  tecnologias?: string;
  color: 'accent' | 'blue';
}

export const experiencia: Experiencia[] = [
  {
    periodo: 'dic 2022 → hoy',
    puesto: 'Ingeniero en Rendimiento de Aplicaciones',
    empresa: 'Prodeo Innovation',
    descripcion:
      'Implementación y gestión de soluciones de observabilidad con Dynatrace para entidades financieras de Centroamérica: evaluaciones de madurez del monitoreo, dashboards y KPIs operativos, configuración de alertas e informes de incidentes con análisis de causa raíz.',
    color: 'accent',
  },
  {
    periodo: 'ago 2022 – ago 2023',
    puesto: 'Desarrollador de software (medio tiempo)',
    empresa: 'Factor-K',
    descripcion:
      'Desarrollo de aplicaciones web full-stack como parte de un equipo de desarrollo, trabajando sobre un backlog de producto priorizado.',
    tecnologias: 'Angular · ASP.NET MVC · .NET Core / C# · MySQL',
    color: 'blue',
  },
];

// Trabajos anteriores fuera del área técnica (línea DEBUG)
export const otraExperiencia = ['Cajero', 'Planchador', 'Ventas'];
