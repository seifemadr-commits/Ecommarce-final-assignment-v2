import { GuestOnly } from "@/components/Guards";
import ForgotPassword from "@/views/ForgotPassword";

export default function Page() {
  return (
    <GuestOnly>
      <ForgotPassword />
    </GuestOnly>
  );
}
