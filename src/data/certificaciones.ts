// Certificaciones e insignias, cada una con su enlace de verificación en Credly.
export interface Certificacion {
  nombre: string;
  emisor: string;
  tipo: string;       // texto corto que aparece arriba del nombre
  url: string;        // verificación oficial
}

// Certificación principal (se muestra destacada)
export const principal: Certificacion = {
  nombre: 'Dynatrace Administration Professional',
  emisor: 'Dynatrace',
  tipo: 'certificación profesional',
  url: 'https://www.credly.com/badges/08ab9fde-2aee-4662-87bb-568dd0858eb9/public_url',
};

// Segunda certificación (tarjeta más pequeña, debajo de la principal)
export const secundaria: Certificacion = {
  nombre: 'Dynatrace Associate',
  emisor: 'Dynatrace',
  tipo: 'certificación de plataforma',
  url: 'https://www.credly.com/badges/3ca06476-0a5d-423f-a53a-c1ab510a5311',
};

// Insignias técnicas
export const tecnicas: Certificacion[] = [
  {
    nombre: 'Service Delivery Management',
    emisor: 'Dynatrace',
    tipo: 'partner verificado',
    url: 'https://www.credly.com/badges/3f0fc7b0-23df-42e6-b0d7-2ce52c4c9e41',
  },
  {
    nombre: 'Service Delivery Practitioner',
    emisor: 'Dynatrace',
    tipo: 'partner verificado',
    url: 'https://www.credly.com/badges/d2ce9ed5-d2e4-4971-a61e-212f275b4aa5',
  },
  {
    nombre: 'Dynatrace Beginner',
    emisor: 'Dynatrace',
    tipo: 'partner verificado',
    url: 'https://www.credly.com/badges/7b810336-fc3e-4562-99f0-af8ea934ac09',
  },
];

// Insignias comerciales
export const comerciales: Certificacion[] = [
  {
    nombre: 'Partner Sales Specialist',
    emisor: 'Dynatrace',
    tipo: 'partner verificado',
    url: 'https://www.credly.com/badges/5dbc0352-6e85-4325-a8e6-2e1ad15ef610',
  },
  {
    nombre: 'Partner Sales',
    emisor: 'Dynatrace',
    tipo: 'partner verificado',
    url: 'https://www.credly.com/badges/9045a45f-7d4d-4faa-96d7-dc1960f268d8',
  },
];
