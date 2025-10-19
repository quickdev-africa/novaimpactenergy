'use client';

import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { ConfigGroupProps } from '@/types/database';
import ConfigOption from './ConfigOption';
import HelpModal from './HelpModal';
import { cn } from '@/lib/utils';

const ConfigGroup: React.FC<ConfigGroupProps> = ({
  group,
  selectedOptions,
  onSelectionChange,
  priceCalculator
}) => {
  const [showHelp, setShowHelp] = useState(false);

  const handleOptionSelect = (optionId: string) => {
    if (group.selection_type === 'radio') {
      // Single selection
      onSelectionChange(group.id, optionId);
    } else {
      // Multiple selection (checkbox)
      const currentSelection = Array.isArray(selectedOptions) ? selectedOptions : [];
      
      if (currentSelection.includes(optionId)) {
        // Remove selection
        const newSelection = currentSelection.filter(id => id !== optionId);
        onSelectionChange(group.id, newSelection);
      } else {
        // Add selection (check max limit)
        if (currentSelection.length < group.max_selections) {
          onSelectionChange(group.id, [...currentSelection, optionId]);
        }
      }
    }
  };

  const isOptionSelected = (optionId: string): boolean => {
    if (group.selection_type === 'radio') {
      return selectedOptions === optionId;
    } else {
      return Array.isArray(selectedOptions) && selectedOptions.includes(optionId);
    }
  };

  const getSelectionCount = (): number => {
    if (group.selection_type === 'radio') {
      return selectedOptions ? 1 : 0;
    } else {
      return Array.isArray(selectedOptions) ? selectedOptions.length : 0;
    }
  };

  const isSelectionValid = (): boolean => {
    const count = getSelectionCount();
    return count >= group.min_selections && count <= group.max_selections;
  };

  const sortedOptions = group.options?.sort((a, b) => a.display_order - b.display_order) || [];

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <h3 className="text-headline text-dark">
              {group.name}
            </h3>
            
            {/* Info Icon */}
            {group.help_text && (
              <button 
                onClick={() => setShowHelp(true)}
                className="text-gray-400 hover:text-accent transition-colors p-1 rounded-lg hover:bg-gray-100"
                aria-label="Learn more"
                title="Learn more"
              >
                <Info size={20} />
              </button>
            )}

            {/* Required Badge */}
            {group.is_required && (
              <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
                Required
              </span>
            )}
          </div>

          {/* Selection Counter */}
          <div className="text-caption text-gray-500">
            {group.selection_type === 'checkbox' && (
              <span>
                {getSelectionCount()} of {group.max_selections} selected
                {group.min_selections > 0 && ` (min ${group.min_selections})`}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        {group.description && (
          <p className="text-body text-gray-600 mb-4">
            {group.description}
          </p>
        )}

        {/* Selection Status */}
        {group.is_required && !isSelectionValid() && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-red-700">
              {group.selection_type === 'radio' 
                ? 'Please select an option'
                : `Please select ${group.min_selections > getSelectionCount() 
                    ? `at least ${group.min_selections}` 
                    : `no more than ${group.max_selections}`} option${group.min_selections !== 1 ? 's' : ''}`
              }
            </p>
          </div>
        )}
      </div>

      {/* Options Grid */}
      <div className={cn(
        'grid gap-4',
        group.display_style === 'tiles' && `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${group.columns_per_row}`,
        group.display_style === 'list' && 'grid-cols-1'
      )}>
        {sortedOptions.map((option) => (
          <ConfigOption
            key={option.id}
            option={option}
            isSelected={isOptionSelected(option.id)}
            onSelect={handleOptionSelect}
            calculatedPrice={priceCalculator(option.id)}
            selectionType={group.selection_type}
          />
        ))}
      </div>

      {/* Help Modal */}
      {group.help_text && (
        <HelpModal 
          isOpen={showHelp}
          onClose={() => setShowHelp(false)}
          title={`About ${group.name}`}
          content={group.help_text}
          videoUrl={group.help_video_url}
        />
      )}
    </div>
  );
};

export default ConfigGroup;