'use client';

import React from 'react';
import { X } from 'lucide-react';
import { HelpModalProps } from '@/types/database';
import { Button } from '@/components/ui/Button';

const HelpModal: React.FC<HelpModalProps> = ({
  isOpen,
  onClose,
  title,
  content,
  videoUrl
}) => {
  if (!isOpen) return null;

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Modal Card */}
      <div className="modal-content animate-in fade-in-0 zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Title */}
        <h4 className="text-headline text-dark mb-6 pr-12">
          {title}
        </h4>

        {/* Video (if provided) */}
        {videoUrl && (
          <div className="mb-6 aspect-video rounded-xl overflow-hidden bg-gray-100">
            <iframe
              src={videoUrl}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={title}
            />
          </div>
        )}

        {/* Content */}
        <div className="text-body text-gray-700 space-y-4 leading-relaxed mb-8">
          {content.split('\n\n').map((paragraph, index) => (
            <div key={index}>
              {paragraph.split('\n').map((line, lineIndex) => (
                <div key={lineIndex}>
                  {line.startsWith('•') ? (
                    <div className="flex items-start gap-3 ml-4">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0" />
                      <span>{line.substring(1).trim()}</span>
                    </div>
                  ) : line.startsWith('💡') || line.startsWith('⚠️') || line.startsWith('✅') ? (
                    <div className="bg-gray-50 rounded-lg p-4 flex items-start gap-3">
                      <span className="text-lg flex-shrink-0">{line.charAt(0)}</span>
                      <span className="font-medium">{line.substring(2).trim()}</span>
                    </div>
                  ) : (
                    <p className={line.trim() ? '' : 'h-2'}>{line}</p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Action Button */}
        <Button 
          onClick={onClose}
          className="w-full"
          size="lg"
        >
          Got it
        </Button>
      </div>
    </div>
  );
};

export default HelpModal;