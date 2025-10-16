export interface Course {
  id: string;
  title: string;
  icon?: string;
  teachers: string[];
  level?: string;
  className?: string;
  completion?: number; 
}
