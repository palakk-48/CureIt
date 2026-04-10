// src/data/mockData.js

export const clients = [
  { id: "#23456", name: "Amit Upadhyay", age: 25, status: "Active", joinDate: "10 Aug 2024", objective: "Energy Levels", phone: "+91 8877456312", avatar: "AU", color: "#6C63FF" },
  { id: "#95116", name: "Deepika Roy", age: 39, status: "Inactive", joinDate: "10 Aug 2024", objective: "Weight Management", phone: "+91 9987459123", avatar: "DR", color: "#FF6584" },
  { id: "#65211", name: "Peter Jonson", age: 36, status: "Active", joinDate: "12 Jul 2024", objective: "PCOD, Pregnancy", phone: "+91 7982124056", avatar: "PJ", color: "#43B89C" },
  { id: "#81347", name: "Vedika Gaur", age: 32, status: "Active", joinDate: "10 Aug 2024", objective: "Diabetes, Weight Management", phone: "+91 9987456311", avatar: "VG", color: "#F7B731" },
  { id: "#21475", name: "Pooja Jain", age: 29, status: "Active", joinDate: "10 Aug 2024", objective: "Weight Management", phone: "+91 8787456154", avatar: "PJ2", color: "#FC5C7D" },
  { id: "#28513", name: "Prateek Garg", age: 45, status: "Inactive", joinDate: "10 Aug 2024", objective: "Diabetes, Gastro", phone: "+91 9747456211", avatar: "PG", color: "#45AAF2" },
  { id: "#63214", name: "Anjali Singh", age: 61, status: "Active", joinDate: "10 Aug 2024", objective: "Weight Management", phone: "+91 937453651", avatar: "AS", color: "#A55EEA" },
  { id: "#44521", name: "Rohit Sharma", age: 34, status: "Active", joinDate: "05 Sep 2024", objective: "Muscle Gain", phone: "+91 9812345670", avatar: "RS", color: "#26de81" },
  { id: "#77810", name: "Kavita Mehta", age: 42, status: "Active", joinDate: "18 Jul 2024", objective: "Thyroid, Weight Management", phone: "+91 9934567812", avatar: "KM", color: "#fd9644" },
  { id: "#33129", name: "Suresh Nair", age: 55, status: "Inactive", joinDate: "22 Jun 2024", objective: "Heart Health", phone: "+91 9845671234", avatar: "SN", color: "#4b7bec" },
];

export const appointments = [
  { id: 1, client: "Poonam Jian", age: 36, time: "10:00-10:00 Am", date: "15 Aug 2024", status: "pending", avatar: "PJ", color: "#FC5C7D" },
  { id: 2, client: "Shilpa Verma", age: 43, time: "01:00-02:00 Pm", date: "15 Aug 2024", status: "pending", avatar: "SV", color: "#6C63FF" },
  { id: 3, client: "Amit Upadhyay", age: 25, time: "10:00-10:30 am", date: "15 Aug 2024", status: "upcoming", week: "4th week", avatar: "AU", color: "#43B89C" },
  { id: 4, client: "Shilpa Jain", age: 46, time: "11:00-11:30 am", date: "15 Aug 2024", status: "upcoming", week: "5th week", avatar: "SJ", color: "#F7B731" },
  { id: 5, client: "Mohsin Khan", age: 51, time: "03:00-03:30 pm", date: "15 Aug 2024", status: "upcoming", week: "12th week", avatar: "MK", color: "#45AAF2" },
];

export const pendingDiets = [
  { id: 1, client: "Poonam Jain", date: "15 Aug 2024", chart: "3rd chart", avatar: "PJ", color: "#FC5C7D", badge: "achiever" },
  { id: 2, client: "Vaishali Jha", date: "15 Aug 2024", chart: "11th chart", avatar: "VJ", color: "#6C63FF", badge: "striver" },
  { id: 3, client: "Gaurav Deka", date: "16 Aug 2024", chart: "7th chart", avatar: "GD", color: "#43B89C", badge: "explorer" },
  { id: 4, client: "Seema Hooda", date: "16 Aug 2024", chart: "2nd chart", avatar: "SH", color: "#F7B731", badge: "achiever" },
];

export const clientsGrowthData = [
  { month: "Mar", clients: 8 },
  { month: "Apr", clients: 12 },
  { month: "May", clients: 18 },
  { month: "Jun", clients: 14 },
  { month: "Jul", clients: 16 },
  { month: "Aug", clients: 10 },
];

export const followUps = [
  {
    id: 1,
    client: "Amit Upadhyay",
    age: 25,
    date: "5 Aug 2024",
    meal: "Green beetroot salad",
    mealTime: "Ate Breakfast at 8:00 am.",
    badge: "achiever",
    avatar: "AU",
    color: "#43B89C",
  },
  {
    id: 2,
    client: "Rupali Gupta",
    age: 29,
    date: "5 Aug 2024",
    meal: "Oatmeal with berries",
    mealTime: "Ate Breakfast at 7:30 am.",
    badge: "striver",
    avatar: "RG",
    color: "#A55EEA",
  },
];

export const stats = {
  todayAppointments: 3,
  pendingDiets: 5,
  appointmentRequests: 4,
  activeClients: 27,
  totalClients: 198,
};

export const dietPlans = [
  {
    id: 1,
    client: "Amit Upadhyay",
    age: 25,
    plan: "High Energy Diet",
    calories: 2200,
    meals: ["Oats + Banana", "Dal Rice + Salad", "Chicken + Veggies", "Nuts & Fruits"],
    status: "Active",
    startDate: "10 Aug 2024",
    week: 4,
    avatar: "AU",
    color: "#43B89C",
  },
  {
    id: 2,
    client: "Vedika Gaur",
    age: 32,
    plan: "Diabetic Management",
    calories: 1800,
    meals: ["Idli + Sambhar", "Brown Rice + Dal", "Grilled Fish", "Green Tea + Almonds"],
    status: "Active",
    startDate: "10 Aug 2024",
    week: 3,
    avatar: "VG",
    color: "#F7B731",
  },
  {
    id: 3,
    client: "Deepika Roy",
    age: 39,
    plan: "Weight Loss Plan",
    calories: 1500,
    meals: ["Smoothie", "Salad + Soup", "Grilled Paneer", "Fruits"],
    status: "Pending",
    startDate: "10 Aug 2024",
    week: 2,
    avatar: "DR",
    color: "#FF6584",
  },
  {
    id: 4,
    client: "Pooja Jain",
    age: 29,
    plan: "Balanced Nutrition",
    calories: 1900,
    meals: ["Poha + Tea", "Roti + Sabzi", "Rice + Dal", "Sprouts"],
    status: "Active",
    startDate: "10 Aug 2024",
    week: 5,
    avatar: "PJ2",
    color: "#FC5C7D",
  },
];

export const messages = [
  { id: 1, from: "Amit Upadhyay", text: "Can I replace oats with upma?", time: "9:42 AM", unread: true, avatar: "AU", color: "#43B89C" },
  { id: 2, from: "Vedika Gaur", text: "Feeling great this week!", time: "8:15 AM", unread: true, avatar: "VG", color: "#F7B731" },
  { id: 3, from: "Pooja Jain", text: "Can you share the new diet chart?", time: "Yesterday", unread: false, avatar: "PJ2", color: "#FC5C7D" },
  { id: 4, from: "Peter Jonson", text: "My weight dropped 2 kgs!", time: "Yesterday", unread: false, avatar: "PJ", color: "#6C63FF" },
];
