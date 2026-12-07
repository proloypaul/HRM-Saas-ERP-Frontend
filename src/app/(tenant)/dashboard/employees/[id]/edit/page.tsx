import { EditEmployeeClient } from "@/features/employee/components/EditEmployeeClient";

export default function EditEmployeePage({ params }: { params: { id: string } }) {
  return <EditEmployeeClient id={params.id} />;
}
