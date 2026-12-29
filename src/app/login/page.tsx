import { GuestOnly } from "@/components/Guards";
import Login from "@/views/Login";

export default function Page() {
  return (
    <GuestOnly>
      <Login />
    </GuestOnly>
  );
}
