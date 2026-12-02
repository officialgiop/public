/*
 * URBAN-FLOW TOOLBOX MOCKUP – WP3 DEADLINES
 * =========================================
 * Content of the page "WP3" (index.html#/wp3): all WP3 deliverables and milestones with their due dates.
 * Source: Grant Agreement 101239472, Annex 1 (list of deliverables and list of milestones).
 * After saving, reload index.html (Cmd+Shift+R / Cmd+Option+R).
 *
 * The content after "window.UF_WP3 =" is plain JSON: double quotes, no trailing commas, no comments.
 *
 * start         first day of the project (month 1 = this month). Month M ends at the end of calendar month (start + M - 1).
 * deliverables  id, name, lead, type, level, month (due month), desc, and optional "status" (e.g. "Submitted"; it replaces the automatic status)
 * milestones    id, name, lead, month, verify (means of verification), and optional "status"
 * objectives   general objectives (text + points); tasks: id, name, lead, participants, from/to, goal, items (linked deliverable/milestone ids)
 */
window.UF_WP3 = {
  "title": "WP3 deadlines",
  "subtitle": "WP3 – URBAN-FLOW Local Digital Twin and Data Management foundation · Lead: ENG · M1–M42",
  "start": "2026-01",
  "source": "Grant Agreement 101239472, Annex 1: list of deliverables and list of milestones. Month 1 = January 2026; a month ends on its last day.",
  "soonDays": 60,
  "milestones": [
    {
      "id": "MS3",
      "name": "Logical Architecture of URBAN-FLOW LDT released",
      "lead": "ENG",
      "month": 8,
      "verify": "Initial version of the technical specifications of the URBAN-FLOW LDT released (D3.1)"
    },
    {
      "id": "MS4",
      "name": "First version of the URBAN-FLOW integrated solution",
      "lead": "TEC",
      "month": 18,
      "verify": "URBAN-FLOW LDT integrating early building blocks and tools (D3.3)"
    }
  ],
  "deliverables": [
    {
      "id": "D3.1",
      "status": "Submitted on time",
      "name": "URBAN-FLOW platform specifications - V1",
      "lead": "ENG",
      "type": "R",
      "level": "PU",
      "month": 8,
      "desc": "Technical specifications and reference IT architecture of the URBAN-FLOW LDT. Version 1."
    },
    {
      "id": "D3.3",
      "name": "Data management tools and Online collaboration platform V1",
      "lead": "ENG",
      "type": "DEM",
      "level": "PU",
      "month": 12,
      "desc": "Building blocks for data management, data spaces, process orchestration, KPI management and the participation platform. Version 1."
    },
    {
      "id": "D3.9",
      "name": "Solutions for Health Impact Assessment and CN Composite Index - V1",
      "lead": "PV",
      "type": "DEM",
      "level": "PU",
      "month": 12,
      "desc": "Predictive environmental simulations, HIA tools and the CN Composite Index. Version 1."
    },
    {
      "id": "D3.6",
      "name": "URBAN-FLOW platform - V1",
      "lead": "TEC",
      "type": "DEM",
      "level": "SEN",
      "month": 18,
      "desc": "Digital platform integrating services, models, dashboards and decision-support tools. Version 1."
    },
    {
      "id": "D3.4",
      "name": "Data management tools and Online collaboration platform V2",
      "lead": "ENG",
      "type": "DEM",
      "level": "PU",
      "month": 24,
      "desc": "Version 2 of the data management tools and the participation platform."
    },
    {
      "id": "D3.10",
      "name": "Solutions for Health Impact Assessment and CN Composite Index - V2",
      "lead": "PV",
      "type": "DEM",
      "level": "PU",
      "month": 24,
      "desc": "Version 2 of the HIA tools and the CN Composite Index."
    },
    {
      "id": "D3.7",
      "name": "URBAN-FLOW platform - V2",
      "lead": "TEC",
      "type": "DEM",
      "level": "SEN",
      "month": 30,
      "desc": "Version 2 of the integrated digital platform."
    },
    {
      "id": "D3.2",
      "name": "URBAN-FLOW platform specifications - V2",
      "lead": "ENG",
      "type": "R",
      "level": "PU",
      "month": 42,
      "desc": "Technical specifications and reference IT architecture of the URBAN-FLOW LDT. Version 2."
    },
    {
      "id": "D3.5",
      "name": "Data management tools and Online collaboration platform V3",
      "lead": "ENG",
      "type": "DEM",
      "level": "PU",
      "month": 42,
      "desc": "Final version of the data management tools and the participation platform."
    },
    {
      "id": "D3.8",
      "name": "URBAN-FLOW platform - V3",
      "lead": "TEC",
      "type": "DEM",
      "level": "SEN",
      "month": 42,
      "desc": "Final version of the integrated digital platform."
    },
    {
      "id": "D3.11",
      "name": "Solutions for Health Impact Assessment and CN Composite Index - V3",
      "lead": "PV",
      "type": "DEM",
      "level": "PU",
      "month": 42,
      "desc": "Final version of the HIA tools and the CN Composite Index."
    }
  ],
  "notes": [
    "Dates are the last day of the due month, counted from January 2026 (M12 = 31 Dec 2026).",
    "The status is calculated from today's date. Add a \"status\" field in config/wp3.js (for example \"Submitted\") to override it. Task links: D3.3–D3.5 come from T3.2, T3.3 and T3.4 together."
  ],
  "objectives": {
    "title": "General objectives",
    "text": "WP3 establishes the foundation of the URBAN-FLOW Local Digital Twins (LDTs): their technical design and the baseline components for data and KPI management, interoperability with the Mobility Data Spaces, online collaboration, and LDT modelling and advanced visualisations. It also develops the Health Impact Assessment (HIA) model and toolbox, and the Carbon Neutrality (CN) composite index derived from the Impact Assessment Framework designed in T2.4.",
    "points": [
      "Technical design of the reference LDT: guidelines, architecture and specifications",
      "Data and KPI management building blocks: connectors, data management, KPI catalogue, orchestration",
      "Interoperability with the Mobility Data Spaces (MIMs Plus, NGSI-LD, mobilityDCAT-AP)",
      "Online collaboration platform for stakeholder co-creation",
      "The integrated LDT platform with dashboards and advanced visualisations",
      "Health Impact Assessment tools and the CN Composite Index"
    ]
  },
  "tasks": [
    {
      "id": "T3.1",
      "name": "URBAN-FLOW LDTs technical guidelines, architecture and specification",
      "lead": "ENG",
      "participants": [
        "MUN",
        "TEC",
        "ETRA",
        "OASC",
        "UTA",
        "VIC",
        "IMEC",
        "DFP",
        "VLC",
        "FLO",
        "KENT",
        "REM",
        "PV",
        "DBC",
        "LAT"
      ],
      "from": 1,
      "to": 42,
      "goal": "Defines the DevOps guidelines and the technical design of the reference URBAN-FLOW LDT as a data-driven decision support system, linking data and KPI management, collaboration, visualisation and analytics tools into one solution. Focus on MIMs Plus and open standards (ETSI NGSI-LD, DCAT-AP, INSPIRE, SensorML, OGC SensorThings) for replication and no vendor lock-in.",
      "items": [
        "D3.1",
        "D3.2",
        "MS3"
      ]
    },
    {
      "id": "T3.2",
      "name": "Data & KPI Management tools",
      "lead": "ENG",
      "participants": [
        "MUN",
        "UTA",
        "VIC",
        "DFP",
        "KENT",
        "REM",
        "PV",
        "DBC",
        "LAT"
      ],
      "from": 1,
      "to": 42,
      "goal": "Provides the building blocks for Data Connectors, data management, KPI Management & Monitoring (KPI Catalogue), data process orchestration and the urban regeneration measures catalogue. Based on ENG assets (Digital Enabler suite), extended to the project needs. Includes components to find data gaps and mitigate them, also with synthetic data and AI.",
      "items": [
        "D3.3",
        "D3.4",
        "D3.5"
      ]
    },
    {
      "id": "T3.3",
      "name": "Interoperability with Mobility and SSCC Data Spaces",
      "lead": "OASC",
      "participants": [
        "ENG",
        "VTT",
        "VIC",
        "CEF",
        "IMEC",
        "DFP",
        "FLO",
        "KENT"
      ],
      "from": 1,
      "to": 42,
      "goal": "Provides building blocks and guidelines to connect the LDTs with current and future Mobility Data Spaces, including the European Mobility Data Space, reusing DSSC, deployEMDS and DS4SSCC results. Data are discoverable with standards such as mobilityDCAT-AP; interoperability relies on MIMs Plus.",
      "items": [
        "D3.3",
        "D3.4",
        "D3.5"
      ]
    },
    {
      "id": "T3.4",
      "name": "Online collaboration platform for URBAN-FLOW co-creation activities",
      "lead": "ENG",
      "participants": [
        "EIT UM",
        "VIC"
      ],
      "from": 1,
      "to": 42,
      "goal": "Provides a digital tool for stakeholder engagement in the co-definition of solutions (policies, design), with discussion forums, interactive maps and geolocation, and links to KPI management and digital twin visualisations. Based on open-source solutions such as Decidim.",
      "items": [
        "D3.3",
        "D3.4",
        "D3.5"
      ]
    },
    {
      "id": "T3.5",
      "name": "URBAN-FLOW platform for planning, management and optimization of urban spaces",
      "lead": "TEC",
      "participants": [
        "ENG",
        "MUN",
        "ETRA",
        "IMEC",
        "FLO",
        "KENT",
        "SPES",
        "DBC",
        "LAT"
      ],
      "from": 1,
      "to": 42,
      "goal": "Provides the LDTs and the advanced visualisations and dashboards, following LDT Toolbox and CityVerse solutions. Integrates real-time data (T3.2, T3.3) and the tools of WP4 and WP5, with two-way integration with the collaboration platform (T3.4), for policy cycle, mobility and energy management.",
      "items": [
        "D3.6",
        "D3.7",
        "D3.8",
        "MS4"
      ]
    },
    {
      "id": "T3.6",
      "name": "Health Impact Assessment (HIA) and CN Composite Index",
      "lead": "PV",
      "participants": [
        "LC",
        "EIT UM",
        "DFP"
      ],
      "from": 1,
      "to": 42,
      "goal": "Integrates predictive environmental simulations and HIA tools to estimate health effects of air pollution (e.g. ADMS-Urban), feeding the IAF of T2.4. Builds the CN Composite Index, which aggregates mobility, energy and health metrics, validated with workshops, the City Living Labs and WP6 demonstrations.",
      "items": [
        "D3.9",
        "D3.10",
        "D3.11"
      ]
    }
  ]
}
;
