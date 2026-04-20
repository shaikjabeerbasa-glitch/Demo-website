import { notFound } from 'next/navigation';
import { getProductByHandle, getRelatedProducts } from '@/lib/db';
import ProductGallery from '@/components/ProductGallery';
import ProductInfo from '@/components/ProductInfo';
import ProductGrid from '@/components/ProductGrid';

interface Props {
  params: { handle: string };
}

export const revalidate = 60;

export async function generateMetadata({ params }: Props) {
  const product = await getProductByHandle(params.handle);
  if (!product) return { title: 'Not Found' };
  return { title: `${product.title} | Acme Store` };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductByHandle(params.handle);
  if (!product) notFound();

  const related = await getRelatedProducts(product.id, product.category);

  return (
    <div>
      {/* Product detail */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <ProductGallery images={product.images} />
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-10">
            <h2 className="text-xl font-semibold mb-6">Related Products</h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
