import Link from "@/components/compat/Link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="font-heading font-bold text-6xl md:text-7xl text-primary mb-4">
          404
        </p>
        <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4">
          Page Not Found
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
          Sorry, the page you are looking for doesn&apos;t exist or has been
          moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl transition-colors duration-300"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
