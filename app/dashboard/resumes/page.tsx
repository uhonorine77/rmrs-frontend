"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, FileText, Download, Eye, Trash2, Plus, Calendar, CheckCircle, AlertCircle } from "lucide-react"

// Mock resumes data
const mockResumes = [
  {
    id: "1",
    name: "John_Doe_Resume_2025.pdf",
    size: "245 KB",
    uploadedAt: "2024-01-15",
    isDefault: true,
    applications: 8,
    views: 24,
    status: "active",
  },
  {
    id: "2",
    name: "John_Doe_Technical_Resume.pdf",
    size: "198 KB",
    uploadedAt: "2024-01-10",
    isDefault: false,
    applications: 3,
    views: 12,
    status: "active",
  },
  {
    id: "3",
    name: "John_Doe_Creative_Resume.pdf",
    size: "312 KB",
    uploadedAt: "2023-12-20",
    isDefault: false,
    applications: 1,
    views: 5,
    status: "inactive",
  },
]

export default function ResumesPage() {
  const [resumes, setResumes] = useState(mockResumes)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [showUploadDialog, setShowUploadDialog] = useState(false)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.includes("pdf") && !file.type.includes("doc")) {
      alert("Please upload a PDF or DOC file")
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setShowUploadDialog(false)

          // Add new resume to list
          const newResume = {
            id: Date.now().toString(),
            name: file.name,
            size: `${Math.round(file.size / 1024)} KB`,
            uploadedAt: new Date().toISOString().split("T")[0],
            isDefault: resumes.length === 0,
            applications: 0,
            views: 0,
            status: "active" as const,
          }
          setResumes((prev) => [newResume, ...prev])
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleSetDefault = (resumeId: string) => {
    setResumes((prev) =>
      prev.map((resume) => ({
        ...resume,
        isDefault: resume.id === resumeId,
      })),
    )
  }

  const handleDelete = (resumeId: string) => {
    if (confirm("Are you sure you want to delete this resume?")) {
      setResumes((prev) => prev.filter((resume) => resume.id !== resumeId))
    }
  }

  const handleDownload = (resume: (typeof mockResumes)[0]) => {
    // Mock download
    console.log("Downloading:", resume.name)
  }

  const handlePreview = (resume: (typeof mockResumes)[0]) => {
    // Mock preview
    console.log("Previewing:", resume.name)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Resumes</h1>
          <p className="text-muted-foreground">Manage your resume files and track their performance</p>
        </div>
        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Upload Resume
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Resume</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>Upload PDF or DOC files only. Maximum file size: 5MB</AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="resume-file">Choose File</Label>
                <Input
                  id="resume-file"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                />
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resume Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Resume Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium">Format</h4>
              <p className="text-muted-foreground">Use PDF format for best compatibility across all systems</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">File Name</h4>
              <p className="text-muted-foreground">Use your name in the filename (e.g., John_Doe_Resume.pdf)</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Content</h4>
              <p className="text-muted-foreground">
                Keep it concise, relevant, and tailored to the job you're applying for
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resumes List */}
      <div className="space-y-4">
        {resumes.map((resume) => (
          <Card key={resume.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{resume.name}</h3>
                      {resume.isDefault && (
                        <Badge variant="secondary" className="text-xs">
                          Default
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{resume.size}</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted-foreground">Used in {resume.applications} applications</span>
                      <span className="text-muted-foreground">{resume.views} views</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => handlePreview(resume)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDownload(resume)}>
                    <Download className="h-4 w-4" />
                  </Button>
                  {!resume.isDefault && (
                    <Button variant="outline" size="sm" onClick={() => handleSetDefault(resume.id)}>
                      Set as Default
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(resume.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {resumes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">No resumes uploaded</h3>
                <p className="text-muted-foreground mb-4">Upload your first resume to start applying for jobs</p>
                <Button onClick={() => setShowUploadDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Resume
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
