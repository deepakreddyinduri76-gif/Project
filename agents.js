/* ==========================================================================
   AI ERP COPILOT — LANGGRAPH MULTI-AGENT ORCHESTRATION ENGINE
   ========================================================================== */

import { store } from './data.js';

export class AgentOrchestrator {
  constructor() {
    this.agents = {
      EXECUTIVE: { name: "Executive Agent", icon: "👑", color: "#6366f1", desc: "Intent Routing & Master Coordinator" },
      FINANCE: { name: "Finance Agent", icon: "💰", color: "#10b981", desc: "Invoices, Cash Flow & Financial Runways" },
      HR: { name: "HR Agent", icon: "👥", color: "#ec4899", desc: "Payroll, Attendance & Employee Directory" },
      PROCUREMENT: { name: "Procurement Agent", icon: "📦", color: "#f59e0b", desc: "Vendor SLAs, Purchase Orders & RFQs" },
      INVENTORY: { name: "Inventory Agent", icon: "🏭", color: "#06b6d4", desc: "Warehouse Stock, Reorder Alerts & SKUs" },
      CRM: { name: "CRM Agent", icon: "🤝", color: "#8b5cf6", desc: "Sales Pipelines, Lead Scores & Deals" },
      ANALYTICS: { name: "Analytics Agent", icon: "📊", color: "#3b82f6", desc: "BI Queries & Trend Anomaly Detection" },
      COMPLIANCE: { name: "Compliance Agent", icon: "🛡️", color: "#f43f5e", desc: "SOC2, GDPR, RBAC & Audit Verification" }
    };
  }

  // Execute LangGraph Pipeline for a prompt
  async processQuery(userQuery, userRole = "CFO") {
    const trace = [];
    const startTime = performance.now();

    // Step 1: User Request & Intent Detection
    trace.push({
      step: 1,
      node: "Planner (Intent Detection)",
      status: "EXECUTING",
      detail: `Analyzing query intent: "${userQuery}"`
    });

    const intent = this.detectIntent(userQuery);
    
    trace.push({
      step: 2,
      node: "Agent Router (LangGraph DAG)",
      status: "SUCCESS",
      detail: `Routed to primary agent: ${intent.agent.name} (${intent.confidence * 100}% confidence)`
    });

    // Step 3: RBAC & Permission Validation
    trace.push({
      step: 3,
      node: "Security Gateway (RBAC Check)",
      status: "EXECUTING",
      detail: `Validating permissions for role: ${userRole} on resource: ${intent.requiredPermission}`
    });

    const hasPermission = this.checkPermission(userRole, intent.requiredPermission);
    if (!hasPermission) {
      trace.push({
        step: 3,
        node: "Security Gateway (RBAC Check)",
        status: "DENIED",
        detail: `Access Denied: Role '${userRole}' lacks permission '${intent.requiredPermission}'`
      });

      return {
        response: `⚠️ **Access Restricted**: Your current role (**${userRole}**) does not have permission \`${intent.requiredPermission}\` required to perform this ERP operation.`,
        agent: "Compliance Agent",
        trace,
        executionTime: Math.round(performance.now() - startTime),
        actions: []
      };
    }

    trace.push({
      step: 3,
      node: "Security Gateway (RBAC Check)",
      status: "SUCCESS",
      detail: `Permission '${intent.requiredPermission}' granted for user: ${userRole}`
    });

    // Step 4: ERP Tool Calling / Function Execution
    trace.push({
      step: 4,
      node: `Tool Call -> ${intent.targetERP}`,
      status: "EXECUTING",
      detail: `Invoking function \`${intent.toolFunction}\` via ${intent.targetERP} unified connector adapter...`
    });

    const erpResult = this.executeToolCall(intent.toolFunction, intent.params);

    trace.push({
      step: 4,
      node: `Tool Call -> ${intent.targetERP}`,
      status: "SUCCESS",
      detail: `Retrieved ${erpResult.data.length} items from ${intent.targetERP} API.`
    });

    // Step 5: LLM Summarization & Recommendation Generation
    trace.push({
      step: 5,
      node: "Response Generator & Audit Logger",
      status: "SUCCESS",
      detail: "Formatting response, generating action items & recording immutable audit trail."
    });

    // Append to Audit Trail
    this.logAudit(userRole, intent.agent.name, intent.toolFunction, "SUCCESS");

    const executionTime = Math.round(performance.now() - startTime);

    return {
      response: erpResult.formattedText,
      agent: intent.agent.name,
      agentKey: intent.agentKey,
      trace,
      executionTime,
      data: erpResult.data,
      actions: erpResult.actions || []
    };
  }

  detectIntent(query) {
    const q = query.toLowerCase();

    if (q.includes("invoice") || q.includes("overdue") || q.includes("payment") || q.includes("finance") || q.includes("amount")) {
      return {
        agentKey: "FINANCE",
        agent: this.agents.FINANCE,
        confidence: 0.96,
        requiredPermission: "FINANCE_READ",
        toolFunction: "getOverdueInvoices",
        targetERP: "SAP S/4HANA",
        params: {}
      };
    }

    if (q.includes("stock") || q.includes("inventory") || q.includes("reorder") || q.includes("warehouse") || q.includes("sku")) {
      return {
        agentKey: "INVENTORY",
        agent: this.agents.INVENTORY,
        confidence: 0.94,
        requiredPermission: "INVENTORY_READ",
        toolFunction: "getLowStockAlerts",
        targetERP: "Oracle Fusion",
        params: {}
      };
    }

    if (q.includes("leave") || q.includes("hr") || q.includes("employee") || q.includes("payroll") || q.includes("attendance")) {
      return {
        agentKey: "HR",
        agent: this.agents.HR,
        confidence: 0.95,
        requiredPermission: "HR_READ",
        toolFunction: "getPendingLeaveRequests",
        targetERP: "MS Dynamics 365",
        params: {}
      };
    }

    if (q.includes("supplier") || q.includes("po") || q.includes("purchase order") || q.includes("procurement")) {
      return {
        agentKey: "PROCUREMENT",
        agent: this.agents.PROCUREMENT,
        confidence: 0.92,
        requiredPermission: "PROCUREMENT_WRITE",
        toolFunction: "getProcurementPOs",
        targetERP: "NetSuite",
        params: {}
      };
    }

    // Default to Executive / Analytics
    return {
      agentKey: "ANALYTICS",
      agent: this.agents.ANALYTICS,
      confidence: 0.88,
      requiredPermission: "FINANCE_READ",
      toolFunction: "getGeneralSummary",
      targetERP: "SAP S/4HANA & Odoo",
      params: {}
    };
  }

  checkPermission(userRole, requiredPerm) {
    if (userRole === "CFO") return true; // Super admin
    const state = store.getState();
    const roleObj = state.roles.find(r => r.value === userRole);
    if (!roleObj) return false;
    return roleObj.permissions.includes("ALL") || roleObj.permissions.includes(requiredPerm);
  }

  executeToolCall(functionName, params) {
    const state = store.getState();

    if (functionName === "getOverdueInvoices") {
      const overdue = state.invoices.filter(i => i.status === "Overdue");
      const totalAmount = overdue.reduce((sum, i) => sum + i.amount, 0);

      const tableRows = overdue.map(i => `
        <tr>
          <td><strong>${i.id}</strong></td>
          <td>${i.vendor}</td>
          <td>$${i.amount.toLocaleString()}</td>
          <td><span style="color:#f43f5e; font-weight:600;">${i.dueDate}</span></td>
          <td><span style="background:rgba(10,110,209,0.2); color:#60a5fa; padding:2px 6px; border-radius:4px; font-size:11px;">${i.erp}</span></td>
        </tr>
      `).join("");

      return {
        data: overdue,
        formattedText: `
### 📊 Financial Audit: Overdue Invoices Analysis

I identified **${overdue.length} overdue invoices** totaling **$${totalAmount.toLocaleString()}** requiring immediate CFO review:

<div class="data-table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        <th>Invoice ID</th>
        <th>Vendor</th>
        <th>Amount</th>
        <th>Due Date</th>
        <th>ERP System</th>
      </tr>
    </thead>
    <tbody>
      ${tableRows}
    </tbody>
  </table>
</div>

> [!WARNING]
> **AI Recommendation**: Immediate execution of high-priority payment for *Apex Cloud Infrastructure* ($48,500) to avoid SLA penalty fees.
        `,
        actions: [
          { label: "💳 Approve Batch Wire Transfer", actionId: "APPROVE_INVOICES" },
          { label: "📩 Send Vendor Deferral Email", actionId: "SEND_DEFERRAL" }
        ]
      };
    }

    if (functionName === "getLowStockAlerts") {
      const lowStock = state.inventory.filter(i => i.stock <= i.threshold);
      const tableRows = lowStock.map(i => `
        <tr>
          <td><strong>${i.sku}</strong></td>
          <td>${i.product}</td>
          <td>${i.warehouse}</td>
          <td><span style="color:#f43f5e; font-weight:700;">${i.stock} units</span></td>
          <td>${i.threshold} units</td>
        </tr>
      `).join("");

      return {
        data: lowStock,
        formattedText: `
### ⚠️ Inventory Shortage Warning

The Inventory Agent detected **${lowStock.length} critical SKUs** below reorder thresholds:

<div class="data-table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        <th>SKU</th>
        <th>Product</th>
        <th>Warehouse</th>
        <th>Current Stock</th>
        <th>Threshold</th>
      </tr>
    </thead>
    <tbody>
      ${tableRows}
    </tbody>
  </table>
</div>

> [!IMPORTANT]
> **Suggested Action**: Auto-generate Purchase Orders to maintain 99.8% customer order fulfillment.
        `,
        actions: [
          { label: "📦 Reorder Low Stock SKUs", actionId: "REORDER_SKUS" }
        ]
      };
    }

    if (functionName === "getPendingLeaveRequests") {
      const leaves = state.hrLeaveRequests;
      const tableRows = leaves.map(i => `
        <tr>
          <td><strong>${i.id}</strong></td>
          <td>${i.employee} (${i.role})</td>
          <td>${i.type}</td>
          <td>${i.dates}</td>
          <td>${i.substitute}</td>
        </tr>
      `).join("");

      return {
        data: leaves,
        formattedText: `
### 👥 HR Leave & Attendance Digest

Found **${leaves.length} active leave requests** pending executive sign-off:

<div class="data-table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        <th>Request ID</th>
        <th>Employee</th>
        <th>Type</th>
        <th>Dates</th>
        <th>Backup Contact</th>
      </tr>
    </thead>
    <tbody>
      ${tableRows}
    </tbody>
  </table>
</div>
        `,
        actions: [
          { label: "✅ Approve Leave Requests", actionId: "APPROVE_LEAVES" }
        ]
      };
    }

    // Default summary
    return {
      data: state.invoices,
      formattedText: `
### 🚀 Enterprise Copilot Overview

The Multi-Agent Orchestrator is running synchronously with **6 ERP Systems** connected. System status is healthy (99.8% uptime). All LangGraph agent channels are active.
      `,
      actions: []
    };
  }

  logAudit(user, agent, action, result) {
    const state = store.getState();
    const newLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      user,
      action: `${agent.toUpperCase()}_${action}`,
      module: agent,
      result,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      hash: "0x" + Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('')
    };

    store.setState({
      auditLogs: [newLog, ...state.auditLogs]
    });
  }
}

export const agentOrchestrator = new AgentOrchestrator();
