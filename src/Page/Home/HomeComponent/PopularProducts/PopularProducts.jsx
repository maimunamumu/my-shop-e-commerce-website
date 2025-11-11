
import { useState } from 'react';
import { TbCategory } from 'react-icons/tb';
import { Link } from 'react-router';
import useData from '../../../../hooks/useData';
import SectionHeading from '../../../../Component/SharedComponent/SectionHeading';
import ProductCard from '../../../../Component/SharedComponent/ProductCard/ProductCard';

const PopularProducts = () => {
    const { categories, products } = useData()
    const [categoryId, SetCategoryId] = useState(null)
    const handleCategoryId = (id) => {
        SetCategoryId(id)
    }
    const filterProduct = categoryId ? products.filter(p => p.categoryId == categoryId) : products
    return (
        <div className='container mx-auto px-4 sm:px-8 md:px-12 lg:px-24 pt-24 '>
            <div className='flex flex-wrap justify-between items-center'>
                <SectionHeading heading={"Popular"} colorHeading={"Products"} description={"Shop online for new arrivals and get free shipping!"}></SectionHeading>
                <div className='flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mt-4 md:mt-0'>
                    <div>
                        <p onClick={() => handleCategoryId(null)} className={`cursor-pointer ${!categoryId ? 'text-[#5CAF90] font-bold' : ''}`}>All</p>
                    </div>
                    {
                        categories.map(category => (
                            <div key={category.id}>
                                <p onClick={() => handleCategoryId(category?.id)} className={`cursor-pointer ${categoryId === category.id ? 'text-[#5CAF90] font-bold' : ''}`}>{category?.name}</p>
                            </div>
                        ))
                    }
                </div>
            </div>

            <div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4  mb-4 mt-12'>
                    {filterProduct
                        .sort((a, b) => b.rating - a.rating)
                        .slice(0, 10)
                        .map(product => <ProductCard key={product.id} product={product}></ProductCard>)}
                </div>
            </div>

            <div className='flex justify-center'>
                <Link to="/shop">
                    <div className='flex cursor-pointer justify-center items-center bgp  py-4 px-8 rounded-md w-full sm:w-auto text-white font-semibold gap-3 mt-4'>
                        <p>View All Products</p>
                        <TbCategory />
                    </div>
                </Link>
            </div>
        </div>


    );
};

export default PopularProducts;