export default function JobCard({ job, onDelete }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
          <p className="text-sm text-slate-500">
            {job.company} · {job.location}
          </p>
        </div>
        <span className="shrink-0 text-xs font-medium px-2 py-1 rounded-full bg-brand-50 text-brand-700">
          {job.type}
        </span>
      </div>
      {job.description && (
        <p className="mt-3 text-sm text-slate-600">{job.description}</p>
      )}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>Posted {job.postedAt}</span>
        {onDelete && (
          <button
            onClick={() => onDelete(job.id)}
            className="text-red-500 hover:text-red-600 font-medium"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
