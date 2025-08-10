import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProductType, ProductWithDetails } from '../types';
import { productTypeAPI, productAPI } from '../services/api';
import { Utensils, Shirt, Smartphone } from 'lucide-react';

const Catalog: React.FC = () => {
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [products, setProducts] = useState<ProductWithDetails[]>([]);
  const [selectedType, setSelectedType] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [typesData, productsData] = await Promise.all([
          productTypeAPI.getAll(),
          productAPI.getAll()
        ]);
        setProductTypes(typesData);
        setProducts(productsData);
      } catch (err) {
        setError('Failed to load catalog data');
        console.error('Error fetching catalog data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getTypeIcon = (typeName: string) => {
    switch (typeName.toLowerCase()) {
      case 'food':
        return <Utensils className="h-6 w-6" />;
      case 'apparel':
        return <Shirt className="h-6 w-6" />;
      case 'electronics':
        return <Smartphone className="h-6 w-6" />;
      default:
        return <Utensils className="h-6 w-6" />;
    }
  };

  const getTypeColor = (typeName: string) => {
    switch (typeName.toLowerCase()) {
      case 'food':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'apparel':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'electronics':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredProducts = selectedType 
    ? products.filter(product => product.product_type_id === selectedType)
    : products;

  const groupedProducts = productTypes.map(type => ({
    type,
    products: filteredProducts.filter(product => product.product_type_id === type.id)
  })).filter(group => group.products.length > 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-lg mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Catalog</h1>
        <p className="text-lg text-gray-600">Browse our products by category</p>
      </div>

      {/* Type Filter */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => setSelectedType(null)}
          className={`px-6 py-3 rounded-lg border-2 font-medium transition-colors ${
            selectedType === null
              ? 'bg-primary-600 text-white border-primary-600'
              : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
          }`}
        >
          All Products
        </button>
        {productTypes.map(type => (
          <button
            key={type.id}
            onClick={() => setSelectedType(selectedType === type.id ? null : type.id)}
            className={`px-6 py-3 rounded-lg border-2 font-medium transition-colors flex items-center space-x-2 ${
              selectedType === type.id
                ? 'bg-primary-600 text-white border-primary-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
            }`}
          >
            {getTypeIcon(type.name)}
            <span>{type.name}</span>
          </button>
        ))}
      </div>

      {/* Products by Type */}
      {groupedProducts.map(({ type, products }) => (
        <div key={type.id} className="space-y-6">
          <div className="flex items-center space-x-3">
            {getTypeIcon(type.name)}
            <h2 className="text-2xl font-bold text-gray-900">{type.name}</h2>
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(type.name)}`}>
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden group"
              >
                <div className="aspect-square bg-gray-200 overflow-hidden">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Utensils className="h-12 w-12" />
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      {product.variants && product.variants.length > 0 && (
                        <span>
                          From ${Math.min(...product.variants.map(v => v.price)).toFixed(2)}
                        </span>
                      )}
                    </div>
                    {product.add_ons && product.add_ons.length > 0 && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Customizable
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}

      {groupedProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No products found</div>
        </div>
      )}
    </div>
  );
};

export default Catalog; 