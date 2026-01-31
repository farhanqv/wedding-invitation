import React, { useState } from 'react'
import { usePageHeader } from '../../../hooks/usePageHeader';
import BackButton from '../../../components/buttons/BackButton';
import ButtonPrimary from '../../../components/buttons/ButtonPrimary';
import { useParams } from 'react-router-dom';

const Gallery = () => {
  const { id: invitationId } = useParams()
  usePageHeader("Edit Invitation - Gallery")

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [files, setFiles] = useState([])

  const handleOpenModal = () => setIsModalOpen(true)
  const handleCloseModal = () => {
    setFiles([])
    setIsModalOpen(false)
  }

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    setFiles(selectedFiles)
  }

  const handleUpload = () => {
    console.log("Uploading for invitation:", invitationId, files)
    // TODO: connect to API for upload
    handleCloseModal()
  }

  return (
    <div className='space-y-4 [@media(min-width:1920px)]:px-64'>
      <BackButton />
      
      <ButtonPrimary onClick={handleOpenModal}>
        Add Photos
      </ButtonPrimary>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-[90%] max-w-lg space-y-4">
            <h2 className="text-xl font-bold">Upload Photos</h2>
            
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm"
            />

            {files.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mt-3">
                {files.map((file, idx) => (
                  <div key={idx} className="relative">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="w-full h-24 object-cover rounded-lg shadow"
                    />
                    <p className="text-xs truncate mt-1 text-center">{file.name}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end space-x-2 pt-4">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <ButtonPrimary onClick={handleUpload}>
                Upload
              </ButtonPrimary>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
