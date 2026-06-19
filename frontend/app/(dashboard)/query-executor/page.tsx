import RoleGuard
  from "@/components/RoleGuard";

import QueryExecutorView from "@/components/queryexecutor/QueryExecutorView";

export default function Page() {

  return (

    <RoleGuard
      allowedRoles={["admin"]}
    >

      <QueryExecutorView />

    </RoleGuard>

  );
}