export type ToastFunction = (props: { 
  title?: string; 
  description?: string; 
  variant?: "default" | "destructive" 
}) => void;