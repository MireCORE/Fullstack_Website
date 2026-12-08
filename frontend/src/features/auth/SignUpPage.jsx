import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PATHS } from "@/config/paths";
import { useAuth } from "@/auth/useAuth";
import PasswordInput from "./PasswordInput";
import PasswordStrength from "./PasswordStrength";
import RememberField from "./RememberField";
import { getAuthErrorMessage } from "./auth-errors";
import { signUpSchema } from "./schemas";

const SERVER_FIELDS = new Set(["name", "email", "password"]);

export default function SignUpPage() {
  const { signUp } = useAuth();
  const location = useLocation();
  const [formError, setFormError] = useState("");
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", remember: false },
  });

  const passwordValue = useWatch({ control, name: "password" });

  const onSubmit = async ({ name, email, password, remember }) => {
    setFormError("");
    try {
      await signUp({ name: name.trim(), email: email.trim().toLowerCase(), password, remember });
    } catch (error) {
      // Show server-side validation next to the field it belongs to.
      const fieldIssues = (error?.details || []).filter((issue) => SERVER_FIELDS.has(issue.field));
      fieldIssues.forEach((issue) => setError(issue.field, { message: issue.message }));
      if (error?.status === 409) setError("email", { message: "An account with this email already exists." });
      else if (!fieldIssues.length) setFormError(getAuthErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-heading text-2xl font-bold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted-foreground">Bring all your money moments into focus.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input id="name" autoComplete="name" placeholder="Your name" maxLength={60}
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
          <FieldError id="name-error">{errors.name?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email address</FieldLabel>
          <Input id="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
          <FieldError id="email-error">{errors.email?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput id="password" autoComplete="new-password" placeholder="Create a strong password"
            aria-invalid={Boolean(errors.password)} aria-describedby="password-help" {...register("password")} />
          <PasswordStrength password={passwordValue} />
          {errors.password
            ? <FieldError id="password-help">{errors.password.message}</FieldError>
            : <FieldDescription id="password-help">At least 8 characters, with a letter and a number.</FieldDescription>}
        </Field>

        <Field>
          <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
          <PasswordInput id="confirmPassword" autoComplete="new-password" placeholder="Repeat your password"
            aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? "confirm-error" : undefined} {...register("confirmPassword")} />
          <FieldError id="confirm-error">{errors.confirmPassword?.message}</FieldError>
        </Field>

        <RememberField control={control} />

        {formError && (
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <Button type="submit" className="w-full" loading={isSubmitting}>Create account</Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to={PATHS.signIn} state={location.state} className="font-medium text-primary underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
