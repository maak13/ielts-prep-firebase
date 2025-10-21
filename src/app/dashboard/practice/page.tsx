
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Lock } from "lucide-react";
import Link from "next/link";

export default function PracticePage() {
  const demoTests = [
    {
      id: "demo-1",
      title: "IELTS Demo Test 1",
      description: "A full-length IELTS Reading practice test to familiarize you with the test format.",
      isPro: false,
    },
    {
      id: "demo-2",
      title: "IELTS Demo Test 2",
      description: "Another complete IELTS Reading practice test to help you hone your skills.",
      isPro: true,
    },
    {
      id: "demo-3",
      title: "IELTS Demo Test 3",
      description: "Advanced IELTS Reading practice with challenging questions for higher band scores.",
      isPro: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Practice</h1>
      </div>

      <div>
        <h2 className="text-2xl font-semibold font-headline mb-4">Demo Tests</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {demoTests.map((test, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="p-3 bg-primary/10 rounded-lg mb-4">
                        <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    {test.isPro && <Badge variant="outline">PRO</Badge>}
                </div>
                <CardTitle>{test.title}</CardTitle>
                <CardDescription>{test.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                {test.isPro ? (
                  <Button variant="outline" className="w-full" disabled>
                    <Lock className="mr-2 h-4 w-4" />
                    Upgrade to Access
                  </Button>
                ) : (
                  <Button className="w-full" asChild>
                    <Link href={`/dashboard/practice/${test.id}`}>Start Test</Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
