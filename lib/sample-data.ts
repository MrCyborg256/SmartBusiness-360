import type { Customer, Employee, Invoice } from "@/types/business";

export const employees: Employee[] = [
  { id: "EMP-1024", name: "Amara Ndlovu", initials: "AN", role: "Operations Manager", department: "Operations", email: "amara@northstar.co.za", status: "Active", color: "lavender" },
  { id: "EMP-1023", name: "Liam Jacobs", initials: "LJ", role: "Senior Designer", department: "Design", email: "liam@northstar.co.za", status: "Active", color: "mint" },
  { id: "EMP-1022", name: "Zanele Khumalo", initials: "ZK", role: "Account Executive", department: "Sales", email: "zanele@northstar.co.za", status: "On leave", color: "peach" },
  { id: "EMP-1021", name: "Noah Petersen", initials: "NP", role: "Product Developer", department: "Technology", email: "noah@northstar.co.za", status: "Active", color: "sky" },
  { id: "EMP-1020", name: "Mia van der Merwe", initials: "MV", role: "Finance Lead", department: "Finance", email: "mia@northstar.co.za", status: "Active", color: "rose" },
  { id: "EMP-1019", name: "Thabo Mokoena", initials: "TM", role: "Customer Success", department: "Support", email: "thabo@northstar.co.za", status: "Inactive", color: "sand" },
  { id: "EMP-1018", name: "Isla Naidoo", initials: "IN", role: "Marketing Specialist", department: "Marketing", email: "isla@northstar.co.za", status: "Active", color: "lilac" }
];

export const customers: Customer[] = [
  { id: "CUS-2048", name: "Olivia Martin", initials: "OM", company: "Cape Collective", email: "olivia@capecollective.co.za", phone: "+27 21 555 0142", totalSpend: 48200, status: "Active", color: "lavender" },
  { id: "CUS-2047", name: "Ethan Wright", initials: "EW", company: "Greenline Studio", email: "ethan@greenline.co.za", phone: "+27 11 555 0198", totalSpend: 32100, status: "Active", color: "mint" },
  { id: "CUS-2046", name: "Ava Thompson", initials: "AT", company: "Sunday Supply", email: "ava@sundaysupply.co.za", phone: "+27 31 555 0184", totalSpend: 18500, status: "Lead", color: "peach" },
  { id: "CUS-2045", name: "Lucas Anderson", initials: "LA", company: "Studio Luma", email: "lucas@studioluma.co.za", phone: "+27 21 555 0113", totalSpend: 27400, status: "Active", color: "sky" },
  { id: "CUS-2044", name: "Mila Wilson", initials: "MW", company: "The Local Edit", email: "mila@localedit.co.za", phone: "+27 12 555 0171", totalSpend: 9600, status: "Inactive", color: "rose" },
  { id: "CUS-2043", name: "James Taylor", initials: "JT", company: "Fieldwork Co.", email: "james@fieldwork.co.za", phone: "+27 41 555 0122", totalSpend: 21300, status: "Active", color: "sand" }
];

export const invoices: Invoice[] = [
  { id: "INV-2024", customer: "Cape Collective", email: "olivia@capecollective.co.za", date: "12 Jun 2025", dueDate: "26 Jun 2025", amount: 12500, status: "Paid" },
  { id: "INV-2023", customer: "Greenline Studio", email: "ethan@greenline.co.za", date: "10 Jun 2025", dueDate: "24 Jun 2025", amount: 8400, status: "Pending" },
  { id: "INV-2022", customer: "Studio Luma", email: "lucas@studioluma.co.za", date: "06 Jun 2025", dueDate: "20 Jun 2025", amount: 16800, status: "Overdue" },
  { id: "INV-2021", customer: "Sunday Supply", email: "ava@sundaysupply.co.za", date: "04 Jun 2025", dueDate: "18 Jun 2025", amount: 6200, status: "Pending" },
  { id: "INV-2020", customer: "The Local Edit", email: "mila@localedit.co.za", date: "01 Jun 2025", dueDate: "15 Jun 2025", amount: 4900, status: "Paid" },
  { id: "INV-2019", customer: "Fieldwork Co.", email: "james@fieldwork.co.za", date: "29 May 2025", dueDate: "12 Jun 2025", amount: 11300, status: "Draft" }
];

export const revenueByMonth = [
  { month: "Jan", revenue: 31, expenses: 22 },
  { month: "Feb", revenue: 42, expenses: 27 },
  { month: "Mar", revenue: 38, expenses: 24 },
  { month: "Apr", revenue: 55, expenses: 32 },
  { month: "May", revenue: 49, expenses: 30 },
  { month: "Jun", revenue: 67, expenses: 36 },
  { month: "Jul", revenue: 61, expenses: 34 },
  { month: "Aug", revenue: 78, expenses: 41 },
  { month: "Sep", revenue: 70, expenses: 39 },
  { month: "Oct", revenue: 87, expenses: 45 },
  { month: "Nov", revenue: 81, expenses: 43 },
  { month: "Dec", revenue: 96, expenses: 51 }
];

export const formatZar = (amount: number) =>
  new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(amount);
