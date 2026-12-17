import { FileQuestion } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import { EmptyBlock } from '@/components/ui/States';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFoundPage({ what = 'page' }: { what?: string }) {
  usePageMeta({ title: 'Page not found', noindex: true });
  return (
    <div className="shell py-10">
      <EmptyBlock icon={FileQuestion} title={`This ${what} could not be found`}>
        <p className="text-muted">It may have been moved or removed.</p>
        <LinkButton to="/products">Browse products</LinkButton>
      </EmptyBlock>
    </div>
  );
}
