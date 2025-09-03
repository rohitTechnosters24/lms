import api from './api'

const pdfApi = {
  // Get all PDFs for a lecture
  getPdfsByLecture: (lectureId) => {
    return api.get('/read/pdfs', { params: { lecture_id: lectureId } })
  },

  // Get specific PDF by ID
  getPdf: (id) => {
    return api.get(`/read/pdfs/${id}`)
  },

  // Upload new PDF
  uploadPdf: (pdfData) => {
    const formData = new FormData()
    formData.append('file', pdfData.file)
    formData.append('name', pdfData.name)
    formData.append('description', pdfData.description)
    formData.append('lecture_id', pdfData.lecture_id)
    
    return api.post('/create/pdf', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // Update PDF metadata
  updatePdf: (id, pdfData) => {
    return api.put(`/update/pdf/${id}`, pdfData)
  },

  // Delete PDF
  deletePdf: (id) => {
    return api.delete(`/delete/pdf/${id}`)
  },

  // Download PDF
  downloadPdf: (id) => {
    return api.get(`/download/pdf/${id}`, {
      responseType: 'blob'
    })
  }
}

export default pdfApi

