/** Represents an event in the system */
export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  category: string;
  capacity: number;
  registeredCount: number;
  imageUrl?: string;
}
