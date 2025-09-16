import Image from 'next/image'
import React from 'react'

const ProductCard = ({product} : {product: unknown}) => {
  return (
    <div className='w-[240px] shadow-lg p-2'>
        <div className='relative h-[200px]'>
            <Image src={product.image} fill alt='desc' className='object-contain'/>
        </div>
    </div>
  )
}

export default ProductCard