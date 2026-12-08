import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/auth/useAuth";
import PasswordInput from "./PasswordInput";
import RememberField from "./RememberField";
import SessionNotice from "./SessionNotice";
import { getAuthErrorMessage } from "./auth-errors";
import { signInSchema } from "./schemas";

export default function SignInPage() {
  const { signIn, endReason } = useAuth();
  const location = useLocation();
  const [formError, setFormError] = useState("");
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = async ({ email, password, remember }) => {
    setFormError("");
    try {
      // On success the session changes and <PublicOnlyRoute> redirects to the page the user wanted.
      await signIn({ email: email.trim().toLowerCase(), password, remember });
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-heading text-2xl font-bold tracking-tight">Good to see you again</h1>
        <p className="text-sm text-muted-foreground">Sign in to pick up where you left off.</p>
      </div>

      <SessionNotice reason={endReason} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field>
          <FieldLabel htmlFor="email">Email address</FieldLabel>
          <Input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
          <FieldError id="email-error">{errors.email?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput id="password" autoComplete="current-password" placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "password-error" : undefined} {...register("password")} />
          <FieldError id="password-error">{errors.password?.message}</FieldError>
        </Field>

        <RememberField control={control} />

        {formError && (
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <Button type="submit" className="w-full" loading={isSubmitting}>Sign in</Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link to={PATHS.signUp} state={location.state} className="font-medium text-primary underline-offset-4 hover:underline">Sign up</Link>
      </p>
    </div>
  );
}
