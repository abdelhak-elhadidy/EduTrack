"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

interface BusLocation {
  busNumber: string
  driver: string
  currentLocation: string
  latitude: number
  longitude: number
  speed: number
  estimatedArrival: string
  status: "on-route" | "delayed" | "arrived"
  childrenOnBoard: number
  nextStop: string
  distanceToHome: number
}

export default function BusTrackingPage() {
  const [selectedBus, setSelectedBus] = useState<BusLocation>({
    busNumber: "BUS-101",
    driver: "Mr. Ahmed Khan",
    currentLocation: "Main Street, Near City Center",
    latitude: 40.7128,
    longitude: -74.006,
    speed: 45,
    estimatedArrival: "3:45 PM",
    status: "on-route",
    childrenOnBoard: 28,
    nextStop: "Park Avenue",
    distanceToHome: 2.5,
  })

  const buses: BusLocation[] = [
    {
      busNumber: "BUS-101",
      driver: "Mr. Ahmed Khan",
      currentLocation: "Main Street, Near City Center",
      latitude: 40.7128,
      longitude: -74.006,
      speed: 45,
      estimatedArrival: "3:45 PM",
      status: "on-route",
      childrenOnBoard: 28,
      nextStop: "Park Avenue",
      distanceToHome: 2.5,
    },
    {
      busNumber: "BUS-102",
      driver: "Ms. Fatima Ali",
      currentLocation: "Park Avenue",
      latitude: 40.7614,
      longitude: -73.9776,
      speed: 35,
      estimatedArrival: "4:00 PM",
      status: "on-route",
      childrenOnBoard: 32,
      nextStop: "Central Park",
      distanceToHome: 3.2,
    },
    {
      busNumber: "BUS-103",
      driver: "Mr. Hassan Ibrahim",
      currentLocation: "School Premises",
      latitude: 40.7489,
      longitude: -73.968,
      speed: 0,
      estimatedArrival: "Arrived",
      status: "arrived",
      childrenOnBoard: 0,
      nextStop: "N/A",
      distanceToHome: 0,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-route":
        return "bg-blue-500/20 text-blue-700 border-blue-500"
      case "delayed":
        return "bg-red-500/20 text-red-700 border-red-500"
      case "arrived":
        return "bg-green-500/20 text-green-700 border-green-500"
      default:
        return "bg-gray-500/20 text-gray-700 border-gray-500"
    }
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Real-Time Bus Tracking</h1>
          <p className="text-muted-foreground">Track your child's school bus location and estimated arrival time</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {buses.map((bus) => (
            <Card
              key={bus.busNumber}
              className={`border-2 cursor-pointer transition-all ${
                selectedBus.busNumber === bus.busNumber
                  ? "border-primary ring-2 ring-primary/50"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => setSelectedBus(bus)}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-foreground">{bus.busNumber}</CardTitle>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${getStatusColor(bus.status)}`}>
                    {bus.status === "on-route" ? "On Route" : bus.status === "delayed" ? "Delayed" : "Arrived"}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Driver</p>
                  <p className="text-sm font-semibold text-foreground">{bus.driver}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Children On Board</p>
                  <p className="text-sm font-semibold text-foreground">{bus.childrenOnBoard} students</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ETA</p>
                  <p className="text-sm font-semibold text-primary">{bus.estimatedArrival}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Live Bus Details & Route Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Bus Number</p>
                <p className="text-lg font-semibold text-foreground">{selectedBus.busNumber}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Driver Name</p>
                <p className="text-lg font-semibold text-foreground">{selectedBus.driver}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Children On Board</p>
                <p className="text-lg font-semibold text-foreground">{selectedBus.childrenOnBoard}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                <p className="text-xs text-muted-foreground mb-1">Current Location</p>
                <p className="text-lg font-semibold text-foreground">{selectedBus.currentLocation}</p>
                <p className="text-xs text-muted-foreground mt-2">Speed: {selectedBus.speed} km/h</p>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
                <p className="text-xs text-muted-foreground mb-1">Next Stop</p>
                <p className="text-lg font-semibold text-foreground">{selectedBus.nextStop}</p>
                <p className="text-xs text-muted-foreground mt-2">Distance to home: {selectedBus.distanceToHome} km</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                <p className="text-xs text-muted-foreground mb-1">Estimated Arrival at Home</p>
                <p className="text-lg font-semibold text-green-600">{selectedBus.estimatedArrival}</p>
                <p className="text-xs text-muted-foreground mt-2">Status: {selectedBus.status.toUpperCase()}</p>
              </div>
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                <p className="text-xs text-muted-foreground mb-1">GPS Coordinates</p>
                <p className="text-sm font-semibold text-foreground">
                  {selectedBus.latitude.toFixed(4)}, {selectedBus.longitude.toFixed(4)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">Last updated: Just now</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-muted to-muted/50 rounded-lg p-8 h-80 flex flex-col items-center justify-center border border-border">
              <div className="text-center">
                <p className="text-5xl mb-4">📍</p>
                <p className="text-xl font-semibold text-foreground mb-2">Live Map View</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Bus Location: {selectedBus.latitude.toFixed(4)}, {selectedBus.longitude.toFixed(4)}
                </p>
                <div className="flex gap-2 justify-center text-xs text-muted-foreground">
                  <span>🚌 Bus</span>
                  <span>•</span>
                  <span>🏠 Your Home</span>
                  <span>•</span>
                  <span>🏫 School</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-foreground">Safety Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-foreground">GPS Tracking Active</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-foreground">Driver Verified</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-foreground">Vehicle Inspected</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-foreground">Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <button className="w-full text-left p-2 rounded hover:bg-muted transition-colors text-sm text-foreground">
                    → Enable Arrival Alerts
                  </button>
                  <button className="w-full text-left p-2 rounded hover:bg-muted transition-colors text-sm text-foreground">
                    → Enable Delay Alerts
                  </button>
                  <button className="w-full text-left p-2 rounded hover:bg-muted transition-colors text-sm text-foreground">
                    → Contact Driver
                  </button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>  )
}
