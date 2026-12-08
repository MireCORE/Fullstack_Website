import { z } from "zod";

export const transactionFormSchema = z.object({
  type: z.enum(["income", "expense"]),
  title: z.string().trim().min(2, "Enter a description with at least 2 characters.").max(100, "Use 100 characters or fewer."),
  amount: z.coerce.number({ error: "Enter a valid amount." }).positive("Enter an amount greater than zero.").max(1_000_000_000, "That amount is too large.")
    .refine((value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7, "Use no more than two decimal places."),
  category: z.string().min(1, "Choose a category."),
  date: z.string().min(1, "Choose a date."),
});

export const todayLocal = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

// Expenses are stored as negative amounts, income as positive (API contract).
export const toTransactionPayload = ({ type, title, amount, category, date }) => ({
  title: title.trim(),
  amount: type === "expense" ? -Math.abs(amount) : Math.abs(amount),
  type,
  category,
  date: new Date(`${date}T12:00:00`).toISOString(),
});
