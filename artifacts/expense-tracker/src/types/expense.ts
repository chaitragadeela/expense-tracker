export type ExpenseCategory =
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Bills'
  | 'Entertainment'
  | 'Other';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Travel',
  'Shopping',
  'Bills',
  'Entertainment',
  'Other',
];

export const CATEGORY_STYLES: Record<
  ExpenseCategory,
  { text: string; bg: string; border: string; dot: string; bar: string }
> = {
  Food: {
    text: 'text-[hsl(24,78%,32%)]',
    bg: 'bg-[hsl(24,85%,94%)]',
    border: 'border-[hsl(24,60%,80%)]',
    dot: 'bg-[hsl(24,78%,52%)]',
    bar: 'bg-[hsl(24,78%,52%)]',
  },
  Travel: {
    text: 'text-[hsl(205,65%,28%)]',
    bg: 'bg-[hsl(205,70%,93%)]',
    border: 'border-[hsl(205,55%,78%)]',
    dot: 'bg-[hsl(205,65%,48%)]',
    bar: 'bg-[hsl(205,65%,48%)]',
  },
  Shopping: {
    text: 'text-[hsl(335,62%,32%)]',
    bg: 'bg-[hsl(335,70%,94%)]',
    border: 'border-[hsl(335,55%,80%)]',
    dot: 'bg-[hsl(335,62%,55%)]',
    bar: 'bg-[hsl(335,62%,55%)]',
  },
  Bills: {
    text: 'text-[hsl(2,62%,32%)]',
    bg: 'bg-[hsl(2,70%,94%)]',
    border: 'border-[hsl(2,55%,80%)]',
    dot: 'bg-[hsl(2,62%,50%)]',
    bar: 'bg-[hsl(2,62%,50%)]',
  },
  Entertainment: {
    text: 'text-[hsl(268,40%,34%)]',
    bg: 'bg-[hsl(268,50%,95%)]',
    border: 'border-[hsl(268,40%,82%)]',
    dot: 'bg-[hsl(268,40%,56%)]',
    bar: 'bg-[hsl(268,40%,56%)]',
  },
  Other: {
    text: 'text-[hsl(165,8%,32%)]',
    bg: 'bg-[hsl(40,15%,90%)]',
    border: 'border-[hsl(40,10%,78%)]',
    dot: 'bg-[hsl(165,8%,45%)]',
    bar: 'bg-[hsl(165,8%,45%)]',
  },
};
