import { useState, useEffect } from 'react';
import Container from '../../components/layout/Container';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import SEO from '../../components/common/SEO';
import Input from '../../components/common/Input';
import { ExternalLink, ShoppingBag, Filter, Mail } from 'lucide-react';
import { cn } from '../../services/utils/cn';
import { getPublishedProducts } from '../../services/firebaseProducts';
import { subscribeToNewsletter } from '../../services/firebaseNewsletter';
import { toast } from 'react-toastify';

/**
 * Shop Page Component
 *
 * Shop/merchandise page displaying products with filtering and purchase links.
 *
 * Features:
 * - Introduction section
 * - Product category filters
 * - Grid of product cards
 * - Product images, pricing, and purchase buttons
 * - Responsive layout
 *
 * @example
 * <Route path="/shop" element={<Shop />} />
 */

// Product categories
const PRODUCT_CATEGORIES = [
  { slug: 'all', name: 'All Products' },
  { slug: 'books', name: 'Books' },
  { slug: 'apparel', name: 'Apparel' },
  { slug: 'accessories', name: 'Accessories' },
  { slug: 'digital', name: 'Digital Products' },
];

/**
 * ProductCard Component
 */
const ProductCard = ({ product }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getStockBadge = () => {
    if (product.stock_status === 'out_of_stock') {
      return (
        <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Out of Stock
        </span>
      );
    }
    if (product.stock_status === 'low_stock') {
      return (
        <span className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Low Stock
        </span>
      );
    }
    return null;
  };

  return (
    <Card hover padding="none" shadow="md" className="flex flex-col h-full">
      {/* Product Image */}
      <div className="relative">
        <div className="aspect-square bg-gray-200 overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <ShoppingBag className="w-16 h-16 text-gray-300" />
            </div>
          )}
        </div>
        {getStockBadge()}
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-grow p-6">
        {/* Category */}
        <div className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
          {PRODUCT_CATEGORIES.find((cat) => cat.slug === product.category)?.name ||
            product.category}
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm mb-4 line-clamp-3 flex-grow">
          {product.description}
        </p>

        {/* Price */}
        <div className="text-2xl font-bold text-primary mb-4">
          ${product.price.toFixed(2)}
        </div>

        {/* Purchase Button */}
        <a
          href={product.purchase_url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Button
            variant="primary"
            size="md"
            fullWidth
            disabled={product.stock_status === 'out_of_stock'}
            rightIcon={
              product.stock_status !== 'out_of_stock' ? (
                <ExternalLink className="w-4 h-4" />
              ) : null
            }
          >
            {product.stock_status === 'out_of_stock' ? 'Out of Stock' : 'Shop Now'}
          </Button>
        </a>
      </div>
    </Card>
  );
};

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  // Fetch products from Firebase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedProducts = await getPublishedProducts();
        setProducts(fetchedProducts);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Calculate category counts dynamically
  const getCategoryCount = (categorySlug) => {
    if (categorySlug === 'all') return products.length;
    return products.filter((product) => product.category === categorySlug).length;
  };

  // Filter products by category
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background-secondary py-12 flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background-secondary py-12">
        <Container size="xl">
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-text-secondary mb-4">{error}</p>
            <Button variant="primary" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-secondary py-12">
      {/* SEO Meta Tags */}
      <SEO
        title="Shop"
        description="Discover books, merchandise, and digital products designed to inspire and support your personal growth journey."
        keywords="shop, merchandise, books, apparel, accessories, digital products, personal growth"
        url="/shop"
        type="website"
      />

      <Container size="xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary bg-opacity-10 rounded-full mb-4">
            <ShoppingBag className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Shop
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover books, merchandise, and digital products designed to inspire
            and support your personal growth journey.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-text-secondary" />
            <h2 className="text-lg font-semibold text-text-primary">
              Filter by Category
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {PRODUCT_CATEGORIES.map((category) => {
              const count = getCategoryCount(category.slug);
              return (
                <button
                  key={category.slug}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={cn(
                    'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
                    'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                    selectedCategory === category.slug
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-text-secondary hover:bg-gray-100'
                  )}
                  aria-pressed={selectedCategory === category.slug}
                >
                  {category.name}
                  <span className="ml-1.5 opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-text-secondary mb-4">
              No products found in this category
            </p>
            <Button variant="outline" onClick={() => setSelectedCategory('all')}>
              View All Products
            </Button>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Get Exclusive Offers
          </h2>
          <p className="text-lg text-text-secondary mb-6 max-w-2xl mx-auto">
            Subscribe to my newsletter to receive early access to new products,
            exclusive discounts, and free resources.
          </p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newsletterEmail) return;

              setIsSubscribing(true);
              try {
                await subscribeToNewsletter({
                  email: newsletterEmail,
                  source: 'shop',
                });
                toast.success('Thank you for subscribing!');
                setNewsletterEmail('');
              } catch (error) {
                toast.error(error.message || 'Failed to subscribe. Please try again.');
              } finally {
                setIsSubscribing(false);
              }
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              disabled={isSubscribing}
              leftIcon={<Mail className="w-5 h-5" />}
              required
              className="flex-grow"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={isSubscribing}
              disabled={isSubscribing || !newsletterEmail}
            >
              Subscribe
            </Button>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default Shop;
