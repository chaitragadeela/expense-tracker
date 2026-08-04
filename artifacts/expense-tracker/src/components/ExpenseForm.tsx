import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, NotebookPen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { EXPENSE_CATEGORIES, type ExpenseCategory } from '@/types/expense';
import type { NewExpenseInput } from '@/hooks/use-expenses';

const todayIso = () => new Date().toISOString().slice(0, 10);

const formSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Give this expense a title'),
  amount: z.coerce
    .number({ invalid_type_error: 'Enter an amount' })
    .gt(0, 'Amount must be greater than $0'),
  category: z.enum(
    EXPENSE_CATEGORIES as [ExpenseCategory, ...ExpenseCategory[]],
    { required_error: 'Pick a category' },
  ),
  date: z.string().min(1, 'Pick a date'),
});

type FormValues = z.infer<typeof formSchema>;

interface ExpenseFormProps {
  onAdd: (input: NewExpenseInput) => void;
}

export function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [justAdded, setJustAdded] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      amount: '' as unknown as number,
      category: 'Food',
      date: todayIso(),
    },
  });

  function onSubmit(values: FormValues) {
    onAdd({
      title: values.title.trim(),
      amount: values.amount,
      category: values.category,
      date: values.date,
    });
    form.reset({
      title: '',
      amount: '' as unknown as number,
      category: values.category,
      date: values.date,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-card-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
          <NotebookPen className="h-4.5 w-4.5" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold leading-tight text-foreground">
            New entry
          </h2>
          <p className="text-xs text-muted-foreground">
            Log where it went, right as it happens.
          </p>
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          data-testid="form-add-expense"
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Title
                </FormLabel>
                <FormControl>
                  <Input
                    data-testid="input-title"
                    placeholder="Coffee at Fernweh, groceries, train ticket…"
                    className="h-11 border-input bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage data-testid="error-title" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Amount
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                      $
                    </span>
                    <Input
                      data-testid="input-amount"
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      className="h-11 border-input bg-background pl-7 font-mono"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value)}
                    />
                  </div>
                </FormControl>
                <FormMessage data-testid="error-amount" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Category
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger
                      data-testid="select-category"
                      className="h-11 border-input bg-background"
                    >
                      <SelectValue placeholder="Choose category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <SelectItem
                        key={cat}
                        value={cat}
                        data-testid={`option-category-${cat.toLowerCase()}`}
                      >
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage data-testid="error-category" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Date
                </FormLabel>
                <FormControl>
                  <Input
                    data-testid="input-date"
                    type="date"
                    className="h-11 border-input bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage data-testid="error-date" />
              </FormItem>
            )}
          />

          <div className="sm:col-span-2">
            <Button
              type="submit"
              data-testid="button-add-expense"
              className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 sm:w-auto sm:px-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" /> Added to ledger
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" /> Add expense
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
