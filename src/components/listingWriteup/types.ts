export type WriteupImage = {
  photoIndex: number;
  alt: string;
};

export type WriteupSplitSection = {
  title: string;
  paragraphs: string[];
  image?: WriteupImage;
  extraImages?: WriteupImage[];
  /** Desktop image side. Copy stays first on mobile. */
  imageSide?: "left" | "right";
};

export type WriteupBedroom = {
  name: string;
  details: string;
};

/** A "Where you'll sleep" card (Guesty homes). */
export type WriteupSleepingRoom = {
  name: string;
  /** "1 king bed, 2 single beds" */
  details: string;
  /** Room photo from Guesty's bedroom layout (a fixed image). */
  photo?: { url: string; alt: string };
};

/** A "Tour the home" card: living room, kitchen, bath, gym, ... */
export type WriteupLayoutRoom = WriteupSleepingRoom & {
  type?: string;
};

export type WriteupFloor = {
  label: string;
  note?: string;
  /** Hide the floor kicker for compact one-level homes. */
  hideLabel?: boolean;
  bedrooms: WriteupBedroom[];
};

export type WriteupWalkthrough = {
  reelId: string;
  title: string;
  /** When set, play this Vimeo on the page instead of the Instagram embed. */
  vimeoVideoId?: string;
};

export type ListingWriteupContent = {
  intro: {
    paragraphs: string[];
    highlights: string[];
    photos?: WriteupImage[];
  };
  walkthrough?: WriteupWalkthrough;
  residence?: WriteupSplitSection;
  location?: WriteupSplitSection;
  /** Optional scan cards for location. Used by the compact write-up only. */
  locationGroups?: { title: string; paragraphs: string[] }[];
  /** Airbnb-style "Getting around", split out of location when we have it. */
  gettingAround?: { paragraphs: string[] };
  bedrooms?: {
    title: string;
    summary?: string;
    photos?: WriteupImage[];
    floors: WriteupFloor[];
    /** Photo cards per room; replaces `floors` when present. */
    sleeping?: WriteupSleepingRoom[];
    /** Guesty living rooms, kitchen, baths and other spaces (not bedrooms). */
    layout?: WriteupLayoutRoom[];
    footnote?: string;
  };
  service?: {
    title: string;
    lead: string[];
    body: string[];
    photo?: WriteupImage;
  };
  stay?: {
    title: string;
    includedTitle: string;
    included: string[];
    requestTitle: string;
    request: string[];
    closing?: string;
  };
  other?: {
    title: string;
    guestAccess?: string[];
    notes?: string[];
    registration?: string[];
  };
};
