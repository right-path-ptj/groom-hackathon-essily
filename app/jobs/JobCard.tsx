
'use client';

import Link from 'next/link';

interface Job {
  id: number;
  company: string;
  title: string;
  location: string;
  deadline: string;
  experience: string;
  tags: string[];
  isBookmarked: boolean;
  logo: string;
}

interface JobCardProps {
  job: Job;
  onBookmark: () => void;
}

export default function JobCard({ job, onBookmark }: JobCardProps) {
  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysLeft(job.deadline);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img 
            src={job.logo} 
            alt={job.company}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{job.company}</h3>
            <p className="text-sm text-gray-500">{job.location}</p>
          </div>
        </div>
        <button
          onClick={onBookmark}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <i className={`ri-bookmark-${job.isBookmarked ? 'fill' : 'line'} text-lg ${job.isBookmarked ? 'text-blue-600' : 'text-gray-400'}`}></i>
          </div>
        </button>
      </div>

      <Link href={`/jobs/${job.id}`}>
        <h2 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
          {job.title}
        </h2>
      </Link>

      <div className="flex items-center text-sm text-gray-500 mb-4">
        <span>{job.experience}</span>
        <span className="mx-2">•</span>
        <span className={`font-medium ${daysLeft <= 3 ? 'text-red-500' : 'text-gray-700'}`}>
          {daysLeft > 0 ? `D-${daysLeft}` : '마감'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.tags.map((tag, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex space-x-2">
        <Link 
          href={`/jobs/${job.id}`}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm text-center transition-colors whitespace-nowrap"
        >
          상세보기
        </Link>
        <Link 
          href={`/cover-letter/write?jobId=${job.id}`}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm text-center transition-colors whitespace-nowrap"
        >
          자소서 작성
        </Link>
      </div>
    </div>
  );
}
