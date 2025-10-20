import { IeltsPrepAiLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Upload, Settings, FileText, BarChart2, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <IeltsPrepAiLogo className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold tracking-tight">IELTSPrepAI</span>
            </div>
            <nav className="hidden md:flex md:gap-8 items-center">
              <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground">Features</Link>
              <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground">How It Works</Link>
              <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</Link>
              <Link href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground">FAQ</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">Sign In</Link>
              <Button asChild>
                <Link href="/dashboard">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 text-center bg-gradient-to-br from-red-50 to-white">
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter text-gray-900">
                Turn any text into an <span className="text-primary">IELTS</span> Reading practice test
              </h1>
              <p className="mt-6 text-lg text-gray-600">
                Generate IELTS Reading practice tests from articles, URLs, PDFs, or text. Get instant feedback and track your progress.
              </p>
              <div className="mt-10">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Get Started Free</Link>
                </Button>
              </div>
            </div>
            <div className="mt-20 md:mt-24">
              <p className="text-base text-gray-500">Trusted by thousands of IELTS students worldwide</p>
              <div className="flex justify-center items-center -space-x-4 mt-6">
                <Image src="https://picsum.photos/seed/person1/80/80" alt="User avatar" width={80} height={80} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person2/80/80" alt="User avatar" width={80} height={80} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person3/80/80" alt="User avatar" width={80} height={80} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person4/80/80" alt="User avatar" width={80} height={80} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person5/80/80" alt="User avatar" width={80} height={80} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person face"/>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">Everything You Need to Excel</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Practice with real-world content, get intelligent feedback, and track your journey to your target band score.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
              <Card className="bg-white border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline text-gray-900">Multi-Source Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Upload PDFs, DOCX files, paste URLs, or raw text. We handle all formats seamlessly.</p>
                </CardContent>
              </Card>
              <Card className="bg-white border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline text-gray-900">AI-Powered Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Advanced AI creates authentic IELTS questions with answer citations directly from your content.</p>
                </CardContent>
              </Card>
              <Card className="bg-white border hover:shadow-lg transition-shadow">
                <CardHeader>
                   <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <BarChart2 className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline text-gray-900">Instant Scoring & Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Get immediate feedback with band estimates, detailed rationales, and performance insights.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">How It Works</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Three simple steps to create personalized IELTS Reading practice.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-16 relative">
               <div className="absolute top-8 left-0 w-full h-px bg-gray-200 hidden md:block"></div>
               <div className="absolute top-8 left-0 w-full h-full flex justify-around items-start hidden md:flex">
                  <div className="w-1/3 border-t-2 border-dashed border-gray-300 mt-8"></div>
                  <div className="w-1/3 border-t-2 border-dashed border-gray-300 mt-8"></div>
               </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline text-gray-900">1. Upload Your Content</h3>
                <p className="mt-2 text-gray-600">Paste a URL, upload a PDF or DOCX, or copy-paste any text you want to practice with.</p>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <Settings className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline text-gray-900">2. Configure Your Test</h3>
                <p className="mt-2 text-gray-600">Choose question types, difficulty level, number of questions, and time limits.</p>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline text-gray-900">3. Practice & Review</h3>
                <p className="mt-2 text-gray-600">Take the test, get instant scoring, and review detailed explanations with answer citations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">What Our Users Say</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Hear directly from professionals who are mastering IELTS Reading with our platform.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
              <Card className="bg-white p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/ethan/48/48" alt="Ethan Bennett" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold text-gray-900">Ethan Bennett</p>
                    <p className="text-sm text-gray-500">Tutor</p>
                  </div>
                </div>
                <p className="text-gray-700">"I was struggling with IELTS Reading until I found this tool. The instant feedback and progress tracking have helped me identify my weaknesses and improve my score significantly. Thank you!"</p>
                <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
              <Card className="bg-white p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/olivia/48/48" alt="Olivia Hayes" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold text-gray-900">Olivia Hayes</p>
                    <p className="text-sm text-gray-500">Professional</p>
                  </div>
                </div>
                <p className="text-gray-700">"The accuracy of the question generation is impressive. It's like having a personal IELTS tutor. I've seen a noticeable improvement in my reading skills since using this tool."</p>
                 <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
              <Card className="bg-white p-6">
                 <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/sophia/48/48" alt="Sophia Carter" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold text-gray-900">Sophia Carter</p>
                    <p className="text-sm text-gray-500">Student</p>
                  </div>
                </div>
                <p className="text-gray-700">"This tool has been a game-changer for my IELTS preparation. The ability to generate tests from any text source is incredibly convenient, and the questions are very similar to the actual exam. Highly recommended!"</p>
                 <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">Choose the plan that fits your preparation needs.</p>
            <div className="grid lg:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
              <Card className="p-8 text-left flex flex-col">
                <h3 className="text-2xl font-bold font-headline text-gray-900">Free</h3>
                <p className="text-gray-500">Perfect for getting started</p>
                <p className="text-5xl font-bold mt-4 text-gray-900">$0</p>
                <ul className="mt-8 space-y-4 text-gray-600 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>2 practice tests per month</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>All question types</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Basic analytics</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Up to 500 words per document</li>
                </ul>
                <Button variant="outline" className="mt-8 w-full">Start Free</Button>
              </Card>
              
              <Card className="border-2 border-primary p-8 text-left relative flex flex-col shadow-2xl shadow-primary/20">
                <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</div>
                <h3 className="text-2xl font-bold font-headline text-primary">Pro</h3>
                <p className="text-gray-500">For serious IELTS preparation</p>
                <p className="text-5xl font-bold mt-4 text-gray-900">$13<span className="text-lg font-medium text-gray-400">/month</span></p>
                <ul className="mt-8 space-y-4 text-gray-600 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Unlimited practice tests</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>All question types</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Advanced analytics & insights</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Up to 5,000 words per document</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Band score estimation</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Progress tracking</li>
                </ul>
                <Button className="mt-8 w-full">Start Pro</Button>
              </Card>

              <Card className="p-8 text-left flex flex-col">
                <h3 className="text-2xl font-bold font-headline text-gray-900">Team</h3>
                <p className="text-gray-500">For teachers and institutions</p>
                <p className="text-5xl font-bold mt-4 text-gray-900">$39<span className="text-lg font-medium text-gray-400">/month</span></p>
                <ul className="mt-8 space-y-4 text-gray-600 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Everything in Pro</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>5 student accounts</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Student progress dashboard</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Unlimited document size</li>
                   <li className="flex items-center gap-2"><Check className="text-green-500"/>Priority support</li>
                   <li className="flex items-center gap-2"><Check className="text-green-500"/>Custom practice sets</li>
                </ul>
                <Button variant="outline" className="mt-8 w-full">Contact Sales</Button>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 md:py-28 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-center text-gray-600">Everything you need to know about IELTS Prep Master.</p>
            <Accordion type="single" collapsible className="w-full mt-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg text-gray-900">What is IELTSPrepAI?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  IELTSPrepAI is an AI-powered platform that helps you practice for the IELTS Reading test. You can generate practice tests from any text source like articles, PDFs, or websites, and get instant feedback with detailed analytics to track your improvement.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg text-gray-900">What question types are supported?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  We support a wide range of IELTS Reading question types, including True/False/Not Given, Short-answer Q&A, Fill-in-the-blanks, and Matching tables. We are continuously adding more types.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg text-gray-900">How accurate is the AI scoring?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Our AI is trained on a massive dataset of IELTS materials and scoring guidelines. While it provides a very close estimation of your potential band score, it should be used as a tool for improvement rather than an official score. The instant feedback and rationales are designed to help you learn and improve.
                </AccordionContent>
              </AccordionItem>
               <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg text-gray-900">Can I use my own documents?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Yes! The Pro plan allows you to upload your own PDF and DOCX files, paste text directly, or use URLs from web articles to generate your practice tests. This allows you to practice with content that you find interesting or relevant to your studies.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-500">
           <div className="flex items-center justify-center gap-2">
              <IeltsPrepAiLogo className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold tracking-tight text-gray-900">IELTSPrepAI</span>
            </div>
            <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} IELTSPrepAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
