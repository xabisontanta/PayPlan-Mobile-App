import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { categories } from '@/data/mockData';

export function CategoriesManagerScreen() {
  const { showToast } = useApp();
  const [editMode, setEditMode] = useState(false);

  const handleAddCategory = () => showToast('info', 'Add category modal opened');
  const handleEdit = (id: string) => showToast('info', `Editing category ${id}`);
  const handleDelete = (id: string) => showToast('warning', 'Category deleted');

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader 
        title="Categories" 
        showBack
        rightAction={
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setEditMode(!editMode)} 
              className="text-primary ios-body"
            >
              {editMode ? 'Done' : 'Edit'}
            </button>
            <button 
              onClick={handleAddCategory}
              className="p-2 bg-primary rounded-full"
            >
              <Plus className="w-5 h-5 text-primary-foreground" />
            </button>
          </div>
        }
      />

      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4">
        <div className="glass-card divide-y divide-border">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center gap-3 px-4 py-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                style={{ backgroundColor: `${category.color}20` }}
              >
                {category.icon}
              </div>
              <span className="flex-1 ios-body">{category.name}</span>
              {editMode && (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleEdit(category.id)}
                    className="p-2 text-primary"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(category.id)}
                    className="p-2 text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
