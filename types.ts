
export interface BookingResponse {
  status: 'confirmed' | 'unavailable' | 'closed' | 'error';
  message: string;
  details?: {
    parsedDate?: string;
    isBusinessHours?: boolean;
    isConflict?: boolean;
  };
}

export interface BookedSlot {
  start: string; // ISO String
  end: string;   // ISO String
}

export interface ParseResult {
  isoDate: string;
  explanation: string;
}
