/**
 * Leadership: a selection is shown on the About page, everyone on /leadership.
 *
 * `name` is left empty until the person's full name is supplied - cards then show the
 * role only, and no named Person is added to the site's search data. `bio` is optional.
 */
export type TeamMember = {
  role: string;
  image: string;
  /** Published as a founder (vs. a team member) in the site's search data. */
  founder?: boolean;
  name?: string;
  /** Also-known-as name, published in search data only. */
  alias?: string;
  bio?: string;
  /** Work address shown under the person's role. */
  email?: string;
  /** Vertical focus when the photo is cropped, e.g. "50% 30%". */
  focus?: string;
};

export const team: TeamMember[] = [
  {
    name: "Lethabo Scofield",
    email: "scofield@olyxee.com",
    role: "Founder & Chief Executive Officer",
    founder: true,
    image: "/team/ceo.webp",
    focus: "50% 40%",
  },
  {
    name: "Alisha Fatima",
    email: "alisha.fatima@olyxee.com",
    role: "Head of Engineering & Delivery",
    image: "/team/head-of-engineering.webp",
    focus: "50% 30%",
  },
  {
    name: "Tshiamiso Moeng",
    email: "tshiamiso.moeng@olyxee.com",
    role: "Chief Financial Officer",
    image: "/team/cfo.webp",
    focus: "50% 25%",
  },
  {
    name: "Zamokuhle Mazibuko",
    email: "zamokuhle.mazibuko@olyxee.com",
    role: "Chief Technology Officer",
    image: "/team/cto.webp",
    focus: "50% 25%",
  },
  {
    name: "Jack Maluleke",
    email: "jack.maluleke@olyxee.com",
    role: "Head of Business Development & Partnerships",
    image: "/team/head-of-business-development.webp",
    focus: "50% 20%",
  },
];
