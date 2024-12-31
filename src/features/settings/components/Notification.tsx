'use client'

import { useState } from 'react'
import { Bell, MessageSquare, Package, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Notification = {
  id: number
  type: 'message' | 'delivery' | 'alert'
  content: string
  time: string
}

const initialNotifications: Notification[] = [
  { id: 1, type: 'message', content: 'New message from Alice', time: '5 min ago' },
  { id: 2, type: 'delivery', content: 'Your package has been delivered', time: '2 hours ago' },
  { id: 3, type: 'alert', content: 'System maintenance scheduled', time: '1 day ago' },
]

export default function NotificationCard() {
  const [notifications, setNotifications] = useState(initialNotifications)

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter(notification => notification.id !== id))
  }

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'message':
        return <MessageSquare className="h-4 w-4" />
      case 'delivery':
        return <Package className="h-4 w-4" />
      case 'alert':
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        {notifications.length === 0 ? (
          <p className="text-center text-gray-500">No new notifications</p>
        ) : (
          <ul className="space-y-4">
            {notifications.map((notification) => (
              <li key={notification.id} className="flex items-start space-x-4 bg-gray-50 p-3 rounded-lg">
                <div className={`flex-shrink-0 rounded-full p-2 ${notification.type === 'message' ? 'bg-blue-100 text-blue-600' :
                    notification.type === 'delivery' ? 'bg-green-100 text-green-600' :
                      'bg-yellow-100 text-yellow-600'
                  }`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-medium text-gray-900">{notification.content}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0"
                  onClick={() => removeNotification(notification.id)}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Dismiss</span>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

