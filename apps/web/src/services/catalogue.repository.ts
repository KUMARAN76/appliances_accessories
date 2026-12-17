import type { CategoryDto, ProductDetailDto, ProductSummaryDto } from '@app/shared';
import type { BusinessProfile, CatalogueCategory, CatalogueProduct } from '@/types/catalogue';

const DATA_ROOT = '/data';
const productFiles = [
  'products/ac-parts.json',
  'products/washing-machine-parts.json',
  'products/refrigerator-parts.json',
  'products/appliances.json',
] as const;

async function readJson<T>(path: string): Promise<T> {
  const response = await fetch(`${DATA_ROOT}/${path}`);
  if (!response.ok) throw new Error(`Unable to load catalogue data: ${path} (${response.status})`);
  return response.json() as Promise<T>;
}

const toCategoryDto = (category: CatalogueCategory): CategoryDto => ({ ...category });
function toSummary(product: CatalogueProduct, categories: CatalogueCategory[]): ProductSummaryDto {
  const category = categories.find((item) => item.id === product.categoryId);
  if (!category) throw new Error(`Product ${product.id} references unknown category ${product.categoryId}`);
  return {
    id: product.id, name: product.name, slug: product.slug, sku: product.sku, brand: product.brand,
    shortDescription: product.shortDescription,
    pricingType: product.pricingType === 'ON_REQUEST' ? 'CONTACT_FOR_PRICE' : 'FIXED_PRICE',
    sellingPrice: product.sellingPrice, originalPrice: product.originalPrice,
    availability: product.availability === 'IN_STOCK' ? 'AVAILABLE' : product.availability === 'OUT_OF_STOCK' || product.availability === 'DISCONTINUED' ? 'OUT_OF_STOCK' : 'LIMITED_STOCK',
    isFeatured: product.isFeatured, condition: product.condition,
    category: { id: category.id, name: category.name, slug: category.slug },
    image: product.images[0] ? { id: `${product.id}-image-1`, url: product.images[0].url, publicId: '', alt: product.images[0].alt, width: null, height: null } : null,
  };
}

export const catalogueRepository = {
  async getCategories(): Promise<CategoryDto[]> {
    const categories = await readJson<CatalogueCategory[]>('categories.json');
    return categories.filter((category) => category.isActive).sort((a, b) => a.displayOrder - b.displayOrder).map(toCategoryDto);
  },
  getBusinessProfile: () => readJson<BusinessProfile>('business.json'),
  getServices: () => readJson<unknown[]>('services.json'),
  async getProducts(): Promise<ProductSummaryDto[]> {
    const [collections, categories] = await Promise.all([
      Promise.all(productFiles.map((file) => readJson<CatalogueProduct[]>(file))),
      readJson<CatalogueCategory[]>('categories.json'),
    ]);
    return collections.flat().map((product) => toSummary(product, categories));
  },
  async getProductBySlug(slug: string): Promise<ProductDetailDto | undefined> {
    const [collections, categories] = await Promise.all([
      Promise.all(productFiles.map((file) => readJson<CatalogueProduct[]>(file))),
      readJson<CatalogueCategory[]>('categories.json'),
    ]);
    const product = collections.flat().find((item) => item.slug === slug);
    if (!product) return undefined;
    const summary = toSummary(product, categories);
    return {
      ...summary,
      description: product.description,
      compatibility: product.compatibility,
      images: product.images.map((image, index) => ({ id: `${product.id}-image-${index + 1}`, url: image.url, publicId: '', alt: image.alt, width: null, height: null })),
    };
  },
};
