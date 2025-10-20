import { IeltsPrepAiLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Upload, Settings, FileText, BarChart2, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-[#1a0000] text-white font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#1a0000]/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <IeltsPrepAiLogo className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold tracking-tight">IELTSPrepAI</span>
            </div>
            <nav className="hidden md:flex md:gap-8 items-center">
              <Link href="#features" className="text-sm font-medium text-gray-300 hover:text-white">Features</Link>
              <Link href="#how-it-works" className="text-sm font-medium text-gray-300 hover:text-white">How It Works</Link>
              <Link href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white">Pricing</Link>
              <Link href="#faq" className="text-sm font-medium text-gray-300 hover:text-white">FAQ</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white">Sign In</Link>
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
        <section className="relative py-20 md:py-32 text-center bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/seed/book/1200/800')"}}>
          <div className="absolute inset-0 bg-[#1a0000]/70"></div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter">
                Turn any text into an <span className="text-primary">IELTS</span> Reading practice test
              </h1>
              <p className="mt-6 text-lg text-gray-300">
                Generate IELTS Reading practice tests from articles, URLs, PDFs, or text. Get instant feedback and track your progress.
              </p>
              <div className="mt-10">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Get Started Free</Link>
                </Button>
              </div>
            </div>
            <div className="mt-20 md:mt-24">
              <p className="text-base text-gray-300">Trusted by thousands of IELTS students worldwide</p>
              <div className="flex justify-center items-center -space-x-2 mt-5">
                <Image src="https://picsum.photos/seed/person1/60/60" alt="User avatar" width={60} height={60} className="rounded-full border-2 border-[#1a0000]" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person2/60/60" alt="User avatar" width={60} height={60} className="rounded-full border-2 border-[#1a0000]" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person3/60/60" alt="User avatar" width={60} height={60} className="rounded-full border-2 border-[#1a0000]" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person4/60/60" alt="User avatar" width={60} height={60} className="rounded-full border-2 border-[#1a0000]" data-ai-hint="person face"/>
                <Image src="https://picsum.photos/seed/person5/60/60" alt="User avatar" width={60} height={60} className="rounded-full border-2 border-[#1a0000]" data-ai-hint="person face"/>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28 bg-[#1f1013]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Everything You Need to Excel</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              Practice with real-world content, get intelligent feedback, and track your journey to your target band score.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50">
                <CardHeader>
                  <div className="bg-red-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline">Multi-Source Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Upload PDFs, DOCX files, paste URLs, or raw text. We handle all formats seamlessly.</p>
                </CardContent>
              </Card>
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50">
                <CardHeader>
                  <div className="bg-red-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline">AI-Powered Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Advanced AI creates authentic IELTS questions with answer citations directly from your content.</p>
                </CardContent>
              </Card>
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50">
                <CardHeader>
                   <div className="bg-red-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <BarChart2 className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold font-headline">Instant Scoring & Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">Get immediate feedback with band estimates, detailed rationales, and performance insights.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              Three simple steps to create personalized IELTS Reading practice.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-16 relative">
               <div className="absolute top-1/2 left-0 w-full h-px bg-red-900/50 -translate-y-1/2 hidden md:block"></div>
               <div className="absolute top-1/2 left-0 w-full h-full -translate-y-1/2 flex justify-around items-center hidden md:flex">
                  <div className="w-1/3 border-t-2 border-dashed border-red-900/50"></div>
                   <div className="w-1/3 border-t-2 border-dashed border-red-900/50"></div>
               </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline">1. Upload Your Content</h3>
                <p className="mt-2 text-gray-400">Paste a URL, upload a PDF or DOCX, or copy-paste any text you want to practice with.</p>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <Settings className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline">2. Configure Your Test</h3>
                <p className="mt-2 text-gray-400">Choose question types, difficulty level, number of questions, and time limits.</p>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-primary/10 border-2 border-primary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold font-headline">3. Practice & Review</h3>
                <p className="mt-2 text-gray-400">Take the test, get instant scoring, and review detailed explanations with answer citations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28 bg-[#1f1013]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Users Say</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              Hear directly from professionals who are mastering IELTS Reading with our platform.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/ethan/48/48" alt="Ethan Bennett" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold">Ethan Bennett</p>
                    <p className="text-sm text-gray-400">Tutor</p>
                  </div>
                </div>
                <p className="text-gray-300">"I was struggling with IELTS Reading until I found this tool. The instant feedback and progress tracking have helped me identify my weaknesses and improve my score significantly. Thank you!"</p>
                <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/olivia/48/48" alt="Olivia Hayes" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold">Olivia Hayes</p>
                    <p className="text-sm text-gray-400">Professional</p>
                  </div>
                </div>
                <p className="text-gray-300">"The accuracy of the question generation is impressive. It's like having a personal IELTS tutor. I've seen a noticeable improvement in my reading skills since using this tool."</p>
                 <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50 p-6">
                 <div className="flex items-center gap-4 mb-4">
                  <Image src="https://picsum.photos/seed/sophia/48/48" alt="Sophia Carter" width={48} height={48} className="rounded-full" data-ai-hint="person face"/>
                  <div>
                    <p className="font-semibold">Sophia Carter</p>
                    <p className="text-sm text-gray-400">Student</p>
                  </div>
                </div>
                <p className="text-gray-300">"This tool has been a game-changer for my IELTS preparation. The ability to generate tests from any text source is incredibly convenient, and the questions are very similar to the actual exam. Highly recommended!"</p>
                 <div className="flex mt-4 text-yellow-400">★★★★★</div>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Simple, Transparent Pricing</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">Choose the plan that fits your preparation needs.</p>
            <div className="grid lg:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
              <Card className="bg-[#2a1a1d]/50 border border-red-900/50 p-8 text-left flex flex-col">
                <h3 className="text-2xl font-bold font-headline">Free</h3>
                <p className="text-gray-400">Perfect for getting started</p>
                <p className="text-5xl font-bold mt-4">$0</p>
                <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>2 practice tests per month</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>All question types</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Basic analytics</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Up to 500 words per document</li>
                </ul>
                <Button variant="outline" className="mt-8 w-full bg-transparent text-white border-white/50 hover:bg-white/10">Start Free</Button>
              </Card>
              
              <Card className="bg-[#2a1a1d] border-2 border-primary p-8 text-left relative flex flex-col">
                <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</div>
                <h3 className="text-2xl font-bold font-headline">Pro</h3>
                <p className="text-gray-400">For serious IELTS preparation</p>
                <p className="text-5xl font-bold mt-4">$13<span className="text-lg font-medium text-gray-400">/month</span></p>
                <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Unlimited practice tests</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>All question types</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Advanced analytics & insights</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Up to 5,000 words per document</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Band score estimation</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Progress tracking</li>
                </ul>
                <Button className="mt-8 w-full">Start Pro</Button>
              </Card>

              <Card className="bg-[#2a1a1d]/50 border border-red-900/50 p-8 text-left flex flex-col">
                <h3 className="text-2xl font-bold font-headline">Team</h3>
                <p className="text-gray-400">For teachers and institutions</p>
                <p className="text-5xl font-bold mt-4">$39<span className="text-lg font-medium text-gray-400">/month</span></p>
                <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Everything in Pro</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>5 student accounts</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Student progress dashboard</li>
                  <li className="flex items-center gap-2"><Check className="text-green-500"/>Unlimited document size</li>
                   <li className="flex items-center gap-2"><Check className="text-green-500"/>Priority support</li>
                   <li className="flex items-center gap-2"><Check className="text-green-500"/>Custom practice sets</li>
                </ul>
                <Button variant="outline" className="mt-8 w-full bg-transparent text-white border-white/50 hover:bg-white/10">Contact Sales</Button>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center">Frequently Asked Questions</h2>
            <p className="mt-4 text-center text-gray-400">Everything you need to know about IELTS Prep Master.</p>
            <Accordion type="single" collapsible className="w-full mt-12">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg">What is IELTSPrepAI?</AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  IELTSPrepAI is an AI-powered platform that helps you practice for the IELTS Reading test. You can generate practice tests from any text source like articles, PDFs, or websites, and get instant feedback with detailed analytics to track your improvement.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg">What question types are supported?</AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  We support a wide range of IELTS Reading question types, including True/False/Not Given, Short-answer Q&A, Fill-in-the-blanks, and Matching tables. We are continuously adding more types.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg">How accurate is the AI scoring?</AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Our AI is trained on a massive dataset of IELTS materials and scoring guidelines. While it provides a very close estimation of your potential band score, it should be used as a tool for improvement rather than an official score. The instant feedback and rationales are designed to help you learn and improve.
                </AccordionContent>
              </AccordionItem>
               <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg">Can I use my own documents?</AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  Yes! The Pro plan allows you to upload your own PDF and DOCX files, paste text directly, or use URLs from web articles to generate your practice tests. This allows you to practice with content that you find interesting or relevant to your studies.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1f1013] border-t border-red-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-400">
           <div className="flex items-center justify-center gap-2">
              <IeltsPrepAiLogo className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold tracking-tight">IELTSPrepAI</span>
            </div>
            <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} IELTSPrepAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
