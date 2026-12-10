import { PageHeading } from "@/components/ui/page-heading";
import { ManagementTable } from "@/components/ui/management-table";
import { customers } from "@/lib/sample-data";

export default function CustomersPage() {
  return <main className="content-wrap"><PageHeading eyebrow="Relationships" title="Customers" description="A single place for the people and businesses you work with." action={<div className="pill pill-blue">6 sample customers</div>}/><ManagementTable title="Customer directory" description="Customer relationships and account details. All records are sample data." initialData={customers} searchPlaceholder="Search customers or companies..." addLabel="Add customer" columns={[{key:"name",label:"Contact",kind:"person",secondaryKey:"email"},{key:"company",label:"Company"},{key:"phone",label:"Phone"},{key:"totalSpend",label:"Lifetime value",kind:"money"},{key:"status",label:"Status",kind:"status"}]} fields={[{key:"name",label:"Contact name",placeholder:"e.g. Morgan Lee"},{key:"email",label:"Email address",placeholder:"morgan@company.co.za",type:"email"},{key:"company",label:"Company",placeholder:"e.g. Good Things Studio"},{key:"phone",label:"Phone number",placeholder:"+27 21 555 0100"},{key:"status",label:"Relationship status",placeholder:"Active"}]}/></main>;
}
