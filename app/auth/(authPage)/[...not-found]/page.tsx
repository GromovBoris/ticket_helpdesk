import { redirect } from "next/navigation";

import { AuthRoute } from "~/app/auth/routes";

export default function Page() {
  return redirect(AuthRoute.notFound);
}
