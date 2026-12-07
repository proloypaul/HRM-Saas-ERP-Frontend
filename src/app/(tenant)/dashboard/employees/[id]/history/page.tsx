import { EmployeeHistoryClient } from "@/features/employee/components/EmployeeHistoryClient";

export default function EmployeeHistoryPage({ params }: { params: { id: string } }) {
  return <EmployeeHistoryClient id={params.id} />;
}
