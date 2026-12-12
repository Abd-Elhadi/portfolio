/**
 * Milestones for the journey visualization. Labels describe chapters, not
 * residence history or travel. Coordinates are approximate longitude and
 * latitude of the country or state, used only to place abstract points.
 */
export type JourneyStop = {
  id: string;
  place: string;
  chapter: string;
  detail: string;
  lon: number;
  lat: number;
};

export const journey: JourneyStop[] = [
  {
    id: "chad",
    place: "Chad",
    chapter: "Roots",
    detail: "Where I'm from. Arabic and French come with it.",
    lon: 18.7,
    lat: 15.4,
  },
  {
    id: "egypt",
    place: "Egypt",
    chapter: "Foundations",
    detail:
      "B.S. in Computer Science and AI at Cairo University, then professional software engineering.",
    lon: 31.2,
    lat: 30.0,
  },
  {
    id: "iowa",
    place: "Iowa",
    chapter: "Graduate study",
    detail: "M.S. in Computer Science at Maharishi International University.",
    lon: -91.96,
    lat: 41.0,
  },
  {
    id: "california",
    place: "California",
    chapter: "Current chapter",
    detail: "Building and looking for the next engineering team in the Bay Area.",
    lon: -122.0,
    lat: 37.4,
  },
];
