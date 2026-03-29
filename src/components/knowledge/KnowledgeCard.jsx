import { DotsIcon } from '../icons/Icons'

function KnowledgeCard({ title, description, createdOn }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col gap-3 card-hover">
      {/* Card header */}
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <button
          type="button"
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors -mt-0.5 -mr-1"
          aria-label="More options"
        >
          <DotsIcon />
        </button>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed flex-1">{description}</p>

      {/* Footer */}
      <div className="pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Created On: <span className="text-gray-500">{createdOn}</span>
        </p>
      </div>
    </div>
  )
}

export default KnowledgeCard
