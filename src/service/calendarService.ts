import { apiRequest } from "@/lib/api/client";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  all_day: boolean;
  event_type: string;
  course_id?: string;
  assignment_id?: string;
  created_at?: string;
}

export const calendarService = {
  /**
   * Fetch all calendar events for the authenticated user.
   */
  async getEvents(): Promise<CalendarEvent[]> {
    try {
      const response = await apiRequest<CalendarEvent[]>("GET", "/api/calendar");
      return Array.isArray(response) ? response : [];
    } catch (error) {
      console.error("Error fetching calendar events:", error);
      return [];
    }
  },

  /**
   * Create a new manual calendar event (Academic Layer).
   */
  async createEvent(eventData: Omit<CalendarEvent, "id" | "created_at">): Promise<any> {
    try {
      const response = await apiRequest<any>("POST", "/api/calendar", eventData);
      return response;
    } catch (error) {
      console.error("Error creating calendar event:", error);
      throw error;
    }
  },

  /**
   * Delete a calendar event.
   */
  async deleteEvent(eventId: string): Promise<any> {
    try {
      const response = await apiRequest<any>("DELETE", `/api/calendar/${eventId}`);
      return response;
    } catch (error) {
      console.error("Error deleting calendar event:", error);
      throw error;
    }
  }
};
