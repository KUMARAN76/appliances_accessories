import type { CategoryDto, ProductSummaryDto } from '@app/shared';
import { ChevronLeft, ChevronRight, PackageSearch, Search } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router';
import { ProductGrid } from '@/components/ProductParts';
import { Button, LinkButton } from '@/components/ui/Button';
import { controlClass } from '@/components/ui/Field';
import { EmptyBlock, ErrorBlock } from '@/components/ui/States';
import { usePageMeta } from '@/hooks/usePageMeta';
import { catalogueRepository } from '@/services/catalogue.repository';

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const search = params.get('search') ?? '';
  const sort = params.get('sort') ?? 'featured';
  const page = Math.max(1, Number(params.get('page')) || 1);
  const [term, setTerm] = useState(search);
  const [products, setProducts] = useState<ProductSummaryDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { setTerm(search); }, [search]);
  useEffect(() => {
    let active = true;
    Promise.all([catalogueRepository.getProducts(), catalogueRepository.getCategories()])
      .then(([items, groups]) => { if (active) { setProducts(items); setCategories(groups); setError(null); } })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Unable to load products'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const activeCategory = categories.find((item) => item.slug === category);
  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesCategory = !category || product.category.slug === category;
      const matchesSearch = !needle || [product.name, product.brand, product.sku, product.shortDescription, product.category.name].some((value) => value?.toLowerCase().includes(needle));
      return matchesCategory && matchesSearch;
    });
    return result.sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'price_asc') return (a.sellingPrice ?? Number.MAX_SAFE_INTEGER) - (b.sellingPrice ?? Number.MAX_SAFE_INTEGER);
      if (sort === 'price_desc') return (b.sellingPrice ?? -1) - (a.sellingPrice ?? -1);
      if (sort === 'newest') return b.id.localeCompare(a.id);
      return Number(b.isFeatured) - Number(a.isFeatured) || a.name.localeCompare(b.name);
    });
  }, [products, category, search, sort]);
  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  usePageMeta({ title: activeCategory?.name ?? 'Spare parts catalogue', description: activeCategory?.description || 'Browse appliance spare parts and selected home appliances.' });
  const update = (next: Record<string, string>) => {
    const merged = new URLSearchParams(params); merged.delete('page');
    for (const [key, value] of Object.entries(next)) { if (value) merged.set(key, value); else merged.delete(key); }
    setParams(merged);
  };
  const go = (nextPage: number) => { const merged = new URLSearchParams(params); if (nextPage > 1) merged.set('page', String(nextPage)); else merged.delete('page'); setParams(merged); window.scrollTo(0, 0); };
  const onSearch = (event: FormEvent) => { event.preventDefault(); update({ search: term.trim() }); };
  const tab = (active: boolean) => `flex min-h-11 shrink-0 items-center border-b-3 px-3 font-medium whitespace-nowrap ${active ? 'border-orange-500 text-navy-950' : 'border-transparent text-muted hover:text-navy-950'}`;

  return <>
    <div className="border-b border-line bg-white"><div className="shell pt-8">
      <h1 className="text-5xl">{activeCategory?.name ?? 'Spare parts & appliances'}</h1>
      <form role="search" onSubmit={onSearch} className="mt-4 flex max-w-2xl gap-2"><div className="relative flex-1"><Search className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" aria-hidden /><input type="search" value={term} onChange={(event) => setTerm(event.target.value)} maxLength={120} aria-label="Search products" placeholder="Product, part name, brand or model" className={`${controlClass} pl-10`} /></div><Button type="submit" variant="navy">Search</Button></form>
      <nav aria-label="Categories" className="mt-4 -mb-px flex overflow-x-auto"><button type="button" className={tab(!category)} aria-current={!category ? 'true' : undefined} onClick={() => update({ category: '' })}>All products</button>{categories.map((item) => <button type="button" key={item.id} className={tab(category === item.slug)} aria-current={category === item.slug ? 'true' : undefined} onClick={() => update({ category: item.slug })}>{item.name}</button>)}</nav>
    </div></div>
    <div className="shell py-6 md:py-8"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-muted" aria-live="polite">{!loading ? `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}${search ? ` for “${search}”` : ''}` : 'Loading catalogue…'}</p><label className="flex items-center gap-2"><span className="whitespace-nowrap text-muted">Sort by</span><select value={sort} onChange={(event) => update({ sort: event.target.value === 'featured' ? '' : event.target.value })} className={`${controlClass} w-auto`}><option value="featured">Featured</option><option value="newest">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="name">Name</option></select></label></div>
      {loading && <p className="py-12 text-center text-muted">Loading products…</p>}
      {error && <ErrorBlock message={error} onRetry={() => window.location.reload()} />}
      {!loading && !error && visible.length === 0 && <EmptyBlock icon={PackageSearch} title="No products match your search"><p className="text-muted">Try another search or category, or ask us directly about a product.</p><div className="flex flex-wrap justify-center gap-2">{(search || category) && <Button variant="secondary" onClick={() => setParams(new URLSearchParams())}>Clear search and filters</Button>}<LinkButton to="/enquiry">Send enquiry</LinkButton></div></EmptyBlock>}
      {!loading && !error && visible.length > 0 && <ProductGrid products={visible} />}
      {totalPages > 1 && !loading && !error && <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-3"><Button variant="secondary" disabled={page <= 1} onClick={() => go(page - 1)}><ChevronLeft className="size-4" aria-hidden />Previous</Button><span className="tabular-nums">Page {page} of {totalPages}</span><Button variant="secondary" disabled={page >= totalPages} onClick={() => go(page + 1)}>Next<ChevronRight className="size-4" aria-hidden /></Button></nav>}
    </div>
  </>;
}
