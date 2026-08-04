import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Check, X } from 'lucide-react';
import { CategoryBadge } from '@/components/CategoryBadge';
import { Button } from '@/components/ui/button';
import type { Expense } from '@/types/expense';

interface ExpenseCardProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

function formatDate(iso: string) {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  if (Number.isNaN(d.getTime())) return iso;
  return dateFormatter.format(d);
}

export function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [flash, setFlash] = useState(false);

  function handleDeleteClick() {
    if (!confirming) {
      setConfirming(true);
      window.setTimeout(() => setConfirming(false), 3000);
      return;
    }
    setFlash(true);
    window.setTimeout(() => onDelete(expense.id), 220);
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        backgroundColor: flash
          ? 'hsl(6 65% 96%)'
          : 'hsl(var(--card))',
      }}
      exit={{ opacity: 0, x: -24, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
      data-testid={`card-expense-${expense.id}`}
      className="group flex items-center justify-between gap-4 rounded-xl border border-card-border bg-card px-4 py-3.5 shadow-xs sm:px-5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              data-testid={`text-title-${expense.id}`}
              className="truncate font-display text-[15px] font-medium text-foreground"
            >
              {expense.title}
            </span>
            <CategoryBadge category={expense.category} />
          </div>
          <span
            data-testid={`text-date-${expense.id}`}
            className="text-xs text-muted-foreground"
          >
            {formatDate(expense.date)}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          data-testid={`text-amount-${expense.id}`}
          className="font-mono text-base font-semibold text-foreground tabular-nums"
        >
          ${expense.amount.toFixed(2)}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          {confirming ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="flex items-center gap-1"
            >
              <Button
                type="button"
                size="icon"
                variant="ghost"
                data-testid={`button-confirm-delete-${expense.id}`}
                onClick={handleDeleteClick}
                className="h-8 w-8 rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                aria-label="Confirm delete"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                data-testid={`button-cancel-delete-${expense.id}`}
                onClick={() => setConfirming(false)}
                className="h-8 w-8 rounded-full text-muted-foreground hover:bg-muted"
                aria-label="Cancel delete"
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="delete"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
            >
              <Button
                type="button"
                size="icon"
                variant="ghost"
                data-testid={`button-delete-${expense.id}`}
                onClick={handleDeleteClick}
                className="h-8 w-8 rounded-full text-muted-foreground opacity-70 transition-colors hover:bg-destructive/10 hover:text-destructive hover:opacity-100"
                aria-label="Delete expense"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}
