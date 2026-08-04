import { motion } from 'framer-motion';
import { Wallet, Receipt, PieChart } from 'lucide-react';
import { CATEGORY_STYLES, type ExpenseCategory } from '@/types/expense';

interface SummaryStatsProps {
  totalSpent: number;
  count: number;
  categoryBreakdown: { category: ExpenseCategory; amount: number }[];
}

export function SummaryStats({
  totalSpent,
  count,
  categoryBreakdown,
}: SummaryStatsProps) {
  const max = categoryBreakdown[0]?.amount ?? 0;

  return (
    <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
          <PieChart className="h-4.5 w-4.5" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold leading-tight text-foreground">
            Overview
          </h2>
          <p className="text-xs text-muted-foreground">
            Where the month's money went.
          </p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-card-border bg-background/60 p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-muted-foreground">
            <Wallet className="h-3.5 w-3.5" />
            <span className="text-[11px] font-semibold uppercase tracking-wide">
              Total
            </span>
          </div>
          <motion.p
            key={totalSpent}
            initial={{ opacity: 0.4, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            data-testid="text-total-spent"
            className="font-mono text-2xl font-semibold tabular-nums text-foreground"
          >
            ${totalSpent.toFixed(2)}
          </motion.p>
        </div>
        <div className="rounded-xl border border-card-border bg-background/60 p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-muted-foreground">
            <Receipt className="h-3.5 w-3.5" />
            <span className="text-[11px] font-semibold uppercase tracking-wide">
              Entries
            </span>
          </div>
          <p
            data-testid="text-expense-count"
            className="font-mono text-2xl font-semibold tabular-nums text-foreground"
          >
            {count}
          </p>
        </div>
      </div>

      {categoryBreakdown.length > 0 ? (
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            By category
          </p>
          <div className="space-y-2.5">
            {categoryBreakdown.map(({ category, amount }) => {
              const style = CATEGORY_STYLES[category];
              const pct = max > 0 ? (amount / max) * 100 : 0;
              return (
                <div
                  key={category}
                  data-testid={`row-category-breakdown-${category.toLowerCase()}`}
                  className="space-y-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-foreground">
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      {category}
                    </span>
                    <span className="font-mono tabular-nums text-muted-foreground">
                      ${amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className={`h-full rounded-full ${style.bar}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Category breakdown will appear once you log an expense.
        </p>
      )}
    </div>
  );
}
