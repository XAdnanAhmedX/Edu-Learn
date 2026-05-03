import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { mockCategories } from '../../data/mockData';
import { Plus, Edit, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';

export function ManageCategories() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Manage Categories</h1>
          <p className="text-gray-600">Organize courses into categories</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>

      {showCreateForm && (
        <Card className="p-6">
          <h2 className="text-xl mb-6">Create New Category</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm mb-2 block">Category Name</label>
              <Input placeholder="e.g., Web Development" />
            </div>
            <div>
              <label className="text-sm mb-2 block">Icon</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                <option>Select an icon</option>
                <option value="Code">Code</option>
                <option value="Briefcase">Briefcase</option>
                <option value="BarChart">Bar Chart</option>
                <option value="Palette">Palette</option>
                <option value="TrendingUp">Trending Up</option>
                <option value="Languages">Languages</option>
              </select>
            </div>
            <div className="flex gap-2">
              <Button>Create Category</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {mockCategories.map((category) => {
          const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
          
          return (
            <Card key={category.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  {IconComponent && <IconComponent className="w-6 h-6 text-blue-600" />}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
              <h3 className="text-xl mb-2">{category.name}</h3>
              <p className="text-sm text-gray-600">{category.courseCount} courses</p>
            </Card>
          );
        })}
      </div>

      <Card className="p-6">
        <h2 className="text-xl mb-4">Category Statistics</h2>
        <div className="space-y-3">
          {mockCategories.map((category) => (
            <div key={category.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span>{category.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-64 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(category.courseCount / 45) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-16 text-right">
                  {category.courseCount} courses
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
