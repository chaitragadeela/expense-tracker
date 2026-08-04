import { motion } from 'framer-motion';
import { BookOpenText } from 'lucide-react';
import { useExpenses } from '@/hooks/use-expenses';
import { ExpenseForm } from '@/components/ExpenseForm';
import { ExpenseList } from '@/components/ExpenseList';
import { SearchBar } from '@/components/SearchBar';
import { SummaryStats } from '@/components/SummaryStats';

export default function Home() {
  const {
    filteredExpenses,
    search,
    setSearch,
    addExpense,
    deleteExpense,
    totalSpent,
    categoryBreakdown,
    count,
    expenses,
  } = useExpenses();

  return (
    <div className="min-h-[100dvh] w-full bg-background bg-noise">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <BookOpenText className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Ledger &amp; Leaf
              </h1>
              <p className="text-xs text-muted-foreground sm:text-sm">
                A quiet place to track where it all goes.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-card-border bg-card px-5 py-3 shadow-xs">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Total spent
            </p>
            <p
              data-testid="text-header-total"
              className="font-mono text-xl font-semibold tabular-nums text-foreground"
            >
              ${totalSpent.toFixed(2)}
            </p>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <ExpenseForm onAdd={addExpense} />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Recent expenses
              </h2>
              <div className="w-full sm:w-72">
                <SearchBar value={search} onChange={setSearch} />
              </div>
            </div>

            <ExpenseList
              expenses={filteredExpenses}
              onDelete={deleteExpense}
              hasAnyExpenses={expenses.length > 0}
            />
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="lg:sticky lg:top-8"
          >
            <SummaryStats
              totalSpent={totalSpent}
              count={count}
              categoryBreakdown={categoryBreakdown}
            />
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
