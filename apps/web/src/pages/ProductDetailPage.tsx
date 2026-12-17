import { buildWhatsAppUrl, type ProductDetailDto, type ProductSummaryDto } from '@app/shared';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { AvailabilityLabel, PriceBlock, ProductGrid, ProductImage } from '@/components/ProductParts';
import { buttonClass, LinkButton } from '@/components/ui/Button';
import { ErrorBlock } from '@/components/ui/States';
import { catalogueRepository } from '@/services/catalogue.repository';
import type { BusinessProfile } from '@/types/catalogue';
import { usePageMeta } from '@/hooks/usePageMeta';
import NotFoundPage from './NotFoundPage';

type Detail = ProductDetailDto & { related: ProductSummaryDto[]; condition?: string };
export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Detail | null>(null);
  const [business, setBusiness] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all([catalogueRepository.getProductBySlug(slug ?? ''), catalogueRepository.getProducts(), catalogueRepository.getBusinessProfile()])
      .then(([found, all, profile]) => {
        if (!active) return;
        if (!found) { setProduct(null); return; }
        setProduct({ ...found, condition: (found as ProductDetailDto & { condition?: string }).condition, related: all.filter((item) => item.category.slug === found.category.slug && item.slug !== found.slug).slice(0, 4) });
        setBusiness(profile);
      })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'This product could not be loaded'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);
  usePageMeta({ title: product?.name, description: product?.shortDescription, image: product?.images[0]?.url });
  if (loading) return <div className="shell py-12 text-center text-muted">Loading product…</div>;
  if (!product && !error) return <NotFoundPage what="product" />;
  if (error || !product) return <ErrorBlock message={error ?? 'This product could not be loaded'} onRetry={() => window.location.reload()} />;
  const main = product.images[Math.min(selected, product.images.length - 1)];
  const wa = buildWhatsAppUrl(business?.whatsappNumber, `Hello, I would like to enquire about: ${product.name}${product.sku ? ` (SKU ${product.sku})` : ''}. Please share price and availability.`);
  const specs = [['Category', product.category.name], ['SKU', product.sku], ['Brand', product.brand], ['Condition', product.condition]].filter(([, value]) => value) as [string, string][];
  return <>
    <div className="bg-white"><div className="shell py-6 md:py-10"><nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link to="/products" className="hover:underline">Products</Link><span aria-hidden> / </span><Link to={`/products?category=${product.category.slug}`} className="hover:underline">{product.category.name}</Link></nav>
      <div className="grid gap-8 md:grid-cols-2 lg:gap-14"><div><div className="aspect-square overflow-hidden border border-line bg-ground"><ProductImage url={main?.url} alt={main?.alt || product.name} categorySlug={product.category.slug} sizes="(min-width: 768px) 50vw, 100vw" width={900} eager /></div>{product.images.length > 1 && <ul className="mt-3 flex gap-2 overflow-x-auto">{product.images.map((img, index) => <li key={img.id} className="shrink-0"><button type="button" onClick={() => setSelected(index)} aria-label={`Show image ${index + 1}`} aria-current={index === selected} className={`block size-18 overflow-hidden border-2 bg-ground ${index === selected ? 'border-orange-500' : 'border-line'}`}><ProductImage url={img.url} alt="" categorySlug={product.category.slug} sizes="72px" width={150} /></button></li>)}</ul>}</div>
        <div>{product.isFeatured && <p className="mb-2 inline-block bg-navy-800 px-2 py-0.5 text-xs font-semibold text-white">Featured</p>}{product.condition && product.condition !== 'new' && <p className="mb-2 ml-2 inline-block bg-orange-500 px-2 py-0.5 text-xs font-semibold capitalize text-white">{product.condition}</p>}<h1 className="text-4xl md:text-5xl">{product.name}</h1>{product.shortDescription && <p className="mt-3 text-lg text-muted">{product.shortDescription}</p>}<div className="mt-5 border-y border-line py-4"><PriceBlock product={product} large /><div className="mt-2"><AvailabilityLabel value={product.availability} /></div></div><div className="mt-5 flex flex-wrap gap-3"><LinkButton to={`/enquiry?product=${product.slug}`} className="flex-1 px-6 sm:flex-none">Enquire Now</LinkButton>{wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'flex-1 sm:flex-none')} data-testid="product-whatsapp"><MessageCircle className="size-5" aria-hidden />WhatsApp</a>}</div><dl className="mt-6 divide-y divide-line">{specs.map(([key, value]) => <div key={key} className="grid grid-cols-[6rem_1fr] gap-3 py-2"><dt className="text-muted">{key}</dt><dd className="font-medium">{value}</dd></div>)}</dl></div>
      </div></div></div>
    <div className="shell grid gap-10 py-10 md:grid-cols-2">{product.description && <section><h2 className="text-3xl">Description</h2><p className="mt-3 max-w-[65ch] whitespace-pre-line">{product.description}</p></section>}{product.compatibility.length > 0 && <section><h2 className="text-3xl">Compatible with</h2><ul className="mt-3 divide-y divide-line border-y border-line">{product.compatibility.map((item) => <li key={item} className="py-2">{item}</li>)}</ul><p className="mt-3 text-sm text-muted">Not sure about your model? Include it in your enquiry.</p></section>}</div>
    {product.related.length > 0 && <section aria-labelledby="related" className="shell pb-14"><h2 id="related" className="mb-5 text-3xl">Related products</h2><ProductGrid products={product.related} /></section>}
  </>;
}
