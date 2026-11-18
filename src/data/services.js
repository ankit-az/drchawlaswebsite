import { BookOpen, MessagesSquare, RefreshCw, Stethoscope } from 'lucide-react'

export const services = [
  {
    id: 'initial-consultation',
    title: 'Initial Consultation',
    icon: Stethoscope,
    description:
      'A detailed first conversation in which your health concerns and history are discussed with the consultant.',
    enquiry: 'Hello, I would like to enquire about an initial consultation.',
  },
  {
    id: 'follow-up-consultation',
    title: 'Follow-up Consultation',
    icon: RefreshCw,
    description:
      'Ongoing conversations to review how you are doing and to discuss any further guidance from the consultant.',
    enquiry: 'Hello, I would like to enquire about a follow-up consultation.',
  },
  {
    id: 'medicine-information',
    title: 'Medicine Information',
    icon: BookOpen,
    description:
      'Educational information about homeopathic medicines and how they are prepared, for learning rather than self-prescription.',
    enquiry: 'Hello, I have a question about homeopathic medicine information.',
  },
  {
    id: 'general-enquiries',
    title: 'General Enquiries',
    icon: MessagesSquare,
    description:
      'Questions about consultations, availability or anything you have read on this website. We are happy to help.',
    enquiry: 'Hello, I have a general enquiry.',
  },
]
