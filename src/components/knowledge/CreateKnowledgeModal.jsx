import { useState } from 'react'
import { CloseIcon, ChevronDownIcon } from '../icons/Icons'
import { vectorStoreOptions, llmEmbeddingOptions } from '../../data/mockData'

function SelectField({ label, options, value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-700 bg-white outline-none focus:border-primary-600 focus:ring-1 focus:ring-primary-600/20 cursor-pointer transition-colors"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          <ChevronDownIcon />
        </span>
      </div>
    </div>
  )
}

function CreateKnowledgeModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    vectorStore: 'qdrant',
    llmEmbeddingModel: 'text-embedding-ada-002',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (field) => (value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.vectorStore) newErrors.vectorStore = 'Vector store is required'
    if (!formData.llmEmbeddingModel) newErrors.llmEmbeddingModel = 'LLM Embedding Model is required'
    return newErrors
  }

  const handleSubmit = () => {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(formData)
  }

  // Close modal on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-start justify-end z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-full max-w-sm h-full shadow-2xl flex flex-col animate-slide-in">
        {/* Modal header */}
        <div className="px-5 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Create New Knowledge Base</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Best for quick answers from documents, websites and text files.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1 rounded transition-colors -mt-0.5 -mr-1"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">
              Name (Cannot be edited later)<span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name')(e.target.value)}
              placeholder="Name"
              className={`border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-gray-400 ${
                errors.name
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-gray-300 focus:border-primary-600 focus:ring-1 focus:ring-primary-600/20'
              }`}
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description')(e.target.value)}
              placeholder="Description"
              rows={3}
              className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none resize-none focus:border-primary-600 focus:ring-1 focus:ring-primary-600/20 transition-colors placeholder:text-gray-400"
            />
          </div>

          {/* Vector Store */}
          <SelectField
            label="Vector Store"
            options={vectorStoreOptions}
            value={formData.vectorStore}
            onChange={handleChange('vectorStore')}
            required
          />
          {errors.vectorStore && <p className="text-xs text-red-500 -mt-3">{errors.vectorStore}</p>}

          {/* LLM Embedding Model */}
          <SelectField
            label="LLM Embedding Model"
            options={llmEmbeddingOptions}
            value={formData.llmEmbeddingModel}
            onChange={handleChange('llmEmbeddingModel')}
            required
          />
          {errors.llmEmbeddingModel && (
            <p className="text-xs text-red-500 -mt-3">{errors.llmEmbeddingModel}</p>
          )}
        </div>

        {/* Modal footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="btn-primary px-6 py-2.5 text-sm rounded-lg"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateKnowledgeModal
