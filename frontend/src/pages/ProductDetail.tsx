import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductWithDetails, Variant, SelectedAddOn } from '../types';
import { productAPI } from '../services/api';
import { ArrowLeft } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductWithDetails | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<SelectedAddOn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const productData = await productAPI.getById(parseInt(id));
        setProduct(productData);
        
        // Auto-select first variant if available
        if (productData.variants && productData.variants.length > 0) {
          setSelectedVariant(productData.variants[0]);
        }
        
        // Initialize add-ons selection
        if (productData.add_ons) {
          setSelectedAddOns(
            productData.add_ons.map(addOn => ({
              addOn,
              selected: false
            }))
          );
        }
      } catch (err) {
        setError('Failed to load product details');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddOnToggle = (addOnId: number) => {
    setSelectedAddOns(prev => 
      prev.map(item => 
        item.addOn.id === addOnId 
          ? { ...item, selected: !item.selected }
          : item
      )
    );
  };

  const calculateTotalPrice = () => {
    if (!selectedVariant) return 0;
    
    const basePrice = selectedVariant.price;
    const addOnsPrice = selectedAddOns
      .filter(item => item.selected)
      .reduce((sum, item) => sum + item.addOn.price, 0);
    
    return basePrice + addOnsPrice;
  };

  const getAvailableSizes = () => {
    if (!product?.variants) return [];
    return Array.from(new Set(product.variants.map(v => v.size).filter(Boolean)));
  };

  const getAvailableColors = () => {
    if (!product?.variants) return [];
    return Array.from(new Set(product.variants.map(v => v.color).filter(Boolean)));
  };

  const getVariantsBySize = (size: string) => {
    return product?.variants?.filter(v => v.size === size) || [];
  };

  const getVariantsByColor = (color: string) => {
    return product?.variants?.filter(v => v.color === color) || [];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-lg mb-4">{error || 'Product not found'}</div>
        <Link 
          to="/" 
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  const availableSizes = getAvailableSizes();
  const availableColors = getAvailableColors();
  const isFoodProduct = product.product_type?.name.toLowerCase() === 'food';

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <Link 
        to="/" 
        className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Catalog</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0].startsWith('http') ? product.images[0] : `http://localhost:3001${product.images[0]}`}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <span>No image available</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            
            {product.product_type && (
              <div className="inline-flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-gray-700">
                  {product.product_type.name}
                </span>
              </div>
            )}
          </div>

          {/* Variant Selection */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Select Options</h3>
              
              {/* Size Selection */}
              {availableSizes.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map(size => (
                      <button
                        key={size}
                        onClick={() => {
                          if (size) {
                            const variants = getVariantsBySize(size);
                            if (variants.length > 0) {
                              setSelectedVariant(variants[0]);
                            }
                          }
                        }}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                          selectedVariant?.size === size
                            ? 'bg-primary-600 text-white border-primary-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {availableColors.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.map(color => (
                      <button
                        key={color}
                        onClick={() => {
                          if (color) {
                            const variants = getVariantsByColor(color);
                            if (variants.length > 0) {
                              setSelectedVariant(variants[0]);
                            }
                          }
                        }}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                          selectedVariant?.color === color
                            ? 'bg-primary-600 text-white border-primary-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Variant Details */}
              {selectedVariant && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">
                      {selectedVariant.size && `${selectedVariant.size} `}
                      {selectedVariant.color && `${selectedVariant.color} `}
                      Variant
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      ${selectedVariant.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    SKU: {selectedVariant.sku} | Stock: {selectedVariant.stock}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Add-ons Selection (Food items only) */}
          {isFoodProduct && product.add_ons && product.add_ons.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Customize Your Order</h3>
              <div className="space-y-3">
                {selectedAddOns.map(({ addOn, selected }) => (
                  <label
                    key={addOn.id}
                    className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => handleAddOnToggle(addOn.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{addOn.name}</div>
                        {addOn.description && (
                          <div className="text-sm text-gray-600">{addOn.description}</div>
                        )}
                      </div>
                    </div>
                    <div className="text-lg font-semibold text-gray-900">
                      +${addOn.price.toFixed(2)}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Total Price */}
          <div className="border-t pt-6">
            <div className="flex justify-between items-center text-2xl font-bold text-gray-900">
              <span>Total Price:</span>
              <span>${calculateTotalPrice().toFixed(2)}</span>
            </div>
            
            {selectedAddOns.some(item => item.selected) && (
              <div className="text-sm text-gray-600 mt-2">
                Base price: ${selectedVariant?.price.toFixed(2) || '0.00'} + 
                Add-ons: ${selectedAddOns
                  .filter(item => item.selected)
                  .reduce((sum, item) => sum + item.addOn.price, 0)
                  .toFixed(2)}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              disabled={!selectedVariant}
              className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail; 