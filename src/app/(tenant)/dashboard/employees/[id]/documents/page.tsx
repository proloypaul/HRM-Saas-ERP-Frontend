import { EmployeeDocumentsClient } from "@/features/employee/components/EmployeeDocumentsClient";

export default function EmployeeDocumentsPage({ params }: { params: { id: string } }) {
  return <EmployeeDocumentsClient id={params.id} />;
}
