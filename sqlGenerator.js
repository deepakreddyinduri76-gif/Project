/* ==========================================================================
   AI ERP COPILOT — NATURAL LANGUAGE TO SQL GENERATOR
   ========================================================================== */

import { store } from './data.js';

export class SQLGenerator {
  constructor() {}

  generateAndExecute(nlQuery) {
    const q = nlQuery.toLowerCase();
    let sql = "";
    let columns = [];
    let rows = [];

    const state = store.getState();

    if (q.includes("invoice") || q.includes("amount") || q.includes("vendor")) {
      sql = `SELECT id, vendor, amount, status, erp \nFROM invoices \nWHERE amount > 15000 \nORDER BY amount DESC;`;
      columns = ["ID", "Vendor", "Amount", "Status", "ERP System"];
      rows = state.invoices.map(i => [i.id, i.vendor, `$${i.amount.toLocaleString()}`, i.status, i.erp]);
    } else if (q.includes("stock") || q.includes("inventory") || q.includes("warehouse")) {
      sql = `SELECT sku, product, warehouse, stock, threshold \nFROM inventory \nWHERE stock <= threshold;`;
      columns = ["SKU", "Product", "Warehouse", "Stock", "Threshold"];
      rows = state.inventory.map(i => [i.sku, i.product, i.warehouse, `${i.stock} units`, `${i.threshold} units`]);
    } else if (q.includes("user") || q.includes("role") || q.includes("permission")) {
      sql = `SELECT id, name, email, role, department \nFROM users \nWHERE role = 'CFO';`;
      columns = ["User ID", "Name", "Email", "Role", "Department"];
      const u = state.currentUser;
      rows = [[u.id, u.name, u.email, u.role, u.department]];
    } else {
      sql = `SELECT id, user, action, module, timestamp \nFROM audit_logs \nLIMIT 5;`;
      columns = ["Log ID", "User", "Action", "Module", "Timestamp"];
      rows = state.auditLogs.slice(0, 5).map(l => [l.id, l.user, l.action, l.module, l.timestamp]);
    }

    return {
      sql,
      columns,
      rows,
      rowCount: rows.length,
      executionTimeMs: (Math.random() * 4 + 2).toFixed(2)
    };
  }
}

export const sqlGenerator = new SQLGenerator();
