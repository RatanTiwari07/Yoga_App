"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Crown, Flame, Target, TrendingUp, MapPin } from "lucide-react"

export default function LeaderboardPage() {
  const [currentUser] = useState("Sarah Johnson")

  const globalLeaderboard = [
    {
      rank: 1,
      name: "Emma Chen",
      streak: 45,
      accuracy: 96,
      level: "Expert",
      location: "San Francisco, CA",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 2,
      name: "Michael Rodriguez",
      streak: 38,
      accuracy: 94,
      level: "Expert",
      location: "Austin, TX",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 3,
      name: "Priya Patel",
      streak: 35,
      accuracy: 93,
      level: "Advanced",
      location: "Mumbai, India",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 4,
      name: "David Kim",
      streak: 32,
      accuracy: 91,
      level: "Advanced",
      location: "Seoul, Korea",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 5,
      name: "Sarah Johnson",
      streak: 28,
      accuracy: 89,
      level: "Intermediate",
      location: "New York, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 6,
      name: "Alex Thompson",
      streak: 25,
      accuracy: 87,
      level: "Intermediate",
      location: "London, UK",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 7,
      name: "Maria Garcia",
      streak: 22,
      accuracy: 85,
      level: "Intermediate",
      location: "Barcelona, Spain",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 8,
      name: "James Wilson",
      streak: 20,
      accuracy: 83,
      level: "Intermediate",
      location: "Toronto, Canada",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 9,
      name: "Lisa Anderson",
      streak: 18,
      accuracy: 81,
      level: "Beginner",
      location: "Sydney, Australia",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 10,
      name: "Robert Brown",
      streak: 15,
      accuracy: 79,
      level: "Beginner",
      location: "Chicago, IL",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const regionalLeaderboard = [
    {
      rank: 1,
      name: "Sarah Johnson",
      streak: 28,
      accuracy: 89,
      level: "Intermediate",
      location: "New York, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 2,
      name: "Jennifer Davis",
      streak: 24,
      accuracy: 86,
      level: "Intermediate",
      location: "Brooklyn, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 3,
      name: "Mark Johnson",
      streak: 21,
      accuracy: 84,
      level: "Intermediate",
      location: "Manhattan, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 4,
      name: "Amanda White",
      streak: 19,
      accuracy: 82,
      level: "Beginner",
      location: "Queens, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      rank: 5,
      name: "Chris Miller",
      streak: 16,
      accuracy: 80,
      level: "Beginner",
      location: "Bronx, NY",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Trophy className="h-5 w-5 text-gray-400" />
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />
      default:
        return <Award className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getRankBadgeColor = (rank) => {
    switch (rank) {
      case 1:
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30"
      case 2:
        return "bg-gray-400/20 text-gray-700 border-gray-400/30"
      case 3:
        return "bg-amber-600/20 text-amber-700 border-amber-600/30"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getLevelColor = (level) => {
    switch (level) {
      case "Expert":
        return "bg-destructive/20 text-destructive-foreground border-destructive/30"
      case "Advanced":
        return "bg-accent/20 text-accent-foreground border-accent/30"
      case "Intermediate":
        return "bg-primary/20 text-primary-foreground border-primary/30"
      default:
        return "bg-secondary/20 text-secondary-foreground border-secondary/30"
    }
  }

  const LeaderboardTable = ({ data, title, description }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl text-foreground">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((user) => (
            <div
              key={`${user.rank}-${user.name}`}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
                user.name === currentUser
                  ? "bg-primary/10 border-primary/30 shadow-sm"
                  : "bg-card border-border hover:bg-card/80"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {getRankIcon(user.rank)}
                  <Badge className={`px-2 py-1 ${getRankBadgeColor(user.rank)}`}>#{user.rank}</Badge>
                </div>

                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="bg-primary/20 text-primary-foreground">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold ${user.name === currentUser ? "text-primary" : "text-foreground"}`}>
                      {user.name}
                    </h3>
                    {user.name === currentUser && (
                      <Badge
                        variant="outline"
                        className="text-xs px-2 py-0 bg-primary/10 text-primary border-primary/30"
                      >
                        You
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{user.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="flex items-center gap-1 text-sm font-medium text-foreground">
                    <Flame className="h-4 w-4 text-accent" />
                    <span>{user.streak}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Streak</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center gap-1 text-sm font-medium text-foreground">
                    <Target className="h-4 w-4 text-primary" />
                    <span>{user.accuracy}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                </div>

                <Badge className={`px-3 py-1 ${getLevelColor(user.level)}`}>{user.level}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">See how you rank among fellow yoga practitioners</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Your Global Rank</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">#5</div>
              <p className="text-xs text-accent mt-1">+2 from last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Regional Rank</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">#1</div>
              <p className="text-xs text-muted-foreground mt-1">New York Area</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Practitioners</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">2,847</div>
              <p className="text-xs text-muted-foreground mt-1">Active this month</p>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard Tabs */}
        <Tabs defaultValue="global" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted">
            <TabsTrigger
              value="global"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Global
            </TabsTrigger>
            <TabsTrigger
              value="regional"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Regional
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global">
            <LeaderboardTable
              data={globalLeaderboard}
              title="Global Leaderboard"
              description="Top yoga practitioners from around the world"
            />
          </TabsContent>

          <TabsContent value="regional">
            <LeaderboardTable
              data={regionalLeaderboard}
              title="Regional Leaderboard"
              description="Top practitioners in your area (New York)"
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
