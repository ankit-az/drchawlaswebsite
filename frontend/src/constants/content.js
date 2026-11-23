import { Wind, Sparkles, Salad, Flower2, Baby, Moon, Bone, Scissors, HeartPulse } from "lucide-react";

// Areas people commonly consult a homeopath about. Written as "care for",
// never as guaranteed cures.
export const CONCERNS = [
  { icon: Sparkles, title: "Skin", items: ["Eczema", "Acne", "Psoriasis", "Urticaria"] },
  { icon: Wind, title: "Allergies & breathing", items: ["Allergic rhinitis", "Sinusitis", "Recurrent cough & cold"] },
  { icon: Salad, title: "Digestion", items: ["Acidity", "IBS", "Constipation"] },
  { icon: Flower2, title: "Women's health", items: ["Irregular cycles", "PCOS", "Menopausal complaints"] },
  { icon: Baby, title: "Children", items: ["Frequent infections", "Low appetite", "Tonsillitis"] },
  { icon: Moon, title: "Stress & sleep", items: ["Anxiety", "Sleeplessness", "Headaches & migraine"] },
  { icon: Scissors, title: "Hair & scalp", items: ["Hair fall", "Dandruff", "Alopecia"] },
  { icon: Bone, title: "Joints & muscles", items: ["Joint pain", "Back & neck pain", "Arthritis"] },
  { icon: HeartPulse, title: "Lifestyle", items: ["Thyroid", "Weight concerns", "Long-standing complaints"] },
];

export const STEPS = [
  {
    title: "Book your slot",
    text: "Call or WhatsApp us, or send the booking form. We'll confirm a time that suits you.",
  },
  {
    title: "Detailed consultation",
    text: "Dr. Chawla takes a full history covering your symptoms, lifestyle, sleep, diet and temperament, because homeopathy treats the whole person.",
  },
  {
    title: "Your personalised remedy",
    text: "You receive remedies chosen for you, with clear dosage instructions and simple diet and lifestyle guidance.",
  },
  {
    title: "Regular follow-ups",
    text: "Progress is reviewed at each visit and the prescription is adjusted as you improve.",
  },
];

export const PRINCIPLES = [
  { title: "Whole-person care", text: "Treatment is based on you as an individual, not only on the name of the condition." },
  { title: "Gentle remedies", text: "Homeopathic medicines are given in small doses and suit children, adults and elders alike." },
  { title: "Time to listen", text: "Consultations are unhurried, so every detail of your case is heard and understood." },
  { title: "Honest guidance", text: "You'll know what to expect from treatment, and when another kind of care is the better choice." },
];

export const FAQS = [
  {
    q: "How do I book an appointment?",
    a: "Call or WhatsApp 83769 43013, or fill in the booking form on this site. The form opens WhatsApp with your details already filled in, so you only need to press send.",
  },
  {
    q: "Do you offer online consultations?",
    a: "Yes. Choose \"Online\" when you book and we'll arrange a call at a convenient time.",
  },
  {
    q: "How long does the first consultation take?",
    a: "The first visit is the most detailed because it covers your full history, so allow extra time for it. Follow-ups are shorter.",
  },
  {
    q: "Can I continue my current medicines?",
    a: "Please don't stop any prescribed medicine on your own. Bring your reports and current prescriptions to the consultation and the doctor will advise you.",
  },
  {
    q: "Is homeopathy suitable for children?",
    a: "Homeopathic remedies are commonly prescribed for children. Dr. Chawla will assess your child and advise what is appropriate.",
  },
];
