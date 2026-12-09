import { useRef, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { CameraIcon, CircleAlertIcon, LockIcon, LogOutIcon, MonitorSmartphoneIcon, TimerIcon, UploadIcon } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { UserAvatar } from "@/components/common/user-avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NativeSelect } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/auth/useAuth";
import { env } from "@/config/env";
import { CURRENCIES } from "@/config/currencies";
import { PATHS } from "@/config/paths";
import { useUploadProfilePicture } from "@/hooks/useFinanceMutations";
import { formatDate } from "@/lib/format";
import { usePreferences } from "@/providers/usePreferences";
import { useTheme } from "@/providers/useTheme";

const MAX_PHOTO_SIZE = 4 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function PhotoCard({ user }) {
  const fileRef = useRef(null);
  const uploadMutation = useUploadProfilePicture();
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");

  const reset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const onChoose = (event) => {
    const chosen = event.target.files?.[0];
    if (!chosen) return;
    setError("");
    if (!PHOTO_TYPES.includes(chosen.type)) { reset(); setError("Choose a JPG, PNG, WEBP or GIF image."); return; }
    if (chosen.size > MAX_PHOTO_SIZE) { reset(); setError("Your image must be 4 MB or smaller."); return; }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(chosen);
    setPreviewUrl(URL.createObjectURL(chosen));
  };

  const save = async () => {
    try {
      await uploadMutation.mutateAsync(file);
      reset();
      toast.success("Your profile photo has been updated.");
    } catch (uploadError) {
      setError(uploadError.message || "Unable to upload your photo.");
    }
  };

  return (
    <Card>
      <CardHeader><CardTitle>Profile photo</CardTitle><CardDescription>JPG, PNG, WEBP or GIF, up to 4 MB.</CardDescription></CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          {previewUrl
            ? <img src={previewUrl} alt="Selected profile preview" className="size-20 rounded-full object-cover" />
            : <UserAvatar user={user} className="size-20 text-xl" />}
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <CameraIcon /> {user.profilePictureUrl || file ? "Change photo" : "Choose image"}
            </Button>
            {file && (
              <>
                <Button size="sm" onClick={save} loading={uploadMutation.isPending}><UploadIcon /> Save photo</Button>
                <Button variant="ghost" size="sm" onClick={reset}>Cancel</Button>
              </>
            )}
          </div>
          <input ref={fileRef} type="file" accept={PHOTO_TYPES.join(",")} hidden onChange={onChoose} />
        </div>
        {error && <Alert variant="destructive"><CircleAlertIcon /><AlertDescription>{error}</AlertDescription></Alert>}
      </CardContent>
    </Card>
  );
}

function SessionCard() {
  const { isPersistentSession, tokenExpiresAt, signOutEverywhere } = useAuth();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const revokeAll = async () => {
    setPending(true);
    try {
      await signOutEverywhere();
    } catch (error) {
      setPending(false);
      setConfirmOpen(false);
      toast.error(error.message || "Unable to sign out of all devices.");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Security & sessions</CardTitle>
        <CardDescription>How this learning app manages account sessions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <LockIcon className="mt-0.5 size-4 text-primary" aria-hidden="true" />
            <div className="flex-1"><p className="font-medium">Signed, authenticated access</p><p className="text-muted-foreground">Your session cookie is HttpOnly and signed by the server; API access is checked on every protected request.</p></div>
            <Badge variant="income">Active</Badge>
          </li>
          <li className="flex items-start gap-3">
            <MonitorSmartphoneIcon className="mt-0.5 size-4 text-primary" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-medium">This device</p>
              <p className="text-muted-foreground">
                {isPersistentSession
                  ? "You chose “Keep me signed in”: the browser keeps the session cookie until you sign out or it expires."
                  : "The session cookie is a browser-session cookie and normally ends when you close the browser."}
                {tokenExpiresAt ? ` Session expires ${formatDate(tokenExpiresAt, { dateStyle: "medium", timeStyle: "short" })}.` : ""}
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <TimerIcon className="mt-0.5 size-4 text-primary" aria-hidden="true" />
            <div className="flex-1"><p className="font-medium">Automatic sign-out</p><p className="text-muted-foreground">After {env.idleTimeoutMinutes} minutes without activity you are signed out.</p></div>
          </li>
        </ul>
        <Separator />
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link to={PATHS.logout} className={buttonVariants({ variant: "outline" })}><LogOutIcon /> Sign out</Link>
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>Sign out of all devices</Button>
        </div>
      </CardContent>

      <AlertDialog open={confirmOpen} onOpenChange={(open) => !pending && setConfirmOpen(open)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out of all devices?</AlertDialogTitle>
            <AlertDialogDescription>Every active session on every browser will end immediately, including this one. Use this if you think someone else has access to your account.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={revokeAll} loading={pending}>Sign out everywhere</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

export default function ProfilePage() {
  const { user, isAdmin } = useAuth();
  const { currency, setCurrency } = usePreferences();
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6">
      <PageHeader title="Profile & security" description="Keep your account details current and your session protected." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Personal profile</CardTitle><CardDescription>Your account identity</CardDescription></CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <UserAvatar user={user} className="size-14 text-lg" />
              <div className="min-w-0">
                <p className="truncate font-heading text-lg font-semibold">{user.name}</p>
                <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              </div>
              <Badge variant={isAdmin ? "default" : "secondary"} className="ml-auto">{isAdmin ? "Administrator" : "Personal"}</Badge>
            </div>
            <Separator />
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Full name</dt><dd className="font-medium">{user.name}</dd></div>
              <div><dt className="text-muted-foreground">Member since</dt><dd className="font-medium">{formatDate(user.createdAt)}</dd></div>
            </dl>
          </CardContent>
        </Card>

        <PhotoCard user={user} />
      </div>

      <Card>
        <CardHeader><CardTitle>Display preferences</CardTitle><CardDescription>Saved on this device.</CardDescription></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="pref-currency">Display currency</FieldLabel>
            <NativeSelect id="pref-currency" value={currency} onChange={(event) => { setCurrency(event.target.value); toast.success("Currency preference saved."); }}>
              {CURRENCIES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
            </NativeSelect>
            <FieldDescription>Changes formatting only. Stored amounts are never converted.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="pref-theme">Theme</FieldLabel>
            <NativeSelect id="pref-theme" value={theme} onChange={(event) => setTheme(event.target.value)}>
              <option value="system">Match my system</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </NativeSelect>
          </Field>
        </CardContent>
      </Card>

      <SessionCard />
    </div>
  );
}
