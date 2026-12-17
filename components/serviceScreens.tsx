/**
 * The system screen shown on each service page. Every screen is an example
 * with fictional sample data, drawn in components/screens*.tsx.
 */
import type { ComponentType } from 'react';
import { screens } from './screens';
import { FieldService, Orders, Quote, WorkOrders } from './screens-ops';
import { Assistant, Integrations, Portal, Workflow } from './screens-solutions';
import { Migration, Requests, SaaS, WebApp } from './screens-platform';
import { Assets, Contracts, Finance, People, Procurement, ServiceDesk } from './screens-backoffice';
import { industryScreensA } from './screens-ind-A';
import { industryScreensB } from './screens-ind-B';
import { industryScreensC } from './screens-ind-C';
import { industryScreensD } from './screens-ind-D';

const core = Object.fromEntries(screens.map((s) => [s.key, s.Screen])) as Record<string, ComponentType>;

export const serviceScreens: Record<string, { Screen: ComponentType; caption: string }> = {
  crm: { Screen: core.crm, caption: 'A sales pipeline with accounts, tasks and activity.' },
  erp: { Screen: core.erp, caption: 'Finance and operations: revenue, receivables, payables and invoices.' },
  'internal-tools': { Screen: core.management, caption: 'Requests, approvals and team workload in one tool.' },
  'project-platforms': { Screen: core.projects, caption: 'A delivery timeline with tasks, owners and progress.' },
  'web-apps': { Screen: WebApp, caption: 'A booking web app with its admin area.' },
  'microsoft-solutions': { Screen: Requests, caption: 'A request and approval app on SharePoint lists and Power Automate.' },
  'ai-development': { Screen: Assistant, caption: 'An assistant that answers from company records and proposes actions for approval.' },
  'software-modernization': { Screen: Migration, caption: 'A rebuilt system during migration, with data validation and cutover.' },
  'saas-mvp-development': { Screen: SaaS, caption: 'The admin console of a SaaS product: accounts, plans and revenue.' },
  'mobile-app-development': { Screen: core.mobile, caption: 'Three apps on one system: field technician, customer and manager.' },
  'workflow-automation': { Screen: Workflow, caption: 'An approval flow with its running requests and deadlines.' },
  'system-integration': { Screen: Integrations, caption: 'Connections between systems, with sync status and error handling.' },
  'client-portals': { Screen: Portal, caption: 'What a customer sees after signing in: orders, invoices and documents.' },
  'field-service-management': { Screen: FieldService, caption: 'A dispatch board with technicians, jobs and the day schedule.' },
  'inventory-management': { Screen: core.inventory, caption: 'Stock by warehouse, with levels and reorder status.' },
  'transportation-management': { Screen: core.logistics, caption: 'Shipments on the map, with status and arrival times.' },
  'order-management': { Screen: Orders, caption: 'Orders from every channel through allocation, picking and shipping.' },
  'work-order-management': { Screen: WorkOrders, caption: 'Maintenance work orders with assets, parts and preventive plans.' },
  'procurement-software': { Screen: Procurement, caption: 'Purchase orders with approvals, spend by category and vendor delivery.' },
  'hr-software': { Screen: People, caption: 'Time-off requests with balances, approvals and the team calendar.' },
  'contract-and-document-management': { Screen: Contracts, caption: 'A contract register with status, renewal dates and review stages.' },
  'service-desk': { Screen: ServiceDesk, caption: 'A ticket queue with priorities, resolution targets and agent workload.' },
  'asset-management': { Screen: Assets, caption: 'An asset register with assignments, locations, warranties and cost.' },
  'finance-software': { Screen: Finance, caption: 'Invoices and bills with collections, approvals and a cash flow forecast.' },
  'estimating-and-quoting': { Screen: Quote, caption: 'A quote builder with line items, margin and approval.' },
  ...industryScreensA,
  ...industryScreensB,
  ...industryScreensC,
  ...industryScreensD,
};
