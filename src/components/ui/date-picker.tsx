
import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerProps {
  selected?: Date
  onSelect: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

export function DatePicker({
  selected,
  onSelect,
  placeholder = "Pick a date",
  className,
}: DatePickerProps) {
  // Force component to update when selected date changes
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(selected);
  const [open, setOpen] = React.useState(false);
  
  React.useEffect(() => {
    setSelectedDate(selected);
  }, [selected]);

  const handleSelect = React.useCallback((date: Date | undefined) => {
    setSelectedDate(date);
    onSelect(date);
    if (date) setOpen(false);
  }, [onSelect]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start text-left font-normal border border-input bg-background",
            !selectedDate && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-gray-500" />
          {selectedDate ? format(selectedDate, "MMMM do, yyyy") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-auto p-0 bg-white shadow-lg rounded-md border border-gray-200 pointer-events-auto" 
        align="start"
        sideOffset={4}
        alignOffset={0}
        side="top"
        avoidCollisions={true}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onClick={(e) => e.stopPropagation()}
      >
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleSelect}
          initialFocus
          className="pointer-events-auto bg-white"
          captionLayout="dropdown-buttons"
        />
      </PopoverContent>
    </Popover>
  )
}
