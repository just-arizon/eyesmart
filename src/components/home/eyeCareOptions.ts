export type EyeCareOption = {
  id: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  alt: string;
  subject: string;
  message: string;
};

export const WHATSAPP_NUMBER = "2348119808229";
export const EMAIL = "eyesmartvisionfoundation@gmail.com";

export const eyeCareOptions: EyeCareOption[] = [
  {
    id: "glasses",
    title: "I need glasses",
    description:
      "Find out how to access an eye examination, prescription and suitable glasses.",
    cta: "Enquire about glasses",
    image: "/care-glasses.webp",
    alt: "A young Nigerian adult trying on prescription glasses",
    subject: "Enquiry about glasses",
    message:
      "Hello EyeSmart, I would like to know how to access an eye examination and glasses.",
  },
  {
    id: "cataract",
    title: "I need cataract support",
    description:
      "Learn how to access a specialist assessment, cataract referral and available support options.",
    cta: "Enquire about cataract support",
    image: "/care-cataract.webp",
    alt: "An older Nigerian adult speaking with an eye specialist",
    subject: "Enquiry about cataract support",
    message:
      "Hello EyeSmart, I would like to know about cataract assessment, referral and support options.",
  },
  {
    id: "outreach",
    title: "I want to organise an outreach",
    description:
      "Work with EyeSmart to bring eye screening and vision care to your school, workplace or community.",
    cta: "Request an outreach",
    image: "/care-outreach.webp",
    alt: "People attending a community eye screening",
    subject: "Outreach request",
    message:
      "Hello EyeSmart, I would like to discuss an eye screening outreach for my school, workplace or community.",
  },
  {
    id: "someone-else",
    title: "I'm enquiring for someone else",
    description:
      "Get guidance on the next steps for a family member, friend or someone in your care.",
    cta: "Contact EyeSmart",
    image: "/care-family.webp",
    alt: "A family member accompanying an older adult to an eye clinic",
    subject: "Enquiry for someone else",
    message:
      "Hello EyeSmart, I would like guidance on eye care for someone I know.",
  },
];