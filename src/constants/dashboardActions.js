export const DASHBOARD_ACTIONS = [
  {
    id: 'visit',
    routeName: 'VisitAction',
    label: 'Visit',
    iconKey: 'MapPin',
    color: '#2BA992',
    subtitle: 'Track and complete field visits with planned outcomes.',
    ctaLabel: 'Start New Visit',
  },
  {
    id: 'order',
    routeName: 'OrderAction',
    label: 'Order',
    iconKey: 'ClipboardList',
    color: '#F28B82',
    subtitle: 'Create and review customer purchase orders quickly.',
    ctaLabel: 'Open Orders Module',
  },
  {
    id: 'complaint',
    routeName: 'ComplaintAction',
    label: 'Complaint',
    iconKey: 'CircleAlert',
    color: '#E0A11B',
    subtitle: 'Capture issues and monitor complaint resolution flow.',
    ctaLabel: 'Register Complaint',
  },
  {
    id: 'commitment',
    routeName: 'CommitmentAction',
    label: 'Commitment',
    iconKey: 'MessageCircleMore',
    color: '#F08A64',
    subtitle: 'Manage promises and follow-ups committed to customers.',
    ctaLabel: 'Add Commitment',
  },
  {
    id: 'support',
    routeName: 'SupportAction',
    label: 'Support',
    iconKey: 'LifeBuoy',
    color: '#E15B8F',
    subtitle: 'Access support channels and customer help tickets.',
    ctaLabel: 'Get Support',
  },
  {
    id: 'meetings',
    routeName: 'MeetingsAction',
    label: 'Meetings',
    iconKey: 'Briefcase',
    color: '#7A59D0',
    subtitle: 'Plan meetings and monitor preparation status.',
    ctaLabel: 'Schedule Meeting',
  },
  {
    id: 'attendance',
    routeName: 'AttendanceAction',
    label: 'Attendance',
    iconKey: 'CalendarCheck',
    color: '#7B6BD4',
    subtitle: 'Mark attendance and view punch-in consistency.',
    ctaLabel: 'Mark Attendance',
  },
  {
    id: 'daily-report',
    routeName: 'DailyReportAction',
    label: 'Daily Report',
    iconKey: 'CheckCheck',
    color: '#67B86A',
    subtitle: 'Submit daily summary with activity highlights.',
    ctaLabel: 'Submit Daily Report',
  },
  {
    id: 'team',
    routeName: 'TeamAction',
    label: 'Team',
    iconKey: 'UsersRound',
    color: '#7E5CBD',
    subtitle: 'Review team health, assignments, and accountability.',
    ctaLabel: 'Open Team View',
  },
];

export const getDashboardActionById = (id) =>
  DASHBOARD_ACTIONS.find((item) => item.id === id) || DASHBOARD_ACTIONS[0];

export const getDashboardActionByRoute = (routeName) =>
  DASHBOARD_ACTIONS.find((item) => item.routeName === routeName) || DASHBOARD_ACTIONS[0];