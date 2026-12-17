import { AVAILABILITY_LABELS, discountPercent, formatPrice, type Availability, type ProductSummaryDto } from '@app/shared';
import { Link } from 'react-router';
import { useSettings } from '@/features/settings/SettingsContext';
import { imageSrcSet, imageUrl } from '@/utils/images';
import { ApplianceArt, artForSlug } from './ApplianceArt';

const availabilityStyle: Record<Availability, string> = {
  AVAILABLE: 'text-green-700 before:bg-green-700',
  LIMITED_STOCK: 'text-amber-800 before:bg-amber-800',
  OUT_OF_STOCK: 'text-red-700 before:bg-red-700',
};

export function AvailabilityLabel({ value }: { value: Availability }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium before:size-2 before:rounded-full ${availabilityStyle[value]}`}>
      {AVAILABILITY_LABELS[value]}
    </span>
  );
}

export function PriceBlock({ product, large = false }: { product: Pick<ProductSummaryDto, 'pricingType' | 'sellingPrice' | 'originalPrice'>; large?: boolean }) {
  const { settings } = useSettings();
  const currency = settings?.currencyCode ?? 'INR';
  if (product.pricingType === 'CONTACT_FOR_PRICE' || product.sellingPrice === null) {
    return <p className={`font-display font-semibold text-navy-800 ${large ? 'text-3xl' : 'text-lg'}`}>Contact for Price</p>;
  }
  const off = discountPercent(product.sellingPrice, product.originalPrice);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-display font-bold tabular-nums text-navy-950 ${large ? 'text-4xl' : 'text-xl'}`}>{formatPrice(product.sellingPrice, currency)}</span>
      {off !== null && product.originalPrice !== null && (
        <>
          <s className={`text-muted tabular-nums ${large ? 'text-lg' : 'text-sm'}`}>
            <span className="sr-only">Original price </span>{formatPrice(product.originalPrice, currency)}
          </s>
          <span className={`font-semibold text-orange-600 ${large ? 'text-lg' : 'text-sm'}`}>{off}% off</span>
        </>
      )}
    </p>
  );
}

export function ProductImage({ url, alt, categorySlug, sizes, width = 600, eager = false }: { url?: string | null; alt: string; categorySlug: string; sizes: string; width?: number; eager?: boolean }) {
  if (!url) {
    return (
      <div className="flex size-full items-center justify-center bg-ground text-navy-200" role="img" aria-label={`No photo yet for ${alt}`}>
        <ApplianceArt kind={artForSlug(categorySlug)} className="size-1/2" />
      </div>
    );
  }
  return (
    <img
      src={imageUrl(url, width)} srcSet={imageSrcSet(url, [300, 600, 900])} sizes={sizes} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" className="size-full object-contain"
    />
  );
}

export function ProductCard({ product }: { product: ProductSummaryDto }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-white transition-colors duration-150 hover:border-navy-800" data-testid="product-card">
      <div className="relative aspect-square overflow-hidden bg-ground">
        <div className="size-full transition-transform duration-200 group-hover:scale-[1.03]">
          <ProductImage url={product.image?.url} alt={product.image?.alt || product.name} categorySlug={product.category.slug} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
        </div>
        {product.isFeatured && <span className="absolute left-0 top-2 bg-navy-800 px-2 py-0.5 text-xs font-semibold text-white">Featured</span>}
        {product.condition && product.condition !== 'new' && <span className="absolute right-2 top-2 bg-orange-500 px-2 py-0.5 text-xs font-semibold capitalize text-white">{product.condition}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text-sm text-muted">{product.category.name}</p>
        <h3 className="font-sans text-base font-semibold leading-snug">
          <Link to={`/products/${product.slug}`} className="after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-orange-300">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto space-y-1 pt-2">
          <PriceBlock product={product} />
          <AvailabilityLabel value={product.availability} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: ProductSummaryDto[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
    </ul>
  );
}
