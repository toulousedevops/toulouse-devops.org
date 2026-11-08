export interface Talk {
  title: string;
  speaker: string;
  duration: number;
}

export interface Location {
  name: string;
  address: string;
  city: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate: string;
  location: Location;
  talks: Talk[];
  tags: string[];
  meetupUrl: string;
  status: 'upcoming' | 'past';
  image?: string;
  /**
   * Set when the event is hosted by a third party (e.g. a talk in a
   * conference track). The JSON-LD then names this organizer and omits
   * the free-entry offer, since access depends on the host's ticketing.
   */
  externalOrganizer?: {
    name: string;
    url: string;
  };
}

export interface EventsData {
  events: Event[];
}
