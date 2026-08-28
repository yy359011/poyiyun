export interface StatItem {
  id: string;
  value: string;
  number: number;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

export interface ServiceFeature {
  title: string;
  desc: string;
  tags?: string[];
}

export interface ProductService {
  id: string;
  key: 'case' | 'meeting' | 'notice';
  title: string;
  subtitle: string;
  badge: string;
  desc: string;
  features: ServiceFeature[];
  highlightMetrics: {
    label: string;
    val: string;
  }[];
  interactiveDemoType: 'timeline' | 'vote_stream' | 'multi_channel';
}

export interface RoleCollaborator {
  id: string;
  roleKey: 'manager' | 'creditor' | 'judge';
  roleName: string;
  title: string;
  subtitle: string;
  avatarText: string;
  painPoints: string[];
  coreValues: string[];
  workbenchModules: {
    name: string;
    status: string;
    desc: string;
    icon: string;
  }[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleTitle: string;
  orgName: string;
  orgType: string;
  avatar: string;
  badge: string;
  rating: number;
  quote: string;
  caseHighlights: string;
  tags: string[];
  stats: {
    label: string;
    value: string;
  };
}

export interface NavItem {
  name: string;
  href: string;
  badge?: string;
  isHot?: boolean;
}

export interface ContactBookingForm {
  name: string;
  phone: string;
  orgType: string;
  orgName: string;
  caseScale: string;
  neededServices: string[];
  remark: string;
}
