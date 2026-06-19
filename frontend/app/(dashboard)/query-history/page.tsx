import RoleGuard
  from "@/components/RoleGuard";

import QueryHistoryView
from "@/components/queryhistory/QueryHistoryView";


export default function Page() {

  return (

    <RoleGuard
      allowedRoles={["admin"]}
    >

      <QueryHistoryView />

    </RoleGuard>

  );
}