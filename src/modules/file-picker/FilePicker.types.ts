import { DocumentPickerOptions } from "expo-document-picker";

export interface File {
  name: string;
  uri: string;
  mimeType?: string;
  size?: number;
}
export interface FilePickerProps extends DocumentPickerOptions {
  maxFileSizeInMB?: number;
}
