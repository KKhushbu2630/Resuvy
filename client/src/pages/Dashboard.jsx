import { FilePenLineIcon, LoaderCircleIcon, PencilIcon, PlusIcon, TrashIcon, UploadCloud, UploadCloudIcon, XIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../configs/api'
import toast from 'react-hot-toast'
import pdfToText from 'react-pdftotext'

import { useLocation } from 'react-router-dom'

const Dashboard = () => {
  
  const location = useLocation()
const queryParams = new URLSearchParams(location.search)
const type = queryParams.get('type')

  const { user, token } = useSelector(state => state.auth)

  const [allResumes, setAllResumes] = useState([])
  const [showCreateResume, setShowCreateResume] = useState(false)
  const [showUploadResume, setShowUploadResume] = useState(false)
  const [title, setTitle] = useState('')
  const [resume, setResume] = useState(null)
  const [editResumeId, setEditResumeId] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  // Load resumes
  const loadAllResumes = async () => {
    try {
      const { data } = await api.get('/api/users/resumes', {
        headers: { Authorization: token }
      })
      setAllResumes(data.resumes)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  // Create resume
const createResume = async (e) => {
  e.preventDefault()
  try {
    const finalTitle = type ? `${type} resume` : title

    const { data } = await api.post('/api/resumes/create', 
      { title: finalTitle, type },   // 🔥 ADDED TYPE
      {
        headers: { Authorization: token }
      }
    )

    setAllResumes([...allResumes, data.resume])
    setTitle('')
    setShowCreateResume(false)

    navigate(`/app/builder/${data.resume._id}?type=${type}`) 

  } catch (error) {
    toast.error(error?.response?.data?.message || error.message)
  }
}

  // Upload resume
  const uploadResume = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const resumeText = await pdfToText(resume)

      const { data } = await api.post('/api/ai/upload-resume', {
        title,
        resumeText
      }, {
        headers: { Authorization: token }
      })

      setTitle('')
      setResume(null)
      setShowUploadResume(false)

      navigate(`/app/builder/${data.resumeId}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
    setIsLoading(false)
  }

  // Edit title
  const editTitle = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.put('/api/resumes/update', {
        resumeId: editResumeId,
        resumeData: { title }
      }, {
        headers: { Authorization: token }
      })

      setAllResumes(allResumes.map(r =>
        r._id === editResumeId ? { ...r, title } : r
      ))

      setTitle('')
      setEditResumeId('')
      toast.success(data.message)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  // Delete
  const deleteResume = async (id) => {
    if (!window.confirm('Delete this resume?')) return

    try {
      await api.delete(`/api/resumes/delete/${id}`, {
        headers: { Authorization: token }
      })
      setAllResumes(allResumes.filter(r => r._id !== id))
      toast.success("Deleted successfully")
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    loadAllResumes()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070A] via-[#0A0F1C] to-[#0F172A] text-white">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
       <h1 className="text-3xl font-bold mb-8">
  {type ? `${type.toUpperCase()}      - Resume Dashboard` : "Welcome back 👋"}
</h1>

        {/* ACTION CARDS */}
        <div className="flex gap-6 flex-wrap">

          <button
            onClick={() => setShowCreateResume(true)}
            className="w-full sm:w-44 h-48 flex flex-col items-center justify-center rounded-2xl gap-3 bg-[#0D1117] border border-blue-500/20 hover:border-blue-500 hover:shadow-blue-500/20 hover:shadow-xl transition"
          >
            <PlusIcon className="size-10 p-2 bg-blue-600 rounded-full text-white" />
            <p className="text-sm text-blue-400">Start New Resume</p>
          </button>

          <button
            onClick={() => setShowUploadResume(true)}
            className="w-full sm:w-44 h-48 flex flex-col items-center justify-center rounded-2xl gap-3 bg-[#0D1117] border border-blue-500/20 hover:border-blue-500 hover:shadow-blue-500/20 hover:shadow-xl transition"
          >
            <UploadCloudIcon className="size-10 p-2 bg-blue-600 rounded-full text-white" />
            <p className="text-sm text-blue-400">Upload Existing Resume</p>
          </button>

        </div>

        <div className="h-[1px] bg-slate-700 my-10"></div>

        {/* RESUME LIST */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

          {allResumes.map((resume) => (
            <div
              key={resume._id}
              onClick={() => navigate(`/app/builder/${resume._id}`)}
              className="relative p-6 rounded-2xl bg-[#0D1117] border border-slate-700 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition cursor-pointer group"
            >

              <FilePenLineIcon className="text-blue-500 mb-4" />

              <h3 className="text-sm font-semibold">{resume.title}</h3>

              <p className="text-xs text-slate-400 mt-2">
                {new Date(resume.updatedAt).toLocaleDateString()}
              </p>

              <div className="absolute top-2 right-2 hidden group-hover:flex gap-2">
                <TrashIcon
                  onClick={(e) => { e.stopPropagation(); deleteResume(resume._id) }}
                  className="size-5 text-red-400 hover:text-red-600"
                />
                <PencilIcon
                  onClick={(e) => { e.stopPropagation(); setEditResumeId(resume._id); setTitle(resume.title) }}
                  className="size-5 text-blue-400 hover:text-blue-600"
                />
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* CREATE MODAL */}
      {showCreateResume && (
        <form onSubmit={createResume} className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center">
          <div className="bg-[#0D1117] p-6 rounded-xl w-full max-w-sm border border-slate-700">
            <h2 className="text-xl font-bold mb-4">Create Resume</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
              className="w-full p-2 mb-4 bg-transparent border border-slate-600 rounded"
              required
            />

            <button className="w-full py-2 bg-blue-600 rounded hover:bg-blue-700">
              Create
            </button>
          </div>
        </form>
      )}

      {/* UPLOAD MODAL */}
      {showUploadResume && (
        <form onSubmit={uploadResume} className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center">
          <div className="bg-[#0D1117] p-6 rounded-xl w-full max-w-sm border border-slate-700">

            <h2 className="text-xl font-bold mb-4">Upload Resume</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title"
              className="w-full p-2 mb-4 bg-transparent border border-slate-600 rounded"
              required
            />

            <input type="file" onChange={(e) => setResume(e.target.files[0])} />

            <button className="w-full py-2 mt-4 bg-blue-600 rounded hover:bg-blue-700 flex justify-center items-center gap-2">
              {isLoading && <LoaderCircleIcon className="animate-spin size-4" />}
              {isLoading ? "Uploading..." : "Upload"}
            </button>

          </div>
        </form>
      )}

    </div>
  )
}

export default Dashboard
