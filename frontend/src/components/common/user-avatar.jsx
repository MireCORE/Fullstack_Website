import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export function UserAvatar({ user, className }) {
  const label = user?.name || user?.email || "User";
  return (
    <Avatar className={cn(className)}>
      {user?.profilePictureUrl && <AvatarImage src={user.profilePictureUrl} alt={`${label} profile photo`} referrerPolicy="no-referrer" />}
      <AvatarFallback>{initials(label)}</AvatarFallback>
    </Avatar>
  );
}
