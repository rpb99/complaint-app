import { create } from 'zustand';

export interface Complaint {
  id: number;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'closed';
}

const mockComplaints: Complaint[] = [
  {
    id: 1,
    subject: 'Complaint 1',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    status: 'open',
  },
  {
    id: 2,
    subject: 'Complaint 2',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    status: 'in_progress',
  },
  {
    id: 3,
    subject: 'Complaint 3',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    status: 'closed',
  },
];

const useComplaintStore = create((set) => ({
  complaints: mockComplaints as Complaint[],
  addComplaint: (complaint: Omit<Complaint, 'id' | 'status'>) =>
    set((state: { complaints: Complaint[] }) => ({
      complaints: [
        ...state.complaints,
        {
          id: state.complaints.length + 1,
          status: 'open',
          ...complaint,
        },
      ],
    })),
}));

export default useComplaintStore;
