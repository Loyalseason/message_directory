export interface Message {
  id: string;
  text: string;
  timestamp: string;
  sender: string;
}

export interface Directory {
  id: string;
  name: string;
  icon: string;
  color: string;
  messages: Message[];
}

export const directories: Directory[] = [
  {
    id: '1', name: 'You', icon: '👤', color: '#ebb748',
    messages: [
      { id: '1', text: 'Remember to drink water today 💧', timestamp: '10:30 AM', sender: 'Reminder' },
      { id: '2', text: 'Weekly review: great progress on your goals this week!', timestamp: 'Yesterday', sender: 'Journal' },
      { id: '3', text: 'Gym session at 6pm — do not skip leg day!', timestamp: 'Mon', sender: 'Reminder' },
      { id: '4', text: 'You have a dentist appointment on Thursday at 2pm.', timestamp: 'Sun', sender: 'Calendar' },
      { id: '5', text: 'Read 20 pages of your book before bed tonight.', timestamp: 'Sat', sender: 'Goal Tracker' },
    ],
  },
  {
    id: '2', name: 'Home', icon: '🏠', color: '#4A95BD',
    messages: [
      { id: '6', text: "Don't forget to buy milk and eggs on the way home!", timestamp: '10:30 AM', sender: 'Mom' },
      { id: '7', text: 'Dinner at 7pm tonight — I made your favourite.', timestamp: '8:15 AM', sender: 'Dad' },
      { id: '8', text: 'Can you water the plants? I will be back late.', timestamp: 'Yesterday', sender: 'Sister' },
      { id: '9', text: 'The internet bill is due this Friday, please pay it.', timestamp: 'Mon', sender: 'Dad' },
      { id: '10', text: 'Plumber is coming Saturday morning between 9 and 11.', timestamp: 'Sun', sender: 'Mom' },
    ],
  },
  {
    id: '3', name: 'Love', icon: '❤️', color: '#C75083',
    messages: [
      { id: '11', text: 'Good morning! Thinking of you ❤️', timestamp: '9:00 AM', sender: 'Partner' },
      { id: '12', text: 'Movie night this Friday? I will pick the snacks 🍿', timestamp: 'Yesterday', sender: 'Partner' },
      { id: '13', text: 'That restaurant you like just opened a new location downtown!', timestamp: 'Mon', sender: 'Partner' },
      { id: '14', text: 'Can you call me when you get a chance? Miss your voice.', timestamp: 'Sun', sender: 'Partner' },
    ],
  },
  {
    id: '4', name: 'Family', icon: '👨‍👩‍👧‍👦', color: '#7A5AC4',
    messages: [
      { id: '15', text: 'Family reunion on Sunday at grandpa\'s place! Bring a dish.', timestamp: '2:00 PM', sender: 'Uncle' },
      { id: '16', text: "Grandma's birthday is next week — we are doing a surprise dinner.", timestamp: 'Yesterday', sender: 'Aunt' },
      { id: '17', text: 'Can someone pick up Grandma from the airport on Friday at 4pm?', timestamp: 'Mon', sender: 'Uncle' },
      { id: '18', text: 'Sending everyone the family photo album link shortly!', timestamp: 'Sun', sender: 'Cousin' },
      { id: '19', text: 'Do not forget to RSVP for the reunion by Wednesday.', timestamp: 'Sat', sender: 'Aunt' },
    ],
  },
  {
    id: '5', name: 'Friends', icon: '🤝', color: '#EB8232',
    messages: [
      { id: '20', text: 'Party on Saturday night at my place! 🎉 Starts at 8pm.', timestamp: '11:00 AM', sender: 'Alex' },
      { id: '21', text: 'Want to grab coffee this week? I have news to share!', timestamp: 'Yesterday', sender: 'Jordan' },
      { id: '22', text: 'Did you watch the game last night? Unbelievable ending!', timestamp: 'Mon', sender: 'Marcus' },
      { id: '23', text: 'We are planning a camping trip next month — you in?', timestamp: 'Sun', sender: 'Alex' },
      { id: '24', text: 'Happy belated birthday! Sorry I missed it 🎂', timestamp: 'Sat', sender: 'Jordan' },
    ],
  },
  {
    id: '6', name: 'School', icon: '📚', color: '#37AD8C',
    messages: [
      { id: '25', text: 'Assignment 3 is due this Friday by 11:59pm. No extensions.', timestamp: '8:00 AM', sender: 'Professor' },
      { id: '26', text: 'Study group meeting at 3pm in the library, room 204.', timestamp: 'Yesterday', sender: 'Classmate' },
      { id: '27', text: 'Midterm exam has been moved to next Tuesday morning.', timestamp: 'Mon', sender: 'Professor' },
      { id: '28', text: 'Notes from today\'s lecture are uploaded on D2L.', timestamp: 'Sun', sender: 'Classmate' },
      { id: '29', text: 'Office hours are cancelled this week. Email for questions.', timestamp: 'Sat', sender: 'Professor' },
    ],
  },
];