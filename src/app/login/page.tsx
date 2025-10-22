'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { GoogleAuthProvider, signInWithPopup, getAdditionalUserInfo } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth, useFirebase, useFirestore } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { IeltsPrepAiLogo } from '@/components/icons';
import { Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useFirebase();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleGoogleSignIn = async () => {
    if (auth && firestore) {
      const provider = new GoogleAuthProvider();
      try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        const additionalInfo = getAdditionalUserInfo(result);

        if (additionalInfo?.isNewUser) {
          // Create a new user document in Firestore
          const userRef = doc(firestore, 'users', user.uid);
          const creditsResetDate = new Date();
          creditsResetDate.setMonth(creditsResetDate.getMonth() + 1);

          await setDoc(userRef, {
            id: user.uid,
            email: user.email,
            creationDate: serverTimestamp(),
            subscriptionPlan: 'free',
            testCredits: 2, // Free plan starts with 2 credits
            creditsResetDate: creditsResetDate,
          });
        }
        // The useEffect will handle the redirect
      } catch (error) {
        console.error('Error during sign-in:', error);
      }
    }
  };

  const isAuthReady = !isUserLoading && auth;

  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-secondary">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex items-center justify-center">
            <IeltsPrepAiLogo className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline">Welcome to IELTSPrepAI</CardTitle>
          <CardDescription>Sign in to continue to your dashboard</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGoogleSignIn} className="w-full text-lg" size="lg" disabled={!isAuthReady}>
            {!isAuthReady ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2L345 141.4C322.8 122.2 289.2 106.8 248 106.8 163.6 106.8 94.2 175.8 94.2 256s69.4 149.2 153.8 149.2c88.4 0 135.2-68.8 140.2-101.8H248v-85.4h236.2c2.4 12.8 3.8 26.6 3.8 41.2z"></path>
              </svg>
            )}
            Sign In with Google
          </Button>
          <div className="relative">
            <Separator />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center bg-card px-2">
              <span className="bg-card px-2 text-xs uppercase text-muted-foreground">Or</span>
            </div>
          </div>
          <Button variant="outline" className="w-full" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
