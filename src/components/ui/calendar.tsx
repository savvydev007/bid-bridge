
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, CaptionProps, useNavigation } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

// Define extended caption props interface to type the properties we need
interface CustomCaptionProps extends CaptionProps {
  displayMonth: Date;
}

function CustomCaption({ displayMonth }: CustomCaptionProps) {
  const { goToMonth } = useNavigation();
  const currentYear = displayMonth.getFullYear();
  const currentMonthIndex = displayMonth.getMonth();
  
  // Create years array from 1950 to 2050 (100-year range for certifications)
  const years = Array.from({ length: 101 }, (_, i) => 1950 + i);
  
  // Month names for display in the select
  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    const newMonth = parseInt(e.target.value);
    const newDate = new Date(displayMonth);
    newDate.setMonth(newMonth);
    
    if (goToMonth) {
      goToMonth(newDate);
    }
  };
  
  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    const newYear = parseInt(e.target.value);
    const newDate = new Date(displayMonth);
    newDate.setFullYear(newYear);
    
    if (goToMonth) {
      goToMonth(newDate);
    }
  };

  return (
    <div className="flex justify-center gap-2 relative items-center px-8" onClick={(e) => e.stopPropagation()}>
      <select
        value={currentMonthIndex}
        onChange={handleMonthChange}
        className="h-8 px-2 rounded border border-gray-300 text-sm font-medium bg-white z-[2100] cursor-pointer appearance-auto min-w-[100px]"
        aria-label="Select month"
        onClick={(e) => e.stopPropagation()}
      >
        {months.map((month, index) => (
          <option key={month} value={index}>
            {month}
          </option>
        ))}
      </select>

      <select
        value={currentYear}
        onChange={handleYearChange}
        className="h-8 px-2 rounded border border-gray-300 text-sm font-medium bg-white z-[2100] cursor-pointer appearance-auto min-w-[80px]"
        aria-label="Select year"
        onClick={(e) => e.stopPropagation()}
      >
        {years.map(year => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 pointer-events-auto", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-[#007bff] text-white hover:bg-[#004aad] hover:text-white focus:bg-[#007bff] focus:text-white",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
        Caption: CustomCaption,
      }}
      captionLayout="dropdown-buttons"
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
