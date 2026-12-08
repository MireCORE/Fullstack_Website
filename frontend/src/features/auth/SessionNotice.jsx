import { CircleCheckIcon, ClockIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const NOTICES = {
  expired: { variant: "warning", icon: ClockIcon, title: "Session expired", text: "For your security, please sign in again." },
  idle: { variant: "warning", icon: ClockIcon, title: "Signed out for inactivity", text: "You were away for a while, so we ended your session." },
  "other-tab": { variant: "default", icon: CircleCheckIcon, title: "Signed out", text: "You signed out in another tab." },
  "signed-out": { variant: "success", icon: CircleCheckIcon, title: "You have been signed out", text: "Your session on this device has ended." },
};

export default function SessionNotice({ reason }) {
  const notice = NOTICES[reason];
  if (!notice) return null;
  const Icon = notice.icon;
  return (
    <Alert variant={notice.variant}>
      <Icon />
      <AlertTitle>{notice.title}</AlertTitle>
      <AlertDescription>{notice.text}</AlertDescription>
    </Alert>
  );
}
