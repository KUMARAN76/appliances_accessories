import { Link, useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';
import { ProductImage } from '@/components/ProductParts';
import { LoadingBlock } from '@/components/ui/States';
import { EnquiryForm } from '@/features/EnquiryForm';
import { catalogueRepository } from '@/services/catalogue.repository';
import type { ProductDetailDto } from '@app/shared';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function EnquiryPage() {
  const [params] = useSearchParams();
  const slug = params.get('product');
  const serviceSlug = params.get('service');
  const [product, setProduct] = useState<ProductDetailDto | null>(null);
  const [service, setService] = useState<{ name: string; summary?: string } | null>(null);
  const [loading, setLoading] = useState(Boolean(slug || serviceSlug));
  useEffect(() => {
    let active = true;
    Promise.all([
      slug ? catalogueRepository.getProductBySlug(slug) : Promise.resolve(undefined),
      serviceSlug ? catalogueRepository.getServices() : Promise.resolve([]),
    ]).then(([found, services]) => {
      if (!active) return;
      setProduct(found ?? null);
      const match = (services as { slug?: string; name: string; summary?: string }[]).find((item) => item.slug === serviceSlug);
      setService(match ? { name: match.name, summary: match.summary } : null);
    }).catch(() => { if (active) { setProduct(null); setService(null); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug, serviceSlug]);
  usePageMeta({ title: product ? `Enquire about ${product.name}` : 'Send an enquiry', noindex: true });

  return (
    <div className="shell max-w-4xl py-8 md:py-12">
      <h1 className="text-5xl">{slug ? 'Enquire about this product' : service ? 'Enquire about this service' : 'Send an enquiry'}</h1>
      <p className="mt-2 mb-6 text-muted">Leave your details and choose WhatsApp or email to send your enquiry. Fields marked * are required.</p>
      {loading ? <LoadingBlock /> : <>
        {slug && !product && <p role="alert" className="mb-6 border-l-4 border-orange-500 bg-white p-4">That product could not be found. You can still send a general enquiry below, or <Link to="/products" className="font-medium underline">browse products</Link>.</p>}
        {product && <div className="mb-6 grid grid-cols-[5rem_1fr] items-center gap-4 border border-line bg-white p-3 sm:grid-cols-[6rem_1fr]" data-testid="enquiry-product">
          <div className="aspect-square overflow-hidden bg-ground"><ProductImage url={product.images[0]?.url} alt="" categorySlug={product.category.slug} sizes="96px" width={200} eager /></div>
          <div><p className="text-sm text-muted">{product.category.name}{product.sku ? `, SKU ${product.sku}` : ''}</p><p className="font-semibold">{product.name}</p></div>
        </div>}
        {service && <div className="mb-6 border-l-4 border-orange-500 bg-white p-4"><p className="font-semibold">{service.name}</p>{service.summary && <p className="text-muted">{service.summary}</p>}</div>}
        <div className="relative border border-line bg-white p-4 md:p-6"><EnquiryForm productName={product?.name} productCategory={product?.category.name} serviceName={service?.name} showQuantity={!service} /></div>
      </>}
    </div>
  );
}
