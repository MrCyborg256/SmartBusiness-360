export type Employee = {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  email: string;
  status: "Active" | "On leave" | "Inactive";
  color: string;
};

export type Customer = {
  id: string;
  name: string;
  initials: string;
  company: string;
  email: string;
  phone: string;
  totalSpend: number;
  status: "Active" | "Lead" | "Inactive";
  color: string;
};

export type Invoice = {
  id: string;
  customer: string;
  email: string;
  date: string;
  dueDate: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue" | "Draft";
};
