'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';

interface ConfigGroup {
  id: string;
  name: string;
  description: string;
  display_order: number;
  help_text?: string;
  is_required: boolean;
  selection_type: string;
}

export default function ConfigGroupsPage() {
  const [configGroups, setConfigGroups] = useState<ConfigGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingGroup, setEditingGroup] = useState<ConfigGroup | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch configuration groups using direct fetch
  useEffect(() => {
    const fetchConfigGroups = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/admin/config-groups');
        if (response.ok) {
          const data = await response.json();
          setConfigGroups(data);
        }
      } catch (error) {
        console.error('Error fetching config groups:', error);
      }
      setLoading(false);
    };

    fetchConfigGroups();
  }, []);

  // Update help text using API
  const handleUpdateHelpText = async (groupId: string, helpText: string) => {
    try {
      const response = await fetch(`/api/admin/config-groups/${groupId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ help_text: helpText }),
      });

      if (response.ok) {
        // Update local state
        setConfigGroups(prev =>
          prev.map(group =>
            group.id === groupId ? { ...group, help_text: helpText } : group
          )
        );
        setEditingGroup(null);
        setShowModal(false);
        alert('Help text updated successfully!');
      } else {
        alert('Failed to update help text');
      }
    } catch (error) {
      console.error('Error updating help text:', error);
      alert('Failed to update help text');
    }
  };

  // Edit Modal Component
  const EditModal = () => {
    const [helpTextValue, setHelpTextValue] = useState(editingGroup?.help_text || '');

    if (!showModal || !editingGroup) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold text-dark">
              Edit Help Text: {editingGroup.name}
            </h3>
            <button
              onClick={() => setShowModal(false)}
              className="text-gray-500 hover:text-dark text-2xl"
            >
              ×
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Help Text (Markdown supported)
            </label>
            <textarea
              value={helpTextValue}
              onChange={(e) => setHelpTextValue(e.target.value)}
              className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm"
              placeholder="Enter help text using Markdown formatting..."
            />
          </div>

          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-700 mb-2">Markdown Tips:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• **Bold text** for headings</li>
              <li>• • Bullet points for lists</li>
              <li>• **💡 Tips:** for helpful information</li>
              <li>• **⚠️ Warning:** for important notes</li>
            </ul>
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleUpdateHelpText(editingGroup.id, helpTextValue)}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-2">Configuration Groups</h1>
        <p className="text-gray-600">
          Manage help text for product configuration steps
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-dark">
            Configuration Groups ({configGroups.length})
          </h2>
        </div>

        <div className="divide-y divide-gray-200">
          {configGroups.map((group) => (
            <div key={group.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
                      Step {group.display_order}
                    </span>
                    <h3 className="text-lg font-semibold text-dark">
                      {group.name}
                    </h3>
                    {group.is_required && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                        Required
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-3">{group.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Type: {group.selection_type}</span>
                    <span>•</span>
                    <span>
                      Help Text: {group.help_text ? 
                        `${group.help_text.length} characters` : 
                        'No help text'
                      }
                    </span>
                  </div>
                  
                  {group.help_text && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700 line-clamp-2">
                        {group.help_text.substring(0, 150)}
                        {group.help_text.length > 150 && '...'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingGroup(group);
                      setShowModal(true);
                    }}
                  >
                    {group.help_text ? 'Edit Help Text' : 'Add Help Text'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {configGroups.length === 0 && (
          <div className="p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No configuration groups found
            </h3>
            <p className="text-gray-500">
              Configuration groups will appear here once products are added.
            </p>
          </div>
        )}
      </div>

      <EditModal />
    </div>
  );
}