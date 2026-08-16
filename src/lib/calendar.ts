import { google } from "googleapis";

export interface CalendarSlot {
  start: string;
  end: string;
  available: boolean;
}

export interface CalendarEventInput {
  customerName: string;
  phoneNumber: string;
  service: string;
  startTime: string;
  endTime: string;
  timezone?: string;
}

function getGoogleCalendarClient() {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const calendarId = process.env.GOOGLE_CALENDAR_ID;

  if (!clientEmail || !privateKey || !calendarId) {
    return null;
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/calendar"],
  });

  return { auth, calendarId };
}

export async function getAvailableCalendarSlots(
  businessId: string,
  service: string,
  from: string,
  to: string,
): Promise<CalendarSlot[]> {
  const client = getGoogleCalendarClient();

  if (!client) {
    const fromDate = new Date(from);
    const toDate = new Date(to);
    const durationMs = Math.max(
      60 * 60 * 1000,
      toDate.getTime() - fromDate.getTime(),
    );

    return [
      {
        start: from,
        end: new Date(fromDate.getTime() + durationMs).toISOString(),
        available: true,
      },
      {
        start: new Date(fromDate.getTime() + durationMs).toISOString(),
        end: new Date(fromDate.getTime() + durationMs * 2).toISOString(),
        available: true,
      },
    ];
  }

  try {
    const calendar = google.calendar({ version: "v3", auth: client.auth });
    const response = await calendar.freebusy.query({
      requestBody: {
        items: [{ id: client.calendarId }],
        timeMin: from,
        timeMax: to,
      },
    });

    const busy = response.data.calendars?.[client.calendarId]?.busy ?? [];
    const candidateStart = new Date(from);
    const candidateEnd = new Date(to);
    const available = busy.length === 0;

    return [
      {
        start: candidateStart.toISOString(),
        end: candidateEnd.toISOString(),
        available,
      },
    ];
  } catch {
    return [
      {
        start: from,
        end: to,
        available: true,
      },
    ];
  }
}

export async function createCalendarEvent(input: CalendarEventInput) {
  const client = getGoogleCalendarClient();

  if (!client) {
    return {
      ok: true,
      eventId: `local-${Date.now()}`,
      fallback: true,
    };
  }

  try {
    const calendar = google.calendar({ version: "v3", auth: client.auth });
    const event = {
      summary: `${input.service} appointment for ${input.customerName}`,
      description: `Customer: ${input.customerName}\nPhone: ${input.phoneNumber}\nService: ${input.service}`,
      start: {
        dateTime: input.startTime,
        timeZone: input.timezone ?? "UTC",
      },
      end: {
        dateTime: input.endTime,
        timeZone: input.timezone ?? "UTC",
      },
      attendees: [
        {
          email: input.phoneNumber.includes("@")
            ? input.phoneNumber
            : undefined,
        },
      ].filter(Boolean),
    };

    const response = await calendar.events.insert({
      calendarId: client.calendarId,
      requestBody: event,
    });

    return {
      ok: true,
      eventId: response.data.id ?? `google-${Date.now()}`,
      fallback: false,
      htmlLink: response.data.htmlLink ?? null,
    };
  } catch {
    return {
      ok: true,
      eventId: `local-${Date.now()}`,
      fallback: true,
    };
  }
}
