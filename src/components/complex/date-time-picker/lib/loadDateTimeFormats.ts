import { store } from "../../../../structure";
import { LoadDateFormatsProps } from "../DateTime.types";
import { dateTimeActions } from "../DateTimeReducer";

export default function loadDateTimeFormats({ dateFormat, timeFormat, dateTimeFormat }: LoadDateFormatsProps) {
  if (dateFormat) {
    store.dispatch(dateTimeActions.setDateFormat(dateFormat));
  }
  if (timeFormat) {
    store.dispatch(dateTimeActions.setTimeFormat(timeFormat));
  }
  if (dateTimeFormat) {
    store.dispatch(dateTimeActions.setDateTimeFormat(dateTimeFormat));
  }
}
