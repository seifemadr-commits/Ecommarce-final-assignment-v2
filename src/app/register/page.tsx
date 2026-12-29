import { GuestOnly } from "@/components/Guards";
import Register from "@/views/Register";

export default function Page() {
  return (
    <GuestOnly>
      <Register />
    </GuestOnly>
  );
}
