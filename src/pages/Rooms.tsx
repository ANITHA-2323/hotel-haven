import { useState, useMemo } from 'react';
import { RoomCard } from '@/components/RoomCard';
import { Room, RoomType } from '@/types/hotel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

import roomsData from '@/data/rooms.json';

const rooms: Room[] = roomsData.rooms as Room[];
const roomTypes: RoomType[] = roomsData.roomTypes;

export default function Rooms() {
  const [typeFilter, setTypeFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 700]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesType = typeFilter === 'all' || room.type === typeFilter;
      const matchesPrice = room.price >= priceRange[0] && room.price <= priceRange[1];
      return matchesType && matchesPrice;
    });
  }, [typeFilter, priceRange]);

  const clearFilters = () => {
    setTypeFilter('all');
    setPriceRange([0, 700]);
  };

  const hasActiveFilters = typeFilter !== 'all' || priceRange[0] > 0 || priceRange[1] < 700;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-hotel text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 animate-fade-in-up">
            Our <span className="text-accent">Rooms</span> & Suites
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto animate-fade-in-up delay-100">
            Discover our collection of elegantly designed accommodations, each offering unique comfort and luxury for your perfect stay.
          </p>
        </div>
      </section>

      {/* Filters & Rooms */}
      <section className="section-padding">
        <div className="container-hotel">
          {/* Filter Toggle (Mobile) */}
          <div className="lg:hidden mb-6">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full justify-between"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </span>
              {hasActiveFilters && (
                <span className="bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                  Active
                </span>
              )}
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside
              className={`lg:w-72 shrink-0 ${
                showFilters ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="bg-card p-6 rounded-xl shadow-hotel sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    Filters
                  </h2>
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4 mr-1" />
                      Clear
                    </Button>
                  )}
                </div>

                {/* Room Type Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Room Type</Label>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range Filter */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Price Range</Label>
                    <span className="text-sm text-muted-foreground">
                      ${priceRange[0]} - ${priceRange[1]}
                    </span>
                  </div>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={700}
                    step={10}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>$0</span>
                    <span>$700+</span>
                  </div>
                </div>

                {/* Results Count */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{filteredRooms.length}</span> of {rooms.length} rooms
                  </p>
                </div>
              </div>
            </aside>

            {/* Rooms Grid */}
            <div className="flex-1">
              {filteredRooms.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg mb-4">
                    No rooms match your filters.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredRooms.map((room, index) => (
                    <div
                      key={room.id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <RoomCard room={room} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
