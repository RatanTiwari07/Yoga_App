"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Flame, Target, Trophy, TrendingUp, Clock, Edit3, Save, X, CheckCircle } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [user, setUser] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    joinDate: "March 2024",
    streak: 28,
    level: "Intermediate",
    totalSessions: 156,
    totalMinutes: 2340,
    averageAccuracy: 89,
    bestStreak: 45,
  })

  const [editForm, setEditForm] = useState({ ...user })

  const weeklyAccuracy = [
    { day: "Mon", accuracy: 85 },
    { day: "Tue", accuracy: 88 },
    { day: "Wed", accuracy: 92 },
    { day: "Thu", accuracy: 87 },
    { day: "Fri", accuracy: 91 },
    { day: "Sat", accuracy: 89 },
    { day: "Sun", accuracy: 94 },
  ]

  const badges = [
    {
      id: 1,
      name: "First Steps",
      description: "Complete your first yoga session",
      icon: "🧘",
      earned: true,
      earnedDate: "March 15, 2024",
    },
    {
      id: 2,
      name: "Week Warrior",
      description: "Maintain a 7-day streak",
      icon: "🔥",
      earned: true,
      earnedDate: "March 22, 2024",
    },
    {
      id: 3,
      name: "Precision Master",
      description: "Achieve 95% accuracy in a session",
      icon: "🎯",
      earned: true,
      earnedDate: "April 3, 2024",
    },
    {
      id: 4,
      name: "Consistency King",
      description: "Complete 30 sessions",
      icon: "👑",
      earned: true,
      earnedDate: "April 10, 2024",
    },
    {
      id: 5,
      name: "Zen Master",
      description: "Maintain a 30-day streak",
      icon: "🌟",
      earned: false,
      earnedDate: null,
    },
    {
      id: 6,
      name: "Perfect Form",
      description: "Achieve 100% accuracy",
      icon: "💎",
      earned: false,
      earnedDate: null,
    },
  ]

  const recentSessions = [
    {
      id: 1,
      date: "Today",
      poses: ["Mountain Pose", "Tree Pose", "Warrior I"],
      duration: "15 min",
      accuracy: 92,
      completed: true,
    },
    {
      id: 2,
      date: "Yesterday",
      poses: ["Downward Dog", "Cobra Pose", "Child's Pose"],
      duration: "12 min",
      accuracy: 89,
      completed: true,
    },
    {
      id: 3,
      date: "2 days ago",
      poses: ["Sun Salutation", "Warrior II", "Triangle Pose"],
      duration: "18 min",
      accuracy: 94,
      completed: true,
    },
    {
      id: 4,
      date: "3 days ago",
      poses: ["Cat-Cow", "Pigeon Pose", "Savasana"],
      duration: "10 min",
      accuracy: 87,
      completed: true,
    },
    {
      id: 5,
      date: "4 days ago",
      poses: ["Bridge Pose", "Seated Forward Fold"],
      duration: "8 min",
      accuracy: 85,
      completed: false,
    },
  ]

  const handleSave = () => {
    setUser({ ...editForm })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm({ ...user })
    setIsEditing(false)
  }

  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 90) return "text-accent"
    if (accuracy >= 80) return "text-primary"
    return "text-muted-foreground"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <Avatar className="h-24 w-24 mx-auto sm:mx-0">
                  <AvatarImage src="/placeholder.svg?height=96&width=96" alt={user.name} />
                  <AvatarFallback className="bg-primary/20 text-primary-foreground text-2xl">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 text-center sm:text-left">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium">
                          Name
                        </Label>
                        <Input
                          id="name"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h1 className="text-3xl font-bold text-foreground">{user.name}</h1>
                      <p className="text-muted-foreground mt-1">{user.email}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-4">
                        <Badge className="bg-primary/20 text-primary-foreground border-primary/30">{user.level}</Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Joined {user.joinDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-accent">
                          <Flame className="h-4 w-4" />
                          <span>{user.streak} day streak</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button onClick={handleSave} size="sm" className="bg-primary hover:bg-primary/90">
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button onClick={handleCancel} variant="outline" size="sm">
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{user.totalSessions}</div>
              <p className="text-xs text-muted-foreground mt-1">Sessions completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Practice Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{Math.floor(user.totalMinutes / 60)}h</div>
              <p className="text-xs text-muted-foreground mt-1">{user.totalMinutes % 60}m total practice</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Accuracy</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{user.averageAccuracy}%</div>
              <p className="text-xs text-muted-foreground mt-1">Across all sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Best Streak</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{user.bestStreak}</div>
              <p className="text-xs text-muted-foreground mt-1">Days in a row</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-muted">
            <TabsTrigger
              value="performance"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Performance
            </TabsTrigger>
            <TabsTrigger
              value="badges"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Badges
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Weekly Accuracy Trend</CardTitle>
                <CardDescription>Your accuracy performance over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyAccuracy.map((day) => (
                    <div key={day.day} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-muted-foreground">{day.day}</div>
                      <div className="flex-1">
                        <Progress value={day.accuracy} className="h-3" />
                      </div>
                      <div className={`w-12 text-sm font-semibold ${getAccuracyColor(day.accuracy)}`}>
                        {day.accuracy}%
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-card/50 rounded-lg border">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-accent" />
                    <span className="text-foreground">
                      <strong>+5% improvement</strong> from last week
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="badges">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Achievement Badges</CardTitle>
                <CardDescription>Your yoga journey milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {badges.map((badge) => (
                    <div
                      key={badge.id}
                      className={`p-4 rounded-lg border transition-all duration-200 ${
                        badge.earned ? "bg-card border-primary/30 shadow-sm" : "bg-muted/50 border-border opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-2xl">{badge.icon}</div>
                        <div className="flex-1">
                          <h3 className={`font-semibold ${badge.earned ? "text-foreground" : "text-muted-foreground"}`}>
                            {badge.name}
                          </h3>
                          {badge.earned && (
                            <div className="flex items-center gap-1 text-xs text-accent">
                              <CheckCircle className="h-3 w-3" />
                              <span>Earned</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <p className={`text-sm ${badge.earned ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                        {badge.description}
                      </p>
                      {badge.earned && badge.earnedDate && (
                        <p className="text-xs text-muted-foreground mt-2">{badge.earnedDate}</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Recent Sessions</CardTitle>
                <CardDescription>Your latest yoga practice sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-card/80 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-foreground">{session.date}</h3>
                          {session.completed ? (
                            <CheckCircle className="h-4 w-4 text-accent" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{session.poses.join(", ")}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{session.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            <span>{session.accuracy}% accuracy</span>
                          </div>
                        </div>
                      </div>
                      <Badge
                        className={`${
                          session.completed
                            ? "bg-accent/20 text-accent-foreground border-accent/30"
                            : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        {session.completed ? "Completed" : "Incomplete"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
