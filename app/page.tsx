import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() {
  return (
    <main className='mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20'>
      <h1 className='mb-8 text-3xl font-bold tracking-tight sm:text-4xl'>коллекция керамики</h1>
      <section aria-label='Товары' className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </section>
      <div className='mt-10 flex justify-center'>
        <button type='button' className='w-full rounded-full bg-blue-950 px-8 py-4 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-200 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-950 sm:w-auto sm:px-16'>
          Смотреть всю коллекцию
        </button>
      </div>
    </main>
  );
}
