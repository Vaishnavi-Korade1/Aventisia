import { useState } from 'react'
import { SearchIcon, PlusIcon } from '../components/icons/Icons'
import KnowledgeCard from '../components/knowledge/KnowledgeCard'
import Pagination from '../components/knowledge/Pagination'
import CreateKnowledgeModal from '../components/knowledge/CreateKnowledgeModal'
import { knowledgeBaseItems } from '../data/mockData'

function KnowledgeBasePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [items, setItems] = useState(knowledgeBaseItems)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const filtered = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const paginated = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const handleCreateNew = (formData) => {
    const newItem = {
      id: Date.now(),
      title: formData.name,
      description: formData.description || 'No description provided.',
      createdOn: new Date().toLocaleDateString('en-GB').replace(/\//g, '/'),
    }
    setItems((prev) => [newItem, ...prev])
    setIsModalOpen(false)
  }

  const handleRowsPerPageChange = (newSize) => {
    setRowsPerPage(newSize)
    setCurrentPage(1)
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Page header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-xl font-semibold text-brand-dark">Knowledge Base</h1>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-52">
            <SearchIcon className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search..."
              className="bg-transparent text-sm text-gray-600 outline-none w-full placeholder:text-gray-400"
            />
          </div>

          {/* Create new button — this is the primary interactive element */}
          <button
            type="button"
            id="create-new-btn"
            onClick={() => setIsModalOpen(true)}
            className="btn-primary"
          >
            <PlusIcon />
            Create New
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        {paginated.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginated.map((item) => (
              <KnowledgeCard
                key={item.id}
                title={item.title}
                description={item.description}
                createdOn={item.createdOn}
              />
            ))}
          </div>
        ) : (
          <EmptyState hasSearch={searchQuery.length > 0} />
        )}
      </div>

      {/* Pagination footer */}
      <Pagination
        totalRows={filtered.length}
        rowsPerPage={rowsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={handleRowsPerPageChange}
      />

      {/* Create modal */}
      {isModalOpen && (
        <CreateKnowledgeModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateNew}
        />
      )}
    </div>
  )
}

function EmptyState({ hasSearch }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 mb-4 text-gray-200">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="60" height="60" rx="8" stroke="#e5e7eb" strokeWidth="3" />
          <path d="M25 35h30M25 45h20" stroke="#e5e7eb" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <p className="text-gray-400 text-sm">
        {hasSearch ? 'No results found for your search.' : 'No Knowledge Bases Found'}
      </p>
    </div>
  )
}

export default KnowledgeBasePage
