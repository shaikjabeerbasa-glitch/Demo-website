export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-16">
      <h1 className="text-3xl font-semibold mb-6">About Acme</h1>
      <div className="prose prose-sm text-muted-foreground space-y-4">
        <p>
          Acme is a next-generation commerce platform built to showcase the power of modern web
          technologies. Our store is powered by Next.js, Tailwind CSS, and Vercel — delivering
          a blazing-fast, fully dynamic shopping experience.
        </p>
        <p>
          We offer a carefully curated range of apparel, accessories, and stickers for those
          who appreciate thoughtful design and quality craftsmanship.
        </p>
        <p>
          This store is open-source and available as a reference implementation for developers
          building their own e-commerce applications.
        </p>
      </div>
    </div>
  );
}
