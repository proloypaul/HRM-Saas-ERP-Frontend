import { EmployeeDetailClient } from "@/features/employee/components/EmployeeDetailClient";

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  return <EmployeeDetailClient id={params.id} />;
}
