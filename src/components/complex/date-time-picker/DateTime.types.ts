export interface DateTimePickerProps {
  value?: Date;
  minDate?: Date;
  maxDate?: Date;
  onChange?: (date: Date) => any;
  dateDisplayFormat?: string;
  mode?: "time" | "date" | "datetime";
  minuteInterval?: 1 | 2 | 3 | 4 | 5 | 6 | 10 | 12 | 15 | 20 | 30;
  label?: string;
  message?: string;
  state?: "danger" | "success" | "warning";
  isOptional?: boolean;
  disabled?: boolean;
}

export interface LoadDateFormatsProps {
  dateFormat?: string;
  timeFormat?: string;
  dateTimeFormat?: string;
}
