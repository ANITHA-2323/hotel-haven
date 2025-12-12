import { Link } from 'react-router-dom';
import { Room } from '@/types/hotel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Wifi, Snowflake, Tv, Wine, Lock, Coffee, Users } from 'lucide-react';

// Import room images
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomFamily from '@/assets/room-family.jpg';
import roomStandard from '@/assets/room-standard.jpg';

const facilityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  ac: <Snowflake className="h-4 w-4" />,
  tv: <Tv className="h-4 w-4" />,
  minibar: <Wine className="h-4 w-4" />,
  safe: <Lock className="h-4 w-4" />,
  breakfast: <Coffee className="h-4 w-4" />,
};

const roomImages: Record<string, string> = {
  'deluxe-king': roomDeluxe,
  'executive-suite': roomSuite,
  'family-room': roomFamily,
  'standard-double': roomStandard,
  'premium-twin': roomDeluxe,
  'presidential-suite': roomSuite,
};

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const imageUrl = roomImages[room.id] || roomStandard;

  return (
    <div className="card-hotel group">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageUrl}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        
        {/* Availability Badge */}
        <Badge
          className={`absolute top-4 right-4 ${
            room.available
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-destructive hover:bg-destructive/90'
          }`}
        >
          {room.available ? 'Available' : 'Booked'}
        </Badge>

        {/* Price Tag */}
        <div className="absolute bottom-4 left-4">
          <span className="text-primary-foreground font-serif text-2xl font-bold">
            ${room.price}
          </span>
          <span className="text-primary-foreground/80 text-sm"> / night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
              {room.name}
            </h3>
            <Badge variant="outline" className="shrink-0 capitalize">
              {room.type}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
            {room.description}
          </p>
        </div>

        {/* Room Info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {room.maxGuests} Guests
          </span>
          <span>{room.size}</span>
        </div>

        {/* Facilities */}
        <div className="flex flex-wrap gap-2">
          {room.facilities.slice(0, 5).map((facility) => (
            <div
              key={facility}
              className="flex items-center gap-1.5 px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground"
              title={facility}
            >
              {facilityIcons[facility]}
              <span className="capitalize">{facility}</span>
            </div>
          ))}
          {room.facilities.length > 5 && (
            <div className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground">
              +{room.facilities.length - 5} more
            </div>
          )}
        </div>

        {/* Action Button */}
        <Button
          asChild
          className={`w-full ${room.available ? 'btn-primary' : ''}`}
          variant={room.available ? 'default' : 'outline'}
          disabled={!room.available}
        >
          <Link to={room.available ? `/booking?room=${room.id}` : '#'}>
            {room.available ? 'Book Now' : 'Not Available'}
          </Link>
        </Button>
      </div>
    </div>
  );
}
