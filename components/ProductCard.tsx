import Image from 'next/image';
import type { Product } from '@/data/products';

interface ProductCardProps extends Product {}

export default function ProductCard({ image, title, description, price }: ProductCardProps) {
  return (
    <article className='flex w-full flex-col rounded-3xl bg-white p-4 shadow-sm'>
      <div className='aspect-square overflow-hidden rounded-2xl bg-slate-100'>
        <Image
          src={image}
          alt={title}
          width={512}
          height={512}
          sizes='(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
          className='h-full w-full object-contain'
        />
      </div>
      <h2 className='mt-4 text-xl font-bold leading-tight text-slate-900'>{title}</h2>
      <p className='mt-2 flex-1 text-sm leading-relaxed text-gray-600'>{description}</p>
      <div className='mt-3 flex flex-col items-start'>
        <p className='text-sm text-gray-600'>{price} ₽</p>
        <button type='button' className='mt-4 rounded-full bg-blue-950 px-6 py-2.5 text-xs text-white transition-colors duration-200 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-950'>
          в корзину
        </button>
      </div>
    </article>
  );
}
