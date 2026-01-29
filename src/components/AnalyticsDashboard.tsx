import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ChartBar, Lightning, CheckCircle, XCircle, Clock, Trash } from '@phosphor-icons/react'
import { EngineAnalytics } from '@/lib/types'
import { cn } from '@/lib/utils'

interface AnalyticsDashboardProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  analytics: EngineAnalytics[]
  onClearAnalytics: () => void
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
  return `${Math.floor(ms / 60000)}m ${Math.round((ms % 60000) / 1000)}s`
}

function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return `${Math.floor(diff / 86400000)}d ago`
}

export function AnalyticsDashboard({
  open,
  onOpenChange,
  analytics,
  onClearAnalytics
}: AnalyticsDashboardProps) {
  const sortedAnalytics = [...analytics].sort((a, b) => b.totalRequests - a.totalRequests)
  
  const totalRequests = analytics.reduce((sum, a) => sum + a.totalRequests, 0)
  const totalSuccesses = analytics.reduce((sum, a) => sum + a.successfulRequests, 0)
  const totalFailures = analytics.reduce((sum, a) => sum + a.failedRequests, 0)
  const overallSuccessRate = totalRequests > 0 ? (totalSuccesses / totalRequests) * 100 : 0
  const avgResponseTime = analytics.length > 0
    ? analytics.reduce((sum, a) => sum + a.averageResponseTime, 0) / analytics.length
    : 0

  const fastestEngine = [...analytics].sort((a, b) => a.averageResponseTime - b.averageResponseTime)[0]
  const mostReliableEngine = [...analytics].sort((a, b) => b.successRate - a.successRate)[0]
  const mostUsedEngine = [...analytics].sort((a, b) => b.totalRequests - a.totalRequests)[0]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center gap-2">
                <ChartBar size={24} weight="fill" className="text-primary" />
                Performance Analytics
              </DialogTitle>
              <DialogDescription className="mt-1">
                Track engine performance, success rates, and response times
              </DialogDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearAnalytics}
              className="gap-2"
              disabled={analytics.length === 0}
            >
              <Trash size={16} />
              Clear Data
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-card/50 border-border/50">
                <CardHeader className="pb-3">
                  <CardDescription className="text-xs">Total Requests</CardDescription>
                  <CardTitle className="text-3xl font-bold">{totalRequests}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle size={14} weight="fill" className="text-green-500" />
                    {totalSuccesses} succeeded
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardHeader className="pb-3">
                  <CardDescription className="text-xs">Success Rate</CardDescription>
                  <CardTitle className="text-3xl font-bold">
                    {overallSuccessRate.toFixed(1)}%
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={overallSuccessRate} className="h-2" />
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardHeader className="pb-3">
                  <CardDescription className="text-xs">Avg Response Time</CardDescription>
                  <CardTitle className="text-3xl font-bold">
                    {formatDuration(avgResponseTime)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lightning size={14} weight="fill" className="text-yellow-500" />
                    {analytics.length} engines tracked
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardHeader className="pb-3">
                  <CardDescription className="text-xs">Failed Requests</CardDescription>
                  <CardTitle className="text-3xl font-bold text-red-500">
                    {totalFailures}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <XCircle size={14} weight="fill" className="text-red-500" />
                    {totalRequests > 0 ? ((totalFailures / totalRequests) * 100).toFixed(1) : 0}% failure rate
                  </div>
                </CardContent>
              </Card>
            </div>

            {mostUsedEngine && mostReliableEngine && fastestEngine && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs font-medium">Most Used Engine</CardDescription>
                    <CardTitle className="text-lg capitalize">
                      {mostUsedEngine.engine.replace(/-/g, ' ')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">
                      {mostUsedEngine.totalRequests} requests
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-500/5 to-green-500/10 border-green-500/20">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs font-medium">Most Reliable</CardDescription>
                    <CardTitle className="text-lg capitalize">
                      {mostReliableEngine.engine.replace(/-/g, ' ')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {mostReliableEngine.successRate.toFixed(1)}% success
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-500/5 to-yellow-500/10 border-yellow-500/20">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs font-medium">Fastest Engine</CardDescription>
                    <CardTitle className="text-lg capitalize">
                      {fastestEngine.engine.replace(/-/g, ' ')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">
                      {formatDuration(fastestEngine.averageResponseTime)}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Engine Performance Breakdown</CardTitle>
                <CardDescription>Detailed metrics for each generation engine</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sortedAnalytics.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <ChartBar size={48} className="mx-auto mb-3 opacity-50" />
                      <p>No analytics data yet</p>
                      <p className="text-sm mt-1">Generate some images to see performance metrics</p>
                    </div>
                  ) : (
                    sortedAnalytics.map((engine) => (
                      <div
                        key={engine.engine}
                        className="p-3 rounded-lg border border-border/50 bg-muted/20 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm capitalize truncate">
                              {engine.engine.replace(/-/g, ' ')}
                            </h4>
                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                              <span>{engine.totalRequests} requests</span>
                              <span>•</span>
                              <span>{formatDuration(engine.averageResponseTime)} avg</span>
                              {engine.lastUsed && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-1">
                                    <Clock size={12} />
                                    {formatTimestamp(engine.lastUsed)}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs",
                                engine.successRate >= 80
                                  ? "bg-green-500/10 text-green-600 border-green-500/20"
                                  : engine.successRate >= 50
                                  ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
                                  : "bg-red-500/10 text-red-600 border-red-500/20"
                              )}
                            >
                              {engine.successRate.toFixed(0)}% success
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Success rate</span>
                            <span className="font-medium">
                              {engine.successfulRequests}/{engine.totalRequests}
                            </span>
                          </div>
                          <Progress 
                            value={engine.successRate} 
                            className={cn(
                              "h-1.5",
                              engine.successRate >= 80 && "[&>div]:bg-green-500",
                              engine.successRate >= 50 && engine.successRate < 80 && "[&>div]:bg-yellow-500",
                              engine.successRate < 50 && "[&>div]:bg-red-500"
                            )} 
                          />
                        </div>

                        {engine.failedRequests > 0 && (
                          <div className="text-xs text-red-500 flex items-center gap-1">
                            <XCircle size={12} weight="fill" />
                            {engine.failedRequests} failed request{engine.failedRequests !== 1 ? 's' : ''}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
