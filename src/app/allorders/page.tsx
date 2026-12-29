import { Protected } from "@/components/Guards";
import Orders from "@/views/Orders";

export default function Page() {
  return (
    <Protected>
      <Orders />
    </Protected>
  );
}
