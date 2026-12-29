import { Protected } from "@/components/Guards";
import Account from "@/views/Account";

export default function Page() {
  return (
    <Protected>
      <Account />
    </Protected>
  );
}
