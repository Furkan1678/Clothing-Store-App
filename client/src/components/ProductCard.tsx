"use Client"

import { ProductType } from "@/types"

const ProductCard=({product}:{product:ProductType}) => {
  return (
    <div className="">
 <div>{product.name}</div>
    <div>{product.description}</div>
    </div>
   
  )
}

export default ProductCard