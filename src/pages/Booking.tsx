import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { format, addDays, differenceInDays } from 'date-fns';
import { Calendar as CalendarIcon, CheckCircle, User, Mail, Phone, BedDouble, LogIn } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

import { Room, Booking } from '@/types/hotel';
import { generateBookingId, saveBooking, isValidEmail, isValidPhone } from '@/lib/bookingUtils';
import roomsData from '@/data/rooms.json';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

const rooms: Room[] = roomsData.rooms as Room[];

interface FormData {
  name: string;
  email: string;
  phone: string;
  roomId: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  roomId?: string;
  dates?: string;
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preselectedRoom = searchParams.get('room');
  const { user } = useAuth();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    roomId: preselectedRoom || '',
  });

  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const availableRooms = rooms.filter((room) => room.available);
  const selectedRoom = rooms.find((room) => room.id === formData.roomId);

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const totalPrice = selectedRoom && nights > 0 ? selectedRoom.price * nights : 0;

  // Prefill user data if logged in
  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const { data } = await supabase
          .from('profiles')
          .select('full_name, phone')
          .eq('user_id', user.id)
          .single();
        
        if (data) {
          setFormData((prev) => ({
            ...prev,
            name: data.full_name || '',
            email: user.email || '',
            phone: data.phone || '',
          }));
        } else {
          setFormData((prev) => ({
            ...prev,
            email: user.email || '',
          }));
        }
      };
      fetchProfile();
    }
  }, [user]);

  useEffect(() => {
    if (preselectedRoom) {
      setFormData((prev) => ({ ...prev, roomId: preselectedRoom }));
    }
  }, [preselectedRoom]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.roomId) {
      newErrors.roomId = 'Please select a room';
    }

    if (!checkIn || !checkOut) {
      newErrors.dates = 'Please select check-in and check-out dates';
    } else if (checkIn >= checkOut) {
      newErrors.dates = 'Check-out date must be after check-in date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields correctly.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const bookingId = generateBookingId();
      
      const booking: Booking = {
        id: bookingId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        roomId: formData.roomId,
        roomName: selectedRoom!.name,
        checkIn: format(checkIn!, 'yyyy-MM-dd'),
        checkOut: format(checkOut!, 'yyyy-MM-dd'),
        totalPrice,
        nights,
        createdAt: new Date().toISOString(),
      };

      // Save to database if logged in
      if (user) {
        const { error } = await supabase.from('bookings').insert({
          booking_id: bookingId,
          user_id: user.id,
          guest_name: formData.name.trim(),
          guest_email: formData.email.trim(),
          guest_phone: formData.phone.trim(),
          room_id: formData.roomId,
          room_name: selectedRoom!.name,
          check_in: format(checkIn!, 'yyyy-MM-dd'),
          check_out: format(checkOut!, 'yyyy-MM-dd'),
          nights,
          price_per_night: selectedRoom!.price,
          total_price: totalPrice,
        });

        if (error) {
          throw error;
        }
      } else {
        // Save to localStorage for guests
        saveBooking(booking);
      }

      setConfirmedBooking(booking);
      setShowConfirmation(true);
    } catch (error) {
      toast({
        title: 'Booking Failed',
        description: 'There was an error processing your booking. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    navigate(user ? '/dashboard' : '/');
  };

  const today = new Date();
  const minCheckOut = checkIn ? addDays(checkIn, 1) : addDays(today, 1);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-hotel text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in-up">
            Book Your <span className="text-accent">Stay</span>
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto animate-fade-in-up delay-100">
            Complete your reservation in just a few steps and experience the luxury of GrandAzure Hotel.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section-padding">
        <div className="container-hotel max-w-4xl">
          {/* Login Prompt for Guests */}
          {!user && (
            <div className="mb-6 bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-center justify-between gap-4 animate-fade-in-up">
              <div className="flex items-center gap-3">
                <LogIn className="h-5 w-5 text-accent flex-shrink-0" />
                <p className="text-sm text-foreground">
                  <span className="font-medium">Sign in</span> to save your booking and manage reservations easily.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="flex-shrink-0">
                <Link to="/auth">Sign In</Link>
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Form Fields */}
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-card p-6 rounded-xl shadow-hotel space-y-6">
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    Guest Information
                  </h2>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={cn(errors.name && 'border-destructive')}
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={cn(errors.email && 'border-destructive')}
                    />
                    {errors.email && (
                      <p className="text-destructive text-sm">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={cn(errors.phone && 'border-destructive')}
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="bg-card p-6 rounded-xl shadow-hotel space-y-6">
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    Reservation Details
                  </h2>

                  {/* Room Selection */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-muted-foreground" />
                      Select Room <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.roomId}
                      onValueChange={(value) => handleInputChange('roomId', value)}
                    >
                      <SelectTrigger className={cn(errors.roomId && 'border-destructive')}>
                        <SelectValue placeholder="Choose a room" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableRooms.map((room) => (
                          <SelectItem key={room.id} value={room.id}>
                            {room.name} - ${room.price}/night
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.roomId && (
                      <p className="text-destructive text-sm">{errors.roomId}</p>
                    )}
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Check-in */}
                    <div className="space-y-2">
                      <Label>Check-in Date <span className="text-destructive">*</span></Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !checkIn && 'text-muted-foreground',
                              errors.dates && 'border-destructive'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkIn ? format(checkIn, 'PPP') : 'Select date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkIn}
                            onSelect={(date) => {
                              setCheckIn(date);
                              if (date && checkOut && date >= checkOut) {
                                setCheckOut(undefined);
                              }
                              setErrors((prev) => ({ ...prev, dates: undefined }));
                            }}
                            disabled={(date) => date < today}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Check-out */}
                    <div className="space-y-2">
                      <Label>Check-out Date <span className="text-destructive">*</span></Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full justify-start text-left font-normal',
                              !checkOut && 'text-muted-foreground',
                              errors.dates && 'border-destructive'
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkOut ? format(checkOut, 'PPP') : 'Select date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkOut}
                            onSelect={(date) => {
                              setCheckOut(date);
                              setErrors((prev) => ({ ...prev, dates: undefined }));
                            }}
                            disabled={(date) => date < minCheckOut}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  {errors.dates && (
                    <p className="text-destructive text-sm">{errors.dates}</p>
                  )}
                </div>
              </div>

              {/* Booking Summary */}
              <div className="lg:col-span-2">
                <div className="bg-card p-6 rounded-xl shadow-hotel sticky top-24 space-y-6">
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    Booking Summary
                  </h2>

                  {selectedRoom ? (
                    <div className="space-y-4">
                      <div className="pb-4 border-b border-border">
                        <h3 className="font-semibold text-foreground">{selectedRoom.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">{selectedRoom.type} Room</p>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Price per night</span>
                          <span className="font-medium">${selectedRoom.price}</span>
                        </div>
                        {checkIn && checkOut && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Check-in</span>
                              <span className="font-medium">{format(checkIn, 'MMM d, yyyy')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Check-out</span>
                              <span className="font-medium">{format(checkOut, 'MMM d, yyyy')}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Duration</span>
                              <span className="font-medium">{nights} night{nights !== 1 ? 's' : ''}</span>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="pt-4 border-t border-border">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-foreground">Total</span>
                          <span className="font-serif text-2xl font-bold text-accent">
                            ${totalPrice}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      Select a room to see pricing details.
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="w-full btn-gold text-base"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By booking, you agree to our terms and conditions.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <DialogTitle className="text-center font-serif text-2xl">
              Booking Confirmed!
            </DialogTitle>
            <DialogDescription className="text-center">
              Your reservation has been successfully completed.
            </DialogDescription>
          </DialogHeader>

          {confirmedBooking && (
            <div className="space-y-4 py-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
                <p className="font-mono font-bold text-lg text-accent">
                  {confirmedBooking.id}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Room</span>
                  <span className="font-medium">{confirmedBooking.roomName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Guest</span>
                  <span className="font-medium">{confirmedBooking.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Check-in</span>
                  <span className="font-medium">{confirmedBooking.checkIn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Check-out</span>
                  <span className="font-medium">{confirmedBooking.checkOut}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-semibold">Total Paid</span>
                  <span className="font-bold text-accent">${confirmedBooking.totalPrice}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                A confirmation email has been sent to {confirmedBooking.email}
              </p>
            </div>
          )}

          <Button onClick={handleCloseConfirmation} className="w-full btn-primary">
            Return to Home
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
