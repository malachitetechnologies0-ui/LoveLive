export type UserCard = {
  id: string;
  name: string;
  language: string;
  status: 'online' | 'away';
  image: string;
};

export const users: UserCard[] = [
  {
    id: '1',
    name: 'Ananya',
    language: 'Hindi / English',
    status: 'online',
    image: 'https://i.pravatar.cc/240?img=47',
  },
  {
    id: '2',
    name: 'Priya',
    language: 'Punjabi / Hindi',
    status: 'online',
    image: 'https://i.pravatar.cc/240?img=32',
  },
  {
    id: '3',
    name: 'Meera',
    language: 'Tamil / English',
    status: 'away',
    image: 'https://i.pravatar.cc/240?img=44',
  },
  {
    id: '4',
    name: 'Sana',
    language: 'Urdu / Hindi',
    status: 'online',
    image: 'https://i.pravatar.cc/240?img=49',
  },
  {
    id: '5',
    name: 'Ishita',
    language: 'Bengali / English',
    status: 'away',
    image: 'https://i.pravatar.cc/240?img=25',
  },
];
