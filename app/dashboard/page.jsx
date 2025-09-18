"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Flame, Target, Clock, Star, TrendingUp, Calendar } from "lucide-react"

export default function DashboardPage() {
  const [user] = useState({
    name: "Sarah Johnson",
    streak: 12,
    level: "Intermediate",
    todayAccuracy: 85,
    lastSessionAccuracy: 92,
  })

  const yogaPoses = [
    {
      id: 1,
      name: "Mountain Pose",
      sanskrit: "Tadasana",
      difficulty: "Beginner",
      duration: "2 min",
      image: "/mountain-pose-yoga.jpg",
      completed: false,
    },
    {
      id: 2,
      name: "Warrior I",
      sanskrit: "Virabhadrasana I",
      difficulty: "Intermediate",
      duration: "3 min",
      image: "/warrior-one-yoga-pose.jpg",
      completed: true,
    },
    {
      id: 3,
      name: "Tree Pose",
      sanskrit: "Vrikshasana",
      difficulty: "Beginner",
      duration: "2 min",
      image: "/tree-pose-yoga.jpg",
      completed: false,
    },
    {
      id: 4,
      name: "Downward Dog",
      sanskrit: "Adho Mukha Svanasana",
      difficulty: "Beginner",
      duration: "3 min",
      image: "/downward-dog.png",
      completed: false,
    },
    {
      id: 5,
      name: "Cobra Pose",
      sanskrit: "Bhujangasana",
      difficulty: "Intermediate",
      duration: "2 min",
      image: "/cobra-pose-yoga.jpg",
      completed: false,
    },
    {
      id: 6,
      name: "Child's Pose",
      sanskrit: "Balasana",
      difficulty: "Beginner",
      duration: "1 min",
      image: "/child-pose-yoga.jpg",
      completed: false,
    },
  ]

  const motivationalQuotes = [
    "Yoga is not about touching your toes. It is about what you learn on the way down.",
    "The body benefits from movement, and the mind benefits from stillness.",
    "Yoga is a light, which once lit will never dim. The better your practice, the brighter your flame.",
    "In yoga, you never chase a pose - you experience it.",
  ]

  const [currentQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)])

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-accent/20 text-accent-foreground"
      case "Intermediate":
        return "bg-primary/20 text-primary-foreground"
      case "Advanced":
        return "bg-destructive/20 text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground mt-1">Ready for today's practice?</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg border">
                <Flame className="h-5 w-5 text-accent" />
                <span className="font-semibold text-foreground">{user.streak} day streak</span>
              </div>
              <Badge variant="secondary" className="px-3 py-1">
                {user.level}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Progress</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{user.todayAccuracy}%</div>
              <Progress value={user.todayAccuracy} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-2">Accuracy Score</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Session</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{user.lastSessionAccuracy}%</div>
              <p className="text-xs text-accent mt-1">+7% improvement</p>
              <p className="text-xs text-muted-foreground mt-1">From previous session</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">5/7</div>
              <p className="text-xs text-muted-foreground mt-1">Sessions completed</p>
              <div className="flex gap-1 mt-2">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <div key={day} className={`w-3 h-3 rounded-full ${day <= 5 ? "bg-primary" : "bg-muted"}`} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Motivational Quote Banner */}
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Star className="h-6 w-6 text-primary flex-shrink-0" />
              <p className="text-foreground font-medium italic text-balance">"{currentQuote}"</p>
            </div>
          </CardContent>
        </Card>

        {/* Daily Yoga Poses */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Today's Practice</h2>
            <Badge variant="outline" className="px-3 py-1">
              6 poses
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yogaPoses.map((pose) => (
              <Card key={pose.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <img
                    src={pose.image || "/placeholder.svg"}
                    alt={pose.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {pose.completed && (
                    <div className="absolute top-3 right-3 bg-accent text-accent-foreground rounded-full p-2">
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                  )}
                  <Badge className={`absolute top-3 left-3 ${getDifficultyColor(pose.difficulty)}`}>
                    {pose.difficulty}
                  </Badge>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-foreground">{pose.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground italic">{pose.sanskrit}</CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{pose.duration}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={pose.completed}
                  >
                    {pose.completed ? (
                      <span className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-current" />
                        Completed
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Play className="h-4 w-4" />
                        Start Practice
                      </span>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
