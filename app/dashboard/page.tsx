"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Briefcase,
  FileText,
  Eye,
  TrendingUp,
  Clock,
  MapPin,
  Building,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"

// Mock data - will be replaced with API calls
const mockStats = {
  totalApplications: 12,
  activeApplications: 8,
  interviews: 3,
  profileViews: 45,
  profileCompleteness: 85,
}

const mockRecentApplications = [
  {
    id: "1",
    jobTitle: "Senior Software Engineer",
    company: "TechCorp Rwanda",
    location: "Kigali, Rwanda",
    appliedAt: "2 days ago",
    status: "Under Review",
    statusColor: "bg-blue-500",
  },
  {
    id: "2",
    jobTitle: "UX Designer",
    company: "Design Studio",
    location: "Remote",
    appliedAt: "1 week ago",
    status: "Interview Scheduled",
    statusColor: "bg-green-500",
  },
  {
    id: "3",
    jobTitle: "Data Analyst",
    company: "Analytics Pro",
    location: "Kigali, Rwanda",
    appliedAt: "2 weeks ago",
    status: "Shortlisted",
    statusColor: "bg-yellow-500",
  },
]

const mockSuggestedJobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "StartupCo",
    location: "Kigali, Rwanda",
    salary: "$45,000 - $60,000",
    matchScore: 95,
  },
  {
    id: "2",
    title: "Full Stack Engineer",
    company: "DevStudio",
    location: "Remote",
    salary: "$55,000 - $75,000",
    matchScore: 88,
  },
  {
    id: "3",
    title: "React Developer",
    company: "TechFlow",
    location: "Kigali, Rwanda",
    salary: "$50,000 - $65,000",
    matchScore: 82,
  },
]

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<"JOBSEEKER" | "JOBPROVIDER">("JOBSEEKER")

  useEffect(() => {
    const role = localStorage.getItem("user_role") as "JOBSEEKER" | "JOBPROVIDER"
    setUserRole(role || "JOBSEEKER")
  }, [])

  if (userRole === "JOBPROVIDER") {
    return <JobProviderDashboard />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back, John!</h1>
        <p className="text-muted-foreground">Here's what's happening with your job search</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                <p className="text-2xl font-bold">{mockStats.totalApplications}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Applications</p>
                <p className="text-2xl font-bold">{mockStats.activeApplications}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Interviews</p>
                <p className="text-2xl font-bold">{mockStats.interviews}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Profile Views</p>
                <p className="text-2xl font-bold">{mockStats.profileViews}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center">
                <Eye className="h-6 w-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Completeness */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Profile Completeness
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Your profile is {mockStats.profileCompleteness}% complete</span>
                <span className="text-sm text-muted-foreground">{mockStats.profileCompleteness}/100</span>
              </div>
              <Progress value={mockStats.profileCompleteness} className="h-2" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                Complete your profile to get better job matches
              </div>
              <Button asChild size="sm">
                <Link href="/dashboard/profile">
                  Complete Profile
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Applications</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/applications">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentApplications.map((application) => (
                  <div
                    key={application.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="space-y-1">
                      <h4 className="font-medium">{application.jobTitle}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building className="h-4 w-4" />
                          {application.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {application.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {application.appliedAt}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${application.statusColor}`} />
                        <span className="text-sm font-medium">{application.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Suggested Jobs */}
          <Card>
            <CardHeader>
              <CardTitle>Suggested Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSuggestedJobs.map((job) => (
                  <div key={job.id} className="p-4 border border-border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{job.title}</h4>
                        <p className="text-xs text-muted-foreground">{job.company}</p>
                        <p className="text-xs text-muted-foreground">{job.location}</p>
                        <p className="text-xs font-medium text-primary">{job.salary}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {job.matchScore}% match
                      </Badge>
                    </div>
                    <Button size="sm" className="w-full" asChild>
                      <Link href={`/jobs/${job.id}`}>View Job</Link>
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                <Link href="/jobs">Browse More Jobs</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" asChild>
                <Link href="/dashboard/resumes">
                  <FileText className="mr-2 h-4 w-4" />
                  Upload Resume
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <Link href="/dashboard/profile">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Update Profile
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <Link href="/jobs">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Search Jobs
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Job Provider Dashboard Component
function JobProviderDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Employer Dashboard</h1>
        <p className="text-muted-foreground">Manage your job postings and candidates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Jobs</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                <p className="text-2xl font-bold">156</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
                <FileText className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">New Applications</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Interviews Scheduled</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Job Provider dashboard features coming soon...</p>
        <Button asChild>
          <Link href="/dashboard/jobs">Manage Jobs</Link>
        </Button>
      </div>
    </div>
  )
}
