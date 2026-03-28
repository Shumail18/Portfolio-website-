import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed w-full top-0 z-50 bg-background/80 backdrop-blur-md border-b border-foreground/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    Shumail<span className="text-primary text-2xl leading-none">.</span>
                </Link>
                <a href="#contact" className="hidden md:inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:bg-foreground/90 transition-colors">
                    Hire Me <ArrowRight className="ml-2 h-4 w-4" />
                </a>
            </div>
        </nav>
    );
}
