export default function Footer() {
    return (
        <footer className="py-8 border-t border-foreground/10 bg-background text-center">
            <p className="text-foreground/60 text-sm">
                &copy; {new Date().getFullYear()} Shumail Siddique. Shopify Dropshipping Expert.
            </p>
        </footer>
    );
}
