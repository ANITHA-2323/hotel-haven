import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Star, Award, Clock, Shield, ArrowRight, Wifi, Utensils, Dumbbell, Sparkles } from 'lucide-react';

// Import images
import heroImage from '@/assets/hero-hotel.jpg';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomFamily from '@/assets/room-family.jpg';

const features = [
  {
    icon: Star,
    title: '5-Star Service',
    description: 'Experience world-class hospitality with our dedicated staff.',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in luxury accommodations.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock concierge and room service.',
  },
  {
    icon: Shield,
    title: 'Best Price Guarantee',
    description: 'We match any comparable rate you find.',
  },
];

const amenities = [
  { icon: Wifi, label: 'Free High-Speed WiFi' },
  { icon: Utensils, label: 'Fine Dining Restaurant' },
  { icon: Dumbbell, label: 'Fitness Center' },
  { icon: Sparkles, label: 'Spa & Wellness' },
];

const featuredRooms = [
  {
    id: 'deluxe-king',
    name: 'Deluxe King Room',
    price: 199,
    image: roomDeluxe,
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    price: 349,
    image: roomSuite,
  },
  {
    id: 'family-room',
    name: 'Family Room',
    price: 279,
    image: roomFamily,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        
        <div className="container-hotel relative z-10 py-20">
          <div className="max-w-2xl space-y-6 animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 bg-accent/20 text-accent rounded-full text-sm font-medium backdrop-blur-sm">
              Welcome to GrandAzure
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Experience <span className="text-accent">Luxury</span> Like Never Before
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-lg">
              Discover the perfect blend of elegance and comfort at GrandAzure Hotel. 
              Where every stay becomes an unforgettable journey.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="btn-gold text-base px-8">
                <Link to="/booking">Book Your Stay</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link to="/rooms">Explore Rooms</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose <span className="text-accent">GrandAzure</span>
            </h2>
            <p className="text-muted-foreground">
              We pride ourselves on providing exceptional experiences that exceed your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-card p-6 rounded-xl shadow-hotel hover:shadow-hotel-lg transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="section-padding">
        <div className="container-hotel">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Featured <span className="text-accent">Rooms</span>
              </h2>
              <p className="text-muted-foreground max-w-lg">
                Choose from our selection of elegantly designed rooms and suites.
              </p>
            </div>
            <Button asChild variant="outline" className="group">
              <Link to="/rooms">
                View All Rooms
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <Link
                key={room.id}
                to={`/booking?room=${room.id}`}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="card-hotel overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-serif text-xl font-semibold text-primary-foreground">
                        {room.name}
                      </h3>
                      <p className="text-primary-foreground/80 text-sm mt-1">
                        From <span className="text-accent font-semibold">${room.price}</span> / night
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="section-padding bg-primary">
        <div className="container-hotel">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                World-Class <span className="text-accent">Amenities</span>
              </h2>
              <p className="text-primary-foreground/70 mb-8">
                Enjoy our extensive range of facilities designed to make your stay comfortable and memorable.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-3 p-4 bg-primary-foreground/5 rounded-lg"
                  >
                    <amenity.icon className="h-6 w-6 text-accent" />
                    <span className="text-primary-foreground text-sm font-medium">
                      {amenity.label}
                    </span>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="btn-gold mt-8">
                <Link to="/rooms">Discover More</Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src={roomSuite}
                alt="Luxury Suite"
                className="rounded-xl shadow-hotel-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-lg shadow-hotel-gold">
                <p className="font-serif text-2xl font-bold">200+</p>
                <p className="text-sm">Luxury Rooms</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-hotel text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Experience <span className="text-accent">Luxury</span>?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Book your stay today and discover why GrandAzure is the preferred choice for discerning travelers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="btn-gold text-base px-8">
              <Link to="/booking">Book Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
