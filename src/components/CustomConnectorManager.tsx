import { useState } from 'react'
import { CustomConnector } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash, Pencil, Check, X } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CustomConnectorManagerProps {
  connectors: CustomConnector[]
  onConnectorsChange: (connectors: CustomConnector[]) => void
}

export function CustomConnectorManager({ connectors, onConnectorsChange }: CustomConnectorManagerProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<CustomConnector>>({
    name: '',
    type: 'image',
    endpoint: '',
    apiKey: '',
    method: 'POST'
  })

  const handleStartAdd = () => {
    setFormData({
      name: '',
      type: 'image',
      endpoint: '',
      apiKey: '',
      method: 'POST'
    })
    setIsAdding(true)
  }

  const handleStartEdit = (connector: CustomConnector) => {
    setFormData(connector)
    setEditingId(connector.id)
  }

  const handleSave = () => {
    if (!formData.name || !formData.endpoint) {
      toast.error('Name and endpoint are required')
      return
    }

    if (editingId) {
      const updated = connectors.map(c =>
        c.id === editingId
          ? { ...c, ...formData } as CustomConnector
          : c
      )
      onConnectorsChange(updated)
      toast.success('Connector updated')
    } else {
      const newConnector: CustomConnector = {
        id: `custom-${Date.now()}`,
        name: formData.name!,
        type: formData.type || 'image',
        endpoint: formData.endpoint!,
        apiKey: formData.apiKey,
        method: formData.method || 'POST',
        createdAt: Date.now()
      }
      onConnectorsChange([...connectors, newConnector])
      toast.success('Connector added')
    }

    setIsAdding(false)
    setEditingId(null)
    setFormData({
      name: '',
      type: 'image',
      endpoint: '',
      apiKey: '',
      method: 'POST'
    })
  }

  const handleCancel = () => {
    setIsAdding(false)
    setEditingId(null)
    setFormData({
      name: '',
      type: 'image',
      endpoint: '',
      apiKey: '',
      method: 'POST'
    })
  }

  const handleDelete = (id: string) => {
    onConnectorsChange(connectors.filter(c => c.id !== id))
    toast.success('Connector removed')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Custom Connectors</h3>
          <p className="text-sm text-muted-foreground">
            Add your own API endpoints for image or video generation
          </p>
        </div>
        {!isAdding && !editingId && (
          <Button onClick={handleStartAdd} size="sm" className="gap-2">
            <Plus size={16} weight="bold" />
            Add Connector
          </Button>
        )}
      </div>

      {(isAdding || editingId) && (
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="connector-name">Connector Name</Label>
            <Input
              id="connector-name"
              placeholder="My Custom API"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="connector-type">Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value: 'image' | 'video') => setFormData({ ...formData, type: value })}
            >
              <SelectTrigger id="connector-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="image">Image Generation</SelectItem>
                <SelectItem value="video">Video Generation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="connector-endpoint">API Endpoint</Label>
            <Input
              id="connector-endpoint"
              placeholder="https://api.example.com/generate"
              value={formData.endpoint}
              onChange={(e) => setFormData({ ...formData, endpoint: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="connector-method">HTTP Method</Label>
            <Select
              value={formData.method}
              onValueChange={(value: 'GET' | 'POST') => setFormData({ ...formData, method: value })}
            >
              <SelectTrigger id="connector-method">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="GET">GET</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="connector-key">API Key (Optional)</Label>
            <Input
              id="connector-key"
              type="password"
              placeholder="Enter API key if required"
              value={formData.apiKey}
              onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
            />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSave} size="sm" className="gap-2">
              <Check size={16} weight="bold" />
              {editingId ? 'Update' : 'Add'}
            </Button>
            <Button onClick={handleCancel} variant="outline" size="sm" className="gap-2">
              <X size={16} weight="bold" />
              Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="space-y-2">
        {connectors.length === 0 && !isAdding && !editingId && (
          <p className="text-sm text-muted-foreground text-center py-8">
            No custom connectors added yet
          </p>
        )}

        {connectors.map((connector) => (
          <Card key={connector.id} className="p-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium">{connector.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {connector.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground break-all">
                  {connector.endpoint}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Method: {connector.method} {connector.apiKey && '• API Key configured'}
                </p>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleStartEdit(connector)}
                >
                  <Pencil size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(connector.id)}
                >
                  <Trash size={14} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
