import { Suspense } from 'react';
import { SubjectNotesView } from '@/components/SubjectNotesView';

export default function SubjectNotesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <SubjectNotesView />
    </Suspense>
  );
}
