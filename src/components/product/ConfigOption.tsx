'use client';

import React from 'react';
import Image from 'next/image';
import { ConfigOptionProps } from '@/types/database';
import { formatCurrency, cn } from '@/lib/utils';

const ConfigOption: React.FC<ConfigOptionProps> = ({
  option,
  isSelected,
  onSelect,
  calculatedPrice,
  selectionType
}) => {
  const handleClick = () => {
    onSelect(option.id);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(option.id);
    }
  };

  return (
    <div
      className={cn(
        'option-tile',
        isSelected && 'option-tile-selected',
        !option.is_available && 'opacity-50 cursor-not-allowed'
      )}
      onClick={option.is_available ? handleClick : undefined}
      onKeyPress={option.is_available ? handleKeyPress : undefined}
      tabIndex={option.is_available ? 0 : -1}
      role={selectionType === 'checkbox' ? 'checkbox' : 'radio'}
      aria-checked={isSelected}
      aria-disabled={!option.is_available}
    >
      {/* Selection Indicator */}
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          'w-5 h-5 border-2 flex items-center justify-center transition-all duration-200',
          selectionType === 'radio' ? 'rounded-full' : 'rounded',
          isSelected 
            ? 'border-accent bg-accent' 
            : 'border-gray-300 group-hover:border-accent'
        )}>
          {isSelected && (
            <div className={cn(
              'bg-white transition-all duration-200',
              selectionType === 'radio' 
                ? 'w-2 h-2 rounded-full' 
                : 'w-3 h-3 rounded-sm flex items-center justify-center'
            )}>
              {selectionType === 'checkbox' && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M9 1L3.5 6.5L1 4"
                    stroke="#808000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          )}
        </div>
        
        {/* Badges */}
        <div className="flex flex-col items-end gap-1">
          {option.is_popular && (
            <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
              Popular
            </span>
          )}
          {option.is_recommended && (
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
              Recommended
            </span>
          )}
          {option.badge_text && (
            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full font-medium">
              {option.badge_text}
            </span>
          )}
        </div>
      </div>

      {/* Product Image */}
      {option.image_url && (
        <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
          <Image
            src={option.image_url}
            alt={option.name}
            width={200}
            height={200}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Color Swatch (if color option) */}
      {option.color_hex && (
        <div className="mb-4">
          <div
            className="w-12 h-12 rounded-lg border-2 border-gray-200 mx-auto"
            style={{ backgroundColor: option.color_hex }}
          />
        </div>
      )}

      {/* Option Name */}
      <h4 className="font-semibold text-dark mb-2 group-hover:text-accent transition-colors">
        {option.name}
      </h4>

      {/* Description */}
      {option.description && (
        <p className="text-caption text-gray-600 mb-3 line-clamp-2">
          {option.description}
        </p>
      )}

      {/* Specifications */}
      {Object.keys(option.specifications || {}).length > 0 && (
        <div className="mb-3">
          {Object.entries(option.specifications).slice(0, 2).map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm">
              <span className="text-gray-500">{key}:</span>
              <span className="font-medium">{value as string}</span>
            </div>
          ))}
        </div>
      )}

      {/* Price Delta */}
      <div className="mt-auto pt-3 border-t border-gray-100">
        {option.price_delta === 0 ? (
          <span className="text-green-600 font-medium">Included</span>
        ) : option.price_delta > 0 ? (
          <span className="font-semibold text-dark">
            +{formatCurrency(option.price_delta)}
          </span>
        ) : (
          <span className="font-semibold text-green-600">
            {formatCurrency(option.price_delta)}
          </span>
        )}
      </div>

      {/* Availability Status */}
      {!option.is_available && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-700 mb-1">Unavailable</div>
            {option.availability_text && (
              <div className="text-xs text-gray-500">{option.availability_text}</div>
            )}
          </div>
        </div>
      )}

      {/* Stock Status */}
      {option.stock_quantity !== undefined && option.stock_quantity < 5 && option.stock_quantity > 0 && (
        <div className="absolute top-4 left-4">
          <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-medium">
            {option.stock_quantity} left
          </span>
        </div>
      )}
    </div>
  );
};

export default ConfigOption;