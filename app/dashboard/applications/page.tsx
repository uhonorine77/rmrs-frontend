"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Calendar, MapPin, Building, Clock, Eye, ExternalLink } from "lucide-react"
import Link from "next/link"

// Mock applications data
const mockApplications = [
  {
    id: "1",
    jobTitle: "Senior Software Engineer",
    company: "TechCorp Rwanda",
    location: "Kigali, Rwanda",
    appliedAt: "2024-01-15",
    status: "Under Review",
    statusColor: "bg-blue-500",
    salary: "$60,000 - $80,000",
    jobType: "Full-time",
    lastUpdate: "2 days ago",
  },
  {
    id: "2",
    jobTitle: "UX Designer",
    company: "Design Studio",
    location: "Remote",
    appliedAt: "2024-01-10",
    status: "Interview Scheduled",
    statusColor: "bg-green-500",
    salary: "$50,000 - $65,000",
    jobType: "Full-time",
    lastUpdate: "1 week ago",
  },
  {
    id: "3",
    jobTitle: "Data Analyst",
    company: "Analytics Pro",
    location: "Kigali, Rwanda",
    appliedAt: "2024-01-05",
    status: "Shortlisted",
    statusColor: "bg-yellow-500",
    salary: "$40,000 - $50,000",
    jobType: "Contract",
    lastUpdate: "2 weeks ago",
  },
  {
    id: "4",
    jobTitle: "Frontend Developer",
    company: "StartupCo",
    location: "Kigali, Rwanda",
    appliedAt: "2024-01-01",
    status: "Rejected",
    statusColor: "bg-red-500",
    salary: "$45,000 - $60,000",
    jobType: "Full-time",
    lastUpdate: "3 weeks ago",
  },
  {
    id: "5",
    jobTitle: "Project Manager",
    company: "BuildTech",
    location: "Kigali, Rwanda",
    appliedAt: "2023-12-28",
    status: "Applied",
    statusColor: "bg-gray-500",
    salary: "$55,000 - $70,000",
    jobType: "Full-time",
    lastUpdate: "1 month ago",
  },
]

const statusOptions = [
  "All Status",
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Rejected",
  "Hired",
]

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("All Status")
  const [showFilters, setShowFilters] = useState(false)

  const filteredApplications = mockApplications.filter((app) => {
    const matchesSearch =
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.company.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "All Status" || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusStats = () => {
    const stats = mockApplications.reduce(
      (acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return {
      total: mockApplications.length,
      active: (stats["Applied"] || 0) + (stats["Under Review"] || 0) + (stats["Shortlisted"] || 0),
      interviews: stats["Interview Scheduled"] || 0,
      ...stats,
    }
  }

  const stats = getStatusStats()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">My Applications</h1>
        <p className="text-muted-foreground">Track the status of your job applications</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total Applications</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-500">{stats.active}</p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">{stats.interviews}</p>
              <p className="text-sm text-muted-foreground">Interviews</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-500">{stats.Rejected || 0}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search applications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:hidden">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{application.jobTitle}</h3>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${application.statusColor}`} />
                          <Badge variant="secondary" className="text-xs">
                            {application.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Building className="h-4 w-4" />
                          {application.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {application.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Applied {new Date(application.appliedAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <Badge variant="outline">{application.jobType}</Badge>
                        <span className="font-medium text-primary">{application.salary}</span>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Updated {application.lastUpdate}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/jobs/${application.id}`}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Job
                    </Link>
                  </Button>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">No applications found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || statusFilter !== "All Status"
                    ? "Try adjusting your search criteria"
                    : "You haven't applied to any jobs yet"}
                </p>
                <Button asChild>
                  <Link href="/jobs">Browse Jobs</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
