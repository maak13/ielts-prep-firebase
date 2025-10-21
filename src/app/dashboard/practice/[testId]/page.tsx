
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { demoTest1Data } from '@/lib/demo-tests/demo-test-1-data';
import type { DemoTest } from '@/lib/demo-tests/types';
import { DemoTestArea } from '@/components/demo-test-area';
import { Loader2 } from 'lucide-react';

export default function DemoTestPage() {
  const router = useRouter();
  const params = useParams();
  const testId = params.testId as string;
  const [testData, setTestData] = useState<DemoTest | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (testId) {
      // In a real app, you might fetch this data based on the ID.
      // For now, we only have one demo test.
      if (testId === 'demo-1') {
        setTestData(demoTest1Data);
      } else {
        // Handle case where test is not found
        router.push('/dashboard/practice');
      }
      setIsLoading(false);
    }
  }, [testId, router]);

  if (isLoading || !testData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const handleSubmit = (answers: Record<string, string>, timeTaken: number) => {
    // This is a placeholder for submit logic.
    // You could navigate to a results page here.
    console.log('Test submitted!', { answers, timeTaken });
    alert('Test submitted! Check the console for your answers.');
    router.push('/dashboard/practice');
  };

  return <DemoTestArea testData={testData} onSubmit={handleSubmit} />;
}
