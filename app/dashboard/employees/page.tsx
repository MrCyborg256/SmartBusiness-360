import { PageHeading } from "@/components/ui/page-heading";
import { ManagementTable } from "@/components/ui/management-table";
import { employees } from "@/lib/sample-data";

export default function EmployeesPage() {
  return <main className="content-wrap"><PageHeading eyebrow="People" title="Employees" description="Keep your team details organised and up to date." action={<div className="pill pill-blue">Sample team · 24 people</div>}/><ManagementTable title="Team directory" description="Employee details for the Northstar Creative demo workspace." initialData={employees} searchPlaceholder="Search by name, role or email..." addLabel="Add employee" columns={[{key:"name",label:"Employee",kind:"person",secondaryKey:"email"},{key:"id",label:"Employee ID"},{key:"role",label:"Role"},{key:"department",label:"Department"},{key:"status",label:"Status",kind:"status"}]} fields={[{key:"name",label:"Full name",placeholder:"e.g. Taylor Smith"},{key:"email",label:"Work email",placeholder:"taylor@company.co.za",type:"email"},{key:"role",label:"Job title",placeholder:"e.g. Account Manager"},{key:"department",label:"Department",placeholder:"e.g. Operations"},{key:"status",label:"Status",placeholder:"Active"}]}/></main>;
}
