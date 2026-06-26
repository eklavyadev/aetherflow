export type Currency = 'INR' | 'USD' | 'EUR';
export type BillingCycle = 'monthly' | 'annual';
export type PlanId = 'starter' | 'professional' | 'enterprise';

export interface PricingConfig {
  baseRate: number;
  regionalMultiplier: number;
  annualDiscount: number;
}

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  metric: string;
  iconName: string; // reference to SVG rendering
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface MetricItem {
  id: number;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface WorkflowStep {
  id: number;
  label: string;
  description: string;
  icon: string;
  color: string;
}
