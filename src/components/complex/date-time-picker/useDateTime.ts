import moment from "moment";

import { dateTimeActions } from "./DateTimeReducer";
import { useAppDispatch, useAppSelector } from "../../../structure";

export const useDateTime = () => {
  const { dateFormat, timeFormat, dateTimeFormat } = useAppSelector(({ dateTime }) => dateTime);
  const dispatch = useAppDispatch();
  const setDefaultDateFormat = (format: string) => {
    dispatch(dateTimeActions.setDateFormat(format));
  };
  const setDefaultTimeFormat = (format: string) => {
    dispatch(dateTimeActions.setTimeFormat(format));
  };
  const setDefaultDateTimeFormat = (format: string) => {
    dispatch(dateTimeActions.setDateTimeFormat(format));
  };
  const formatDate = (date: Date, format?: string) => moment.utc(date).format(format || dateFormat);
  const formatTime = (date: Date, format?: string) => moment.utc(date).format(format || timeFormat);
  const formatDateTime = (date: Date, format?: string) => moment.utc(date).format(format || dateTimeFormat);
  return {
    formatDate,
    formatTime,
    formatDateTime,
    defaultDateFormat: dateFormat,
    defaultTimeFormat: timeFormat,
    defaultDateTimeFormat: `${dateFormat} ${timeFormat}`,
    setDefaultDateFormat,
    setDefaultTimeFormat,
    setDefaultDateTimeFormat,
  };
};
