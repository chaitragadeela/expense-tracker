import { CATEGORY_STYLES, type ExpenseCategory } from '@/types/expense';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  category: ExpenseCategory;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const style = CATEGORY_STYLES[category];
  return (
    <span
      data-testid={`badge-category-${category.toLowerCase()}`}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide',
        style.bg,
        style.text,
        style.border,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', style.dot)} />
      {category}
    </span>
  );
}
