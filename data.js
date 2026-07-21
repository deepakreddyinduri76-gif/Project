/* ==========================================================================
   AI ERP COPILOT — ENTERPRISE IN-MEMORY DATABASE & STATE
   ========================================================================== */

export const INITIAL_DATA = {
  currentUser: {
    id: "USR-1092",
    name: "Alex Mercer",
    email: "alex.mercer@enterprise.com",
    role: "CFO",
    department: "Executive Finance",
    permissions: ["FINANCE_READ", "FINANCE_WRITE", "HR_READ", "INVENTORY_READ", "WORKFLOW_APPROVE", "AUDIT_READ"]
  },

  roles: [
    { label: "CFO (Executive Admin)", value: "CFO", permissions: ["ALL"] },
    { label: "HR Director", value: "HR_DIRECTOR", permissions: ["HR_READ", "HR_WRITE", "WORKFLOW_APPROVE"] },
    { label: "Supply Chain Manager", value: "SUPPLY_CHAIN", permissions: ["INVENTORY_READ", "INVENTORY_WRITE", "PROCUREMENT_WRITE"] },
    { label: "Auditor / Compliance", value: "AUDITOR", permissions: ["AUDIT_READ", "FINANCE_READ", "HR_READ"] },
    { label: "Standard Employee", value: "EMPLOYEE", permissions: ["SELF_SERVICE", "CHAT"] }
  ],

  invoices: [
    { id: "INV-2024-001", vendor: "Apex Cloud Infrastructure", amount: 48500, dueDate: "2026-07-25", status: "Overdue", department: "IT Ops", erp: "SAP S/4HANA" },
    { id: "INV-2024-002", vendor: "Global Freight Logistics", amount: 12400, dueDate: "2026-07-30", status: "Pending Approval", department: "Supply Chain", erp: "Oracle Fusion" },
    { id: "INV-2024-003", vendor: "CyberDefense Security", amount: 35000, dueDate: "2026-08-05", status: "Approved", department: "Security", erp: "Dynamics 365" },
    { id: "INV-2024-004", vendor: "NextGen AI Hardware", amount: 92000, dueDate: "2026-07-18", status: "Overdue", department: "R&D", erp: "NetSuite" },
    { id: "INV-2024-005", vendor: "Acme Industrial Raw Materials", amount: 18750, dueDate: "2026-08-12", status: "Draft", department: "Manufacturing", erp: "Odoo" }
  ],

  inventory: [
    { sku: "SKU-9901", product: "High-Performance GPU Nodes", warehouse: "San Jose Main", stock: 14, threshold: 25, unitPrice: 2400, status: "Low Stock Alert" },
    { sku: "SKU-9902", product: "Optic Fiber Tranceivers 100G", warehouse: "Austin Hub", stock: 480, threshold: 100, unitPrice: 150, status: "Optimal" },
    { sku: "SKU-9903", product: "Enterprise Server Rack Chassis", warehouse: "Frankfurt DC", stock: 8, threshold: 20, unitPrice: 1200, status: "Critical Shortage" },
    { sku: "SKU-9904", product: "Industrial Cooling Pumps", warehouse: "Singapore DC", stock: 65, threshold: 30, unitPrice: 850, status: "Optimal" }
  ],

  hrLeaveRequests: [
    { id: "LR-551", employee: "Sarah Jenkins", role: "Lead Data Engineer", type: "Annual Leave", dates: "Aug 10 - Aug 18", status: "Pending Approval", substitute: "David Miller" },
    { id: "LR-552", employee: "Marcus Vance", role: "VP Product Engineering", type: "Executive Sabbatical", dates: "Sep 01 - Sep 30", status: "Approved", substitute: "Elena Rostova" }
  ],

  auditLogs: [
    { id: "LOG-9812", user: "alex.mercer@enterprise.com", action: "EXECUTE_INVOICE_PAYMENT", module: "Finance Agent", result: "SUCCESS", timestamp: "2026-07-21 21:12:04", hash: "0x8f2a...991c" },
    { id: "LOG-9813", user: "system_orchestrator", action: "ROUTING_INTENT_DETECT", module: "LangGraph Router", result: "SUCCESS", timestamp: "2026-07-21 21:20:15", hash: "0x3e1b...44a0" },
    { id: "LOG-9814", user: "system_orchestrator", action: "SAP_S4HANA_ODATA_QUERY", module: "SAP Connector", result: "SUCCESS", timestamp: "2026-07-21 21:20:18", hash: "0x77c2...e812" },
    { id: "LOG-9815", user: "auditor@enterprise.com", action: "EXPORT_GDPR_REPORT", module: "Compliance Agent", result: "SUCCESS", timestamp: "2026-07-21 21:35:00", hash: "0x11ab...66d9" }
  ],

  documents: [
    { id: "DOC-101", name: "Q2_2026_Executive_Financial_Report.pdf", category: "Finance", summary: "Q2 EBITDA up 18.4%. Capex on AI infrastructure reached $14.2M.", chunks: 14, embeddings: true },
    { id: "DOC-102", name: "Master_Supplier_Agreement_Acme.pdf", category: "Procurement", summary: "Standard SLA 99.95%, Net 45 payment terms, bulk discount at 500 units.", chunks: 22, embeddings: true },
    { id: "DOC-103", name: "Enterprise_SOC2_Compliance_Audit.pdf", category: "Compliance", summary: "Zero critical findings in access control; minor recommendation on key rotation.", chunks: 35, embeddings: true }
  ],

  erpConnectors: [
    { id: "sap", name: "SAP S/4HANA", protocol: "OData / REST", status: "Connected", latency: "42ms", health: 99.8, color: "#0a6ed1" },
    { id: "oracle", name: "Oracle Fusion ERP", protocol: "REST / SOAP", status: "Connected", latency: "65ms", health: 99.5, color: "#ea1c24" },
    { id: "dynamics", name: "MS Dynamics 365", protocol: "OData v4", status: "Connected", latency: "38ms", health: 99.9, color: "#0078d4" },
    { id: "odoo", name: "Odoo Enterprise", protocol: "XML-RPC", status: "Connected", latency: "54ms", health: 98.9, color: "#714b67" },
    { id: "erpnext", name: "ERPNext", protocol: "REST API", status: "Connected", latency: "29ms", health: 100, color: "#0089ff" },
    { id: "netsuite", name: "Oracle NetSuite", protocol: "SuiteTalk REST", status: "Connected", latency: "82ms", health: 99.2, color: "#19486a" }
  ]
};

// Simple Reactive Store
class StateStore {
  constructor(initialData) {
    this.state = { ...initialData };
    this.listeners = [];
  }

  getState() {
    return this.state;
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l(this.state));
  }
}

export const store = new StateStore(INITIAL_DATA);
