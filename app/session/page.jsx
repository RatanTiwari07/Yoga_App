"use client"

import { useState, useEffect, useRef } from "react"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Play, Square, Volume2, VolumeX, Camera, CameraOff, RotateCcw, CheckCircle, Timer, Target } from "lucide-react"

export default function YogaSessionPage() {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [currentPose, setCurrentPose] = useState("Mountain Pose")
  const [accuracyScore, setAccuracyScore] = useState(0)
  const [sessionTime, setSessionTime] = useState(0)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [cameraEnabled, setCameraEnabled] = useState(true)
  const [sessionStatus, setSessionStatus] = useState("ready") // ready, active, paused, completed
  const videoRef = useRef(null)
  const intervalRef = useRef(null)

  const poses = [
    { name: "Mountain Pose", sanskrit: "Tadasana", duration: 30 },
    { name: "Tree Pose", sanskrit: "Vrikshasana", duration: 45 },
    { name: "Warrior I", sanskrit: "Virabhadrasana I", duration: 60 },
    { name: "Downward Dog", sanskrit: "Adho Mukha Svanasana", duration: 45 },
  ]

  const [currentPoseIndex, setCurrentPoseIndex] = useState(0)
  const [poseTimer, setPoseTimer] = useState(poses[0].duration)

  // Simulate accuracy score updates
  useEffect(() => {
    if (isSessionActive) {
      const accuracyInterval = setInterval(() => {
        setAccuracyScore((prev) => {
          const variation = Math.random() * 10 - 5 // -5 to +5
          const newScore = Math.max(0, Math.min(100, prev + variation))
          return Math.round(newScore)
        })
      }, 1000)

      return () => clearInterval(accuracyInterval)
    }
  }, [isSessionActive])

  // Session timer
  useEffect(() => {
    if (isSessionActive) {
      intervalRef.current = setInterval(() => {
        setSessionTime((prev) => prev + 1)
        setPoseTimer((prev) => {
          if (prev <= 1) {
            // Move to next pose
            const nextIndex = (currentPoseIndex + 1) % poses.length
            setCurrentPoseIndex(nextIndex)
            setCurrentPose(poses[nextIndex].name)
            return poses[nextIndex].duration
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isSessionActive, currentPoseIndex])

  // Initialize camera
  useEffect(() => {
    if (cameraEnabled && videoRef.current) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          videoRef.current.srcObject = stream
        })
        .catch((err) => {
          console.error("Error accessing camera:", err)
          setCameraEnabled(false)
        })
    }
  }, [cameraEnabled])

  const startSession = () => {
    setIsSessionActive(true)
    setSessionStatus("active")
    setAccuracyScore(75) // Starting accuracy
    setSessionTime(0)
    setCurrentPoseIndex(0)
    setCurrentPose(poses[0].name)
    setPoseTimer(poses[0].duration)
  }

  const endSession = () => {
    setIsSessionActive(false)
    setSessionStatus("completed")
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const resetSession = () => {
    setIsSessionActive(false)
    setSessionStatus("ready")
    setAccuracyScore(0)
    setSessionTime(0)
    setCurrentPoseIndex(0)
    setCurrentPose(poses[0].name)
    setPoseTimer(poses[0].duration)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getAccuracyColor = (score) => {
    if (score >= 80) return "text-accent"
    if (score >= 60) return "text-primary"
    return "text-destructive"
  }

  const getAccuracyMessage = (score) => {
    if (score >= 90) return "Excellent form!"
    if (score >= 80) return "Great posture!"
    if (score >= 70) return "Good alignment"
    if (score >= 60) return "Keep adjusting"
    return "Focus on form"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Session Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Yoga Session</h1>
              <p className="text-muted-foreground mt-1">
                {sessionStatus === "ready" && "Ready to begin your practice"}
                {sessionStatus === "active" && "Session in progress"}
                {sessionStatus === "completed" && "Session completed!"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={sessionStatus === "active" ? "default" : "secondary"} className="px-3 py-1">
                {sessionStatus === "active" ? "Live" : sessionStatus}
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Feed */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-foreground">Live Feed</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCameraEnabled(!cameraEnabled)}
                      className="bg-transparent"
                    >
                      {cameraEnabled ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setVoiceEnabled(!voiceEnabled)}
                      className="bg-transparent"
                    >
                      {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-muted rounded-lg overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  {cameraEnabled ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      className="w-full h-full object-cover"
                      style={{ transform: "scaleX(-1)" }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <div className="text-center">
                        <CameraOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Camera disabled</p>
                      </div>
                    </div>
                  )}

                  {/* Skeleton Overlay Placeholder */}
                  {isSessionActive && cameraEnabled && (
                    <div className="absolute inset-0 pointer-events-none">
                      <svg
                        className="w-full h-full opacity-30"
                        viewBox="0 0 400 300"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Simple skeleton representation */}
                        <circle cx="200" cy="60" r="20" stroke="#a7f3d0" strokeWidth="2" fill="none" />
                        <line x1="200" y1="80" x2="200" y2="180" stroke="#a7f3d0" strokeWidth="2" />
                        <line x1="200" y1="100" x2="160" y2="140" stroke="#a7f3d0" strokeWidth="2" />
                        <line x1="200" y1="100" x2="240" y2="140" stroke="#a7f3d0" strokeWidth="2" />
                        <line x1="200" y1="180" x2="170" y2="240" stroke="#a7f3d0" strokeWidth="2" />
                        <line x1="200" y1="180" x2="230" y2="240" stroke="#a7f3d0" strokeWidth="2" />
                      </svg>
                    </div>
                  )}

                  {/* Pose Name Overlay */}
                  {isSessionActive && (
                    <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2">
                      <h3 className="font-semibold text-foreground">{currentPose}</h3>
                      <p className="text-sm text-muted-foreground">{poses[currentPoseIndex].sanskrit}</p>
                    </div>
                  )}

                  {/* Accuracy Score Overlay */}
                  {isSessionActive && (
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2">
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getAccuracyColor(accuracyScore)}`}>{accuracyScore}%</div>
                        <p className="text-xs text-muted-foreground">{getAccuracyMessage(accuracyScore)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Session Controls & Stats */}
          <div className="space-y-6">
            {/* Current Pose Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Current Pose</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground">{currentPose}</h3>
                  <p className="text-sm text-muted-foreground italic">{poses[currentPoseIndex].sanskrit}</p>
                </div>

                {isSessionActive && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Time remaining</span>
                      <span className="font-mono text-sm text-foreground">{formatTime(poseTimer)}</span>
                    </div>
                    <Progress value={(poseTimer / poses[currentPoseIndex].duration) * 100} className="h-2" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Session Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Session Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Timer className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Duration</span>
                  </div>
                  <span className="font-mono text-foreground">{formatTime(sessionTime)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Accuracy</span>
                  </div>
                  <span className={`font-semibold ${getAccuracyColor(accuracyScore)}`}>{accuracyScore}%</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pose Progress</span>
                  <span className="text-foreground">
                    {currentPoseIndex + 1} / {poses.length}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Session Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {!isSessionActive ? (
                  <Button
                    onClick={startSession}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Session
                  </Button>
                ) : (
                  <Button
                    onClick={endSession}
                    variant="destructive"
                    className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  >
                    <Square className="h-4 w-4 mr-2" />
                    End Session
                  </Button>
                )}

                <Button onClick={resetSession} variant="outline" className="w-full bg-transparent">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </CardContent>
            </Card>

            {/* Voice Prompts Status */}
            {voiceEnabled && isSessionActive && (
              <Alert>
                <Volume2 className="h-4 w-4" />
                <AlertDescription>
                  Voice guidance is active. Listen for pose instructions and corrections.
                </AlertDescription>
              </Alert>
            )}

            {/* Session Completion */}
            {sessionStatus === "completed" && (
              <Alert className="border-accent">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription className="text-accent-foreground">
                  Great session! Your average accuracy was {accuracyScore}%.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
