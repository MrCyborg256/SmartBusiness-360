import { customers, employees, invoices } from "@/lib/sample-data";

// Replace these local demo adapters with authenticated API calls when a backend is added.
export const businessService = {
  async getEmployees() {
    return employees;
  },
  async getCustomers() {
    return customers;
  },
  async getInvoices() {
    return invoices;
  }
};
