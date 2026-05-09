export const USERS = [
  {
    id: 1, role: "student", name: "Arjun Menon", email: "arjun@student.com", password: "student123",
    course: "B.Tech Computer Science", year: "3rd Year", rollNo: "CS21B047", avatar: "AM",
    phone: "+91 9876543210", college: "Lakshya Academy",
  },
  {
    id: 2, role: "student", name: "Priya Nair", email: "priya@student.com", password: "student123",
    course: "BCA", year: "2nd Year", rollNo: "BCA22B012", avatar: "PN",
    phone: "+91 9876543211", college: "Lakshya Academy",
  },
  {
    id: 3, role: "faculty", name: "Dr. Suresh Kumar", email: "faculty@lakshya.com", password: "faculty123",
    department: "Computer Science", employeeId: "FAC001", avatar: "SK",
    phone: "+91 9876543212", college: "Lakshya Academy",
  },
];

export const NOTIFICATIONS = [
  { id: 1, title: "Assignment Due", message: "Web Development assignment due tomorrow.", time: "2 hours ago", read: false, type: "warning" },
  { id: 2, title: "New Result Published", message: "Mid-semester exam results are now available.", time: "5 hours ago", read: false, type: "success" },
  { id: 3, title: "Holiday Notice", message: "College will remain closed on May 12th.", time: "1 day ago", read: true, type: "info" },
  { id: 4, title: "Fee Reminder", message: "Last date for fee payment is May 20th.", time: "2 days ago", read: true, type: "warning" },
  { id: 5, title: "Seminar Invitation", message: "AI & ML Seminar on May 15th at 10 AM.", time: "3 days ago", read: true, type: "info" },
];

export const ENQUIRIES = [
  {
    id: 1, studentId: 1, studentName: "Arjun Menon", rollNo: "CS21B047", course: "B.Tech Computer Science",
    subject: "Library Book Extension", message: "I would like to request an extension for the books I borrowed.",
    status: "Resolved", date: "2025-05-01", response: "Your library extension has been approved for 7 more days.",
  },
  {
    id: 2, studentId: 1, studentName: "Arjun Menon", rollNo: "CS21B047", course: "B.Tech Computer Science",
    subject: "Attendance Issue", message: "My attendance for April is incorrectly marked. I was present on April 15th but it shows absent.",
    status: "Pending", date: "2025-05-05", response: null,
  },
  {
    id: 3, studentId: 2, studentName: "Priya Nair", rollNo: "BCA22B012", course: "BCA",
    subject: "Scholarship Application", message: "I want to apply for the merit scholarship for this academic year.",
    status: "In Review", date: "2025-05-03", response: "We have received your application and it is under review.",
  },
  {
    id: 4, studentId: 2, studentName: "Priya Nair", rollNo: "BCA22B012", course: "BCA",
    subject: "Course Material Request", message: "Please provide study materials for the upcoming exams.",
    status: "Resolved", date: "2025-04-28", response: "Study materials have been uploaded to the student portal.",
  },
];

export const CHATBOT_RESPONSES = {
  greeting: ["Hello! How can I help you today?", "Hi there! What can I assist you with?"],
  attendance: ["Your attendance is updated every Monday. Contact your class coordinator for discrepancies."],
  fee: ["Fee payments can be made online via the payment portal. Deadline is May 20th."],
  result: ["Results are published on the notice board and student portal after evaluation."],
  library: ["Library is open 9 AM - 6 PM on weekdays. You can borrow up to 3 books at a time."],
  enquiry: ["You can raise an enquiry from your dashboard. Faculty will respond within 2 working days."],
  default: ["I'm sorry, I didn't understand that. Try asking about attendance, fees, results, library, or enquiries."],
};
