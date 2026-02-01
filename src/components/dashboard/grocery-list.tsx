'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Download, Printer } from 'lucide-react'

interface GroceryItem {
  name: string
  quantity: string
  category: string
}

interface GroceryListProps {
  items: GroceryItem[]
}

export function GroceryList({ items }: GroceryListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())

  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, GroceryItem[]>)

  const toggleItem = (itemName: string) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(itemName)) {
      newChecked.delete(itemName)
    } else {
      newChecked.add(itemName)
    }
    setCheckedItems(newChecked)
  }

  const copyToClipboard = () => {
    const text = Object.entries(groupedItems)
      .map(([category, categoryItems]) => {
        const itemList = categoryItems
          .map(item => `  - ${item.name}${item.quantity ? ` ${item.quantity}` : ''}`)
          .join('\n')
        return `${category}:\n${itemList}`
      })
      .join('\n\n')

    navigator.clipboard.writeText(text)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              Weekly Grocery List
            </CardTitle>
            <CardDescription>
              All ingredients needed for this week&apos;s meal plan
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={copyToClipboard}>
              <Download className="mr-2 h-4 w-4" />
              Copy List
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                {category}
              </h3>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 p-2 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox
                      checked={checkedItems.has(item.name)}
                      onCheckedChange={() => toggleItem(item.name)}
                    />
                    <span className={checkedItems.has(item.name) ? 'line-through text-muted-foreground' : ''}>
                      {item.name}
                      {item.quantity && (
                        <span className="text-muted-foreground ml-1">({item.quantity})</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t">
          <p className="text-sm text-muted-foreground text-center">
            {checkedItems.size} of {items.length} items checked
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
