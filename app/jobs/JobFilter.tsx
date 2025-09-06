
'use client';

import { useState } from 'react';

interface JobFilterProps {
  onFilterChange: (filters: any) => void;
}

export default function JobFilter({ onFilterChange }: JobFilterProps) {
  const [filters, setFilters] = useState({
    location: '',
    experience: '',
    category: ''
  });

  const locations = ['서울', '판교', '강남', '송파', '수원', '부산', '대구'];
  const experiences = ['신입', '경력 1~3년', '경력 3~5년', '경력 5년+'];
  const categories = ['개발', 'PM/기획', '디자인', '마케팅', '영업', '인사/총무'];

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { location: '', experience: '', category: '' };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">필터</h3>
        <button 
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          초기화
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">지역</h4>
          <div className="space-y-2">
            {locations.map(location => (
              <label key={location} className="flex items-center">
                <input
                  type="radio"
                  name="location"
                  value={location}
                  checked={filters.location === location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">{location}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">경력</h4>
          <div className="space-y-2">
            {experiences.map(experience => (
              <label key={experience} className="flex items-center">
                <input
                  type="radio"
                  name="experience"
                  value={experience}
                  checked={filters.experience === experience}
                  onChange={(e) => handleFilterChange('experience', e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">{experience}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">직무 분야</h4>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={filters.category === category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
