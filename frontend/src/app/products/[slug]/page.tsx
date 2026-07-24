import { notFound } from 'next/navigation';
import MarketingShell from '@/components/layout/MarketingShell';
import { ProductDetailsView } from '@/components/products/ProductDetailsView';
import { getProductBySlug, getRelatedProducts, products } from '@/lib/data/demo';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const product = getProductBySlug(slug);
    return {
      title: product ? `${product.name} | آریو قند` : 'محصول | آریو قند',
      description: product?.shortDescription,
    };
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedProducts(slug);

  return (
    <MarketingShell>
      <ProductDetailsView product={product} related={related} />
    </MarketingShell>
  );
}
