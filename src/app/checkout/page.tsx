import { Protected } from "@/components/Guards";
import Checkout from "@/views/Checkout";

export default function Page() {
  return (
    <Protected>
      <Checkout />
    </Protected>
  );
}
