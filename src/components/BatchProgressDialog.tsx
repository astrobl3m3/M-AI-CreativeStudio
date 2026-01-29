import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Card } from '@/components/ui/card'
import { CheckCircle, XCircle, Spinner, Clock } from '@phosphor-icons/react'
import { BatchGenerationProgress, EngineProgress } from '@/lib/types'
import { cn } from '@/lib/utils'

interface BatchProgressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  batches: BatchGenerationProgress[]
}

function EngineProgressBadge({ engine }: { engine: EngineProgress }) {
  const getStatusIcon = () => {
    switch (engine.status) {
      case 'success':
        return <CheckCircle size={14} weight="fill" className="text-green-500" />
      case 'error':
        return <XCircle size={14} weight="fill" className="text-red-500" />
      case 'processing':
        return <Spinner size={14} className="animate-spin text-primary" />
      default:
        return <Clock size={14} className="text-muted-foreground" />
    }
  }

  const getStatusColor = () => {
    switch (engine.status) {
      case 'success':
        return 'bg-green-500/10 text-green-600 border-green-500/20'
      case 'error':
        return 'bg-red-500/10 text-red-600 border-red-500/20'
      case 'processing':
        return 'bg-primary/10 text-primary border-primary/20'
      default:
        return 'bg-muted/50 text-muted-foreground border-border'
    }
  }

  const getDuration = () => {
    if (!engine.startTime) return null
    const endTime = engine.endTime || Date.now()
    const duration = Math.round((endTime - engine.startTime) / 1000)
    return `${duration}s`
  }

  return (
    <Badge 
      variant="outline" 
      className={cn("gap-1.5 text-xs font-medium", getStatusColor())}
    >
      {getStatusIcon()}
      <span className="capitalize">{engine.engine.replace(/-/g, ' ')}</span>
      {getDuration() && <span className="text-xs opacity-70">{getDuration()}</span>}
    </Badge>
  )
}

export function BatchProgressDialog({
  open,
  onOpenChange,
  batches
}: BatchProgressDialogProps) {
  const totalBatches = batches.length
  const completedBatches = batches.filter(b => b.completedEngines === b.totalEngines).length
  const overallProgress = totalBatches > 0 ? (completedBatches / totalBatches) * 100 : 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Batch Generation Progress</span>
            <Badge variant="secondary" className="ml-auto">
              {completedBatches} / {totalBatches} prompts
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-medium">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>

          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              {batches.map((batch) => {
                const batchProgress = batch.totalEngines > 0 
                  ? (batch.completedEngines / batch.totalEngines) * 100 
                  : 0
                
                return (
                  <Card key={batch.promptId} className="p-4 space-y-3 bg-card/50 border-border/50">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-foreground line-clamp-2 flex-1">
                          {batch.prompt}
                        </p>
                        <Badge variant="outline" className="shrink-0">
                          {batch.completedEngines}/{batch.totalEngines}
                        </Badge>
                      </div>
                      <Progress value={batchProgress} className="h-1.5" />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {batch.engines.map((engine) => (
                        <EngineProgressBadge key={engine.engine} engine={engine} />
                      ))}
                    </div>

                    {batch.engines.some(e => e.error) && (
                      <div className="text-xs text-red-500 bg-red-500/5 p-2 rounded border border-red-500/20">
                        <p className="font-medium mb-1">Errors:</p>
                        {batch.engines
                          .filter(e => e.error)
                          .map((engine) => (
                            <div key={engine.engine} className="ml-2">
                              • {engine.engine}: {engine.error}
                            </div>
                          ))}
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}
