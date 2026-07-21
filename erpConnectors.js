/* ==========================================================================
   AI ERP COPILOT — UNIFIED ERP CONNECTOR LAYER ADAPTERS
   ========================================================================== */

import { store } from './data.js';

export class ERPConnectorManager {
  constructor() {
    this.adapters = {
      sap: {
        id: "sap",
        name: "SAP S/4HANA OData Adapter",
        version: "v4.0.1",
        authType: "OAuth2 Client Credentials",
        endpoints: [
          { name: "API_FINANCIAL_INVOICE_SRV", path: "/sap/opu/odata/sap/API_FINANCIAL_INVOICE_SRV/Invoices" },
          { name: "API_BUSINESS_PARTNER", path: "/sap/opu/odata/sap/API_BUSINESS_PARTNER/A_BusinessPartner" }
        ],
        samplePayload: {
          "CompanyCode": "1010",
          "AccountingDocument": "1900000102",
          "FiscalYear": "2026",
          "DocumentDate": "2026-07-21T00:00:00Z",
          "InvoiceAmount": 48500.00,
          "Currency": "USD"
        }
      },
      oracle: {
        id: "oracle",
        name: "Oracle Fusion ERP REST Adapter",
        version: "v23.B",
        authType: "Azure AD JWT Bearer",
        endpoints: [
          { name: "Payables Invoices API", path: "/fscmRestApi/resources/11.13.18.05/invoices" },
          { name: "Inventory Balance API", path: "/fscmRestApi/resources/11.13.18.05/inventoryBalanceDetails" }
        ],
        samplePayload: {
          "InvoiceNum": "INV-2024-002",
          "InvoiceAmount": 12400.00,
          "InvoiceCurrencyCode": "USD",
          "VendorName": "Global Freight Logistics",
          "PaymentTermsName": "Net 30"
        }
      },
      dynamics: {
        id: "dynamics",
        name: "MS Dynamics 365 Business Central",
        version: "v2.0",
        authType: "OAuth2 Bearer",
        endpoints: [
          { name: "SalesInvoices Entity", path: "/api/v2.0/companies(id)/salesInvoices" },
          { name: "Employees Entity", path: "/api/v2.0/companies(id)/employees" }
        ],
        samplePayload: {
          "number": "LR-551",
          "employeeName": "Sarah Jenkins",
          "leaveType": "Annual Leave",
          "status": "Pending Approval"
        }
      },
      odoo: {
        id: "odoo",
        name: "Odoo Enterprise XML-RPC",
        version: "v17.0",
        authType: "Session DB Auth + API Key",
        endpoints: [
          { name: "object.execute_kw", path: "/xmlrpc/2/object" }
        ],
        samplePayload: {
          "model": "account.move",
          "method": "search_read",
          "args": [[["move_type", "=", "in_invoice"], ["payment_state", "=", "not_paid"]]],
          "kwargs": { "fields": ["name", "partner_id", "amount_total"] }
        }
      },
      erpnext: {
        id: "erpnext",
        name: "ERPNext REST API",
        version: "v15.2",
        authType: "Token token_key:token_secret",
        endpoints: [
          { name: "Purchase Invoice Resource", path: "/api/resource/Purchase Invoice" },
          { name: "Stock Entry Resource", path: "/api/resource/Stock Entry" }
        ],
        samplePayload: {
          "doctype": "Purchase Invoice",
          "supplier": "Acme Materials",
          "grand_total": 18750.00,
          "docstatus": 0
        }
      },
      netsuite: {
        id: "netsuite",
        name: "Oracle NetSuite SuiteTalk",
        version: "2024.1",
        authType: "TBA (Token Based Auth)",
        endpoints: [
          { name: "REST Web Services", path: "/services/rest/record/v1/vendorInvoice" }
        ],
        samplePayload: {
          "entity": { "id": "1942" },
          "tranDate": "2026-07-18",
          "total": 92000.00,
          "status": "Open"
        }
      }
    };
  }

  getConnectors() {
    return store.getState().erpConnectors;
  }

  pingConnector(connectorId) {
    const connectors = this.getConnectors();
    const target = connectors.find(c => c.id === connectorId);
    if (!target) return null;

    const newLatency = Math.floor(20 + Math.random() * 50) + "ms";
    target.latency = newLatency;
    target.status = "Connected";
    target.health = 99.0 + (Math.random() * 0.9);

    store.setState({ erpConnectors: [...connectors] });
    return target;
  }

  getAdapterDetails(connectorId) {
    return this.adapters[connectorId] || null;
  }
}

export const erpConnectorManager = new ERPConnectorManager();
