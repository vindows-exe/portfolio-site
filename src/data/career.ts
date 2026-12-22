import type { CareerEntry, Localized } from '@/types/career';

// Public page: customer names and private contact details stay out of this file.

export const PROFILE: Localized = {
  en: 'Software engineer with almost four years of hands-on experience in IT and software development, including more than two years as a working student at adesso SE. I focus on Java and Spring Boot backends, web frontends with React, TypeScript and Angular, and GIS applications, and I build with my own multi-agent workflows in Claude Code.',
  de: 'Software Engineer mit fast vier Jahren Praxis in IT und Softwareentwicklung, davon über zwei Jahre als Werkstudent bei adesso SE. Meine Schwerpunkte sind Backends mit Java und Spring Boot, Web-Frontends mit React, TypeScript und Angular sowie GIS-Anwendungen. Dabei entwickle ich mit eigenen Multi-Agenten-Workflows in Claude Code.',
};

export const CV_FILE: Localized = {
  en: '/cv/vincent-boetzel-cv-en.pdf',
  de: '/cv/vincent-boetzel-lebenslauf-de.pdf',
};

export const EXPERIENCE: CareerEntry[] = [
  {
    role: {
      en: 'Working Student, Software Engineering',
      de: 'Werkstudent Software Engineering',
    },
    organization: { en: 'adesso SE, Münster', de: 'adesso SE, Münster' },
    period: { en: '10/2024 – present', de: '10/2024 – heute' },
    highlights: [
      {
        title: {
          en: 'Web GIS for a retail company',
          de: 'Web-GIS für ein Handelsunternehmen',
        },
        period: { en: 'since 03/2026', de: 'seit 03/2026' },
        text: {
          en: 'Ongoing development, plus a proof of concept for a 3D map view with Cesium in Angular and OpenLayers.',
          de: 'Weiterentwicklung sowie ein Proof of Concept für eine 3D-Kartenansicht mit Cesium in Angular und OpenLayers.',
        },
      },
      {
        title: {
          en: 'Site planning web app',
          de: 'Webapp zur Standortplanung',
        },
        period: { en: 'since 10/2025', de: 'seit 10/2025' },
        text: {
          en: 'Java/Spring Boot service for print-ready map exports; agentic modernization with Claude Code and adSCAILE since 09/2026.',
          de: 'Java/Spring-Boot-Service für den druckfertigen Export von Karten; seit 09/2026 agentische Modernisierung mit Claude Code und adSCAILE.',
        },
      },
      {
        title: { en: 'Surface sealing analysis', de: 'Versiegelungsanalyse' },
        period: { en: '05/2026 – 06/2026', de: '05/2026 – 06/2026' },
        text: {
          en: 'Independently built web app that detects sealed surfaces in aerial images (FastAPI, NDVI segmentation, OpenStreetMap data, React/TypeScript, Leaflet).',
          de: 'Eigenständig entwickelte Web-App zur Erkennung versiegelter Flächen in Luftbildern (FastAPI, NDVI-Segmentierung, OSM-Daten, React/TypeScript, Leaflet).',
        },
      },
      {
        title: { en: 'Bus Live Dashboard', de: 'Bus Live Dashboard' },
        period: { en: '04/2026 – 05/2026', de: '04/2026 – 05/2026' },
        text: {
          en: 'Real-time monitoring of Münster’s city buses as a microfrontend, with a WebSocket connection to ArcGIS Velocity and a 2D/3D map.',
          de: 'Echtzeit-Monitoring der Stadtbusse in Münster als Microfrontend, mit WebSocket-Anbindung an ArcGIS Velocity und 2D/3D-Karte.',
        },
      },
      {
        title: {
          en: 'Verifiable Credentials in a dataspace',
          de: 'Verifiable Credentials im Dataspace',
        },
        period: { en: '03/2025 – 07/2025', de: '03/2025 – 07/2025' },
        text: {
          en: 'Issuing and verifying credentials and secure data exchange between dataspace connectors.',
          de: 'Ausstellung und Prüfung von Credentials sowie sicherer Datenaustausch zwischen Dataspace-Konnektoren.',
        },
      },
    ],
  },
  {
    role: { en: 'IT Assistant', de: 'IT-Assistant' },
    organization: { en: 'Proinnovera GmbH', de: 'Proinnovera GmbH' },
    period: { en: '01/2023 – 09/2024', de: '01/2023 – 09/2024' },
    highlights: [
      {
        title: { en: 'Support', de: 'Support' },
        text: {
          en: '1st and 2nd level IT support.',
          de: '1st- und 2nd-Level-Support.',
        },
      },
      {
        title: { en: 'Internship', de: 'Praktikum' },
        period: { en: '07/2023 – 09/2023', de: '07/2023 – 09/2023' },
        text: {
          en: 'Java/Spring interface that automatically transfers data from BlueAnt into the data warehouse for Power BI.',
          de: 'Java/Spring-Schnittstelle, die Daten aus BlueAnt automatisiert ins Data Warehouse für Power BI überträgt.',
        },
      },
    ],
  },
];

export const EDUCATION: CareerEntry[] = [
  {
    role: {
      en: 'M.Sc. Information Systems',
      de: 'M.Sc. Wirtschaftsinformatik',
    },
    organization: { en: 'Osnabrück University', de: 'Universität Osnabrück' },
    period: {
      en: '10/2025 – expected 2028',
      de: '10/2025 – voraussichtlich 2028',
    },
  },
  {
    role: {
      en: 'B.Sc. Information Systems',
      de: 'B.Sc. Wirtschaftsinformatik',
    },
    organization: {
      en: 'FH Münster University of Applied Sciences',
      de: 'FH Münster',
    },
    period: { en: '10/2021 – 07/2025', de: '10/2021 – 07/2025' },
    highlights: [
      {
        title: {
          en: 'Bachelor’s thesis at adesso SE',
          de: 'Bachelorarbeit bei adesso SE',
        },
        text: {
          en: '“Analysis and concept for authentication using decentralized identities in an IDSA data space”',
          de: '„Analyse und Konzept für die Authentifizierung mittels dezentraler Identitäten in einem IDSA-Datenraum“',
        },
      },
    ],
  },
];
