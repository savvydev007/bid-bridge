
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Calendar as CalendarIcon, Trash2, LoaderCircle } from 'lucide-react';
import { format } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';

interface AvailabilitySectionProps {
  teamMemberId: string | null;
}

interface Availability {
  id: string;
  start_date: string;
  end_date: string;
  all_day: boolean;
}

const AvailabilitySection: React.FC<AvailabilitySectionProps> = ({ teamMemberId }) => {
  const queryClient = useQueryClient();
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [allDay, setAllDay] = useState(false);
  
  // Fetch availability
  const { data: availabilities, isLoading } = useQuery({
    queryKey: ['team-member-availability', teamMemberId],
    queryFn: async () => {
      if (!teamMemberId) return [];
      
      const { data, error } = await supabase
        .from('team_member_availability')
        .select('*')
        .eq('team_member_id', teamMemberId)
        .order('start_date', { ascending: false });
      
      if (error) throw error;
      return data as Availability[];
    },
    enabled: !!teamMemberId
  });
  
  // Add availability
  const addAvailability = useMutation({
    mutationFn: async () => {
      if (!teamMemberId || !startDate || !endDate) return;
      
      const { data, error } = await supabase
        .from('team_member_availability')
        .insert({
          team_member_id: teamMemberId,
          start_date: startDate.toISOString(),
          end_date: endDate.toISOString(),
          all_day: allDay
        })
        .select();
      
      if (error) throw error;
      return data[0];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-availability', teamMemberId] });
      setStartDate(undefined);
      setEndDate(undefined);
      setAllDay(false);
      toast.success('Availability added successfully');
    },
    onError: (error) => {
      console.error('Error adding availability:', error);
      toast.error('Failed to add availability');
    }
  });
  
  // Delete availability
  const deleteAvailability = useMutation({
    mutationFn: async (availabilityId: string) => {
      const { error } = await supabase
        .from('team_member_availability')
        .delete()
        .eq('id', availabilityId);
      
      if (error) throw error;
      return availabilityId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-member-availability', teamMemberId] });
      toast.success('Availability deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting availability:', error);
      toast.error('Failed to delete availability');
    }
  });
  
  const handleAddAvailability = () => {
    if (!startDate || !endDate) {
      toast.error('Please select both start and end dates');
      return;
    }
    
    if (startDate > endDate) {
      toast.error('Start date cannot be after end date');
      return;
    }
    
    addAvailability.mutate();
  };

  if (!teamMemberId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Availability Calendar</CardTitle>
          <CardDescription>
            Save the basic information first to set availability.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Availability Calendar</CardTitle>
        <CardDescription>
          Set availability for specific dates and times
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">
              Start Date *
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !startDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "PPP") : <span>Select start date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              End Date *
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !endDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, "PPP") : <span>Select end date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Switch
            id="all-day"
            checked={allDay}
            onCheckedChange={setAllDay}
          />
          <Label htmlFor="all-day">All day availability</Label>
        </div>
        
        <Button 
          onClick={handleAddAvailability}
          disabled={!startDate || !endDate || addAvailability.isPending}
          className="bg-[#004aad] hover:bg-[#004aad]/90"
        >
          {addAvailability.isPending && <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />}
          <Plus className="w-4 h-4 mr-2" />
          Add Availability
        </Button>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3">Available Dates</h3>
          {isLoading ? (
            <div className="flex items-center justify-center h-20">
              <LoaderCircle className="w-6 h-6 animate-spin text-[#004aad]" />
              <span className="ml-2">Loading availability...</span>
            </div>
          ) : availabilities && availabilities.length > 0 ? (
            <div className="space-y-3">
              {availabilities.map((availability) => (
                <div key={availability.id} className="flex items-center justify-between p-3 rounded border">
                  <div className="flex items-center">
                    <CalendarIcon className="w-5 h-5 mr-3 text-[#004aad]" />
                    <div>
                      <p className="font-medium">
                        {format(new Date(availability.start_date), "PPP")} 
                        {' - '} 
                        {format(new Date(availability.end_date), "PPP")}
                      </p>
                      <p className="text-sm text-gray-500">
                        {availability.all_day ? 'All day' : 'Partial day'}
                      </p>
                    </div>
                  </div>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Availability</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this availability? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => deleteAvailability.mutate(availability.id)}
                          className="bg-red-500 hover:bg-red-600"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No availability set yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AvailabilitySection;
