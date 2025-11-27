"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    systemName: "EduTrack",
    adminEmail: "admin@edutrack.com",
    supportEmail: "support@edutrack.com",
    maintenanceMode: false,
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">System Settings</h1>
          <p className="text-muted-foreground">Configure system-wide settings</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="systemName" className="text-foreground">
                System Name
              </Label>
              <Input
                id="systemName"
                value={settings.systemName}
                onChange={(e) => setSettings({ ...settings, systemName: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="adminEmail" className="text-foreground">
                Admin Email
              </Label>
              <Input
                id="adminEmail"
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="supportEmail" className="text-foreground">
                Support Email
              </Label>
              <Input
                id="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="maintenance"
                checked={settings.maintenanceMode}
                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                className="rounded border-border"
              />
              <Label htmlFor="maintenance" className="text-foreground cursor-pointer">
                Enable Maintenance Mode
              </Label>
            </div>

            {saved && <p className="text-green-600 text-sm">Settings saved successfully!</p>}

            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Save Settings
            </Button>
          </CardContent>
        </Card>
      </div>  )
}
