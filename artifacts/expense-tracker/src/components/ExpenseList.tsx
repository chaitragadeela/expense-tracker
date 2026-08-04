import { AnimatePresence, motion } from 'framer-motion';
import { NotebookText, SearchX } from 'lucide-react';
import { ExpenseCard } from '@/components/ExpenseCard';
import type { Expense } from '@/types/expense';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  hasAnyExpenses: boolean;
}

export function ExpenseList({
  expenses,
  onDelete,
  hasAnyExpenses,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div
        data-testid="empty-state"
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-card-border bg-card/60 px-6 py-16 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          {hasAnyExpenses ? (
            <SearchX className="h-6 w-6" />
          ) : (
            <NotebookText className="h-6 w-6" />
          )}
        </span>
        <div className="space-y-1">
          <p className="font-display text-base font-medium text-foreground">
            {hasAnyExpenses ? 'No matches found' : 'Your ledger is empty'}
          </p>
          <p className="mx-auto max-w-xs text-sm text-muted-foreground">
            {hasAnyExpenses
              ? 'Try a different title or category in your search.'
              : 'Add your first expense above and watch your spending take shape here.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.ul layout className="flex flex-col gap-2.5">
      <AnimatePresence initial={false} mode="popLayout">
        {expenses.map((expense, i) => (
          <motion.div
            key={expense.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i < 12 ? i * 0.035 : 0, duration: 0.28 }}
          >
            <ExpenseCard expense={expense} onDelete={onDelete} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
