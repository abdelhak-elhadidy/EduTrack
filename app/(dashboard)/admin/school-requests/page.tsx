"use client"

import { useState, useEffect } from "react"
import { SectionHeader } from "@/components/ui/section-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { InfoRow } from "@/components/ui/info-row"
import {
    School,
    MapPin,
    Phone,
    Mail,
    Calendar,
    CheckCircle2,
    XCircle,
    User
} from "lucide-react"
import { toast } from "sonner"
import { systemAdminService } from "@/lib/api/system-admin"
import { SchoolDTO } from "@/lib/api/types"

interface SchoolRequest {
    id: string
    schoolName: string
    address: string
    principalName: string
    email: string
    phone: string
    requestDate: string
    status: "pending" | "approved" | "rejected"
}

export default function SchoolRequestsPage() {
    const [requests, setRequests] = useState<SchoolRequest[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchRequests = async () => {
        try {
            setIsLoading(true)
            const data = await systemAdminService.getPendingSchools()
            // Map API data to UI model
            const mappedRequests: SchoolRequest[] = data.map((school: SchoolDTO) => ({
                id: school.id || "",
                schoolName: school.name || "Unknown School",
                address: [school.addressLocation, school.addressCity, school.addressGovernrate, school.addressCountry].filter(Boolean).join(", ") || "No address provided",
                principalName: "N/A", // Not provided by API currently
                email: school.email || "",
                phone: school.phone || "",
                requestDate: school.createdDate ? new Date(school.createdDate).toLocaleDateString() : new Date().toLocaleDateString(),
                status: (school.status?.toLowerCase() as any) || "pending"
            }))
            setRequests(mappedRequests)
        } catch (error) {
            console.error("Failed to fetch school requests:", error)
            toast.error("Failed to load school requests")
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchRequests()
    }, [])

    const handleApprove = async (id: string) => {
        try {
            await systemAdminService.approveSchool(id)
            setRequests(requests.filter(req => req.id !== id))
            toast.success("School request approved successfully")
        } catch (error) {
            console.error("Failed to approve school:", error)
            toast.error("Failed to approve school request")
        }
    }

    const handleReject = async (id: string) => {
        try {
            await systemAdminService.rejectSchool(id)
            setRequests(requests.filter(req => req.id !== id))
            toast.success("School request rejected")
        } catch (error) {
            console.error("Failed to reject school:", error)
            toast.error("Failed to reject school request")
        }
    }

    const pendingRequests = requests.filter(r => r.status === "pending")
    // Since the API only returns pending schools, history might be empty unless we fetch all schools and filter locally, 
    // but for now let's assume we only show pending ones as per the API call used.
    // If we want history, we'd need to call getAllActiveSchools too or similar.
    const historyRequests = requests.filter(r => r.status !== "pending")

    if (isLoading) {
        return (
            <div className="space-y-8">
                <SectionHeader
                    title="School Requests"
                    description="Review and manage registration requests from new schools"
                />
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <SectionHeader
                title="School Requests"
                description="Review and manage registration requests from new schools"
            />

            <div className="space-y-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    Pending Requests
                    <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">
                        {pendingRequests.length}
                    </span>
                </h3>

                {pendingRequests.length === 0 ? (
                    <Card className="bg-muted/30 border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                            <School className="w-12 h-12 text-muted-foreground/50 mb-4" />
                            <h4 className="text-lg font-medium">No Pending Requests</h4>
                            <p className="text-muted-foreground">All caught up! There are no new school requests to review.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 grid-cols-3 md:grid-cols-2 xl:grid-cols-3">
                        {pendingRequests.map((request) => (
                            <RequestCard
                                key={request.id}
                                request={request}
                                onApprove={() => handleApprove(request.id)}
                                onReject={() => handleReject(request.id)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {historyRequests.length > 0 && (
                <div className="space-y-6 pt-4">
                    <h3 className="text-lg font-semibold text-muted-foreground">Request History</h3>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 opacity-80 hover:opacity-100 transition-opacity">
                        {historyRequests.map((request) => (
                            <RequestCard
                                key={request.id}
                                request={request}
                                readonly
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

function RequestCard({
    request,
    onApprove,
    onReject,
    readonly = false
}: {
    request: SchoolRequest
    onApprove?: () => void
    onReject?: () => void
    readonly?: boolean
}) {
    return (
        <Card className="overflow-hidden transition-smooth hover:shadow-md">
            <CardHeader className="pb-3 bg-muted/30 border-b">
                <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <School className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold leading-tight">
                                {request.schoolName}
                            </CardTitle>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                                <Calendar className="w-3 h-3" />
                                Requested: {request.requestDate}
                            </div>
                        </div>
                    </div>
                    {readonly && (
                        <StatusBadge
                            status={request.status}
                            variant={request.status === "approved" ? "success" : "error"}
                        />
                    )}
                </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
                <div className="space-y-2">
                    <InfoRow
                        label="Principal"
                        value={
                            <div className="flex items-center gap-2">
                                <User className="w-3 h-3 text-muted-foreground" />
                                {request.principalName}
                            </div>
                        }
                    />
                    <InfoRow
                        label="Email"
                        value={
                            <div className="flex items-center gap-2">
                                <Mail className="w-3 h-3 text-muted-foreground" />
                                <span className="truncate max-w-[150px]" title={request.email}>{request.email}</span>
                            </div>
                        }
                    />
                    <InfoRow
                        label="Phone"
                        value={
                            <div className="flex items-center gap-2">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                {request.phone}
                            </div>
                        }
                    />
                    <div className="pt-1">
                        <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> Address
                        </div>
                        <p className="text-sm font-medium leading-snug">{request.address}</p>
                    </div>
                </div>

                {!readonly && (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <Button
                            variant="outline"
                            className="w-full border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={onReject}
                        >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                        </Button>
                        <Button
                            className="w-full bg-green-600 hover:bg-green-700 text-white"
                            onClick={onApprove}
                        >
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Approve
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
