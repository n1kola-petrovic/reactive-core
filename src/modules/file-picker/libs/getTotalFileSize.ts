import { File } from "../FilePicker.types";
export const getTotalFileSize = (files: File[]) => {
  var totalSize = 0;

  for (var i = 0; i < files.length; i++) {
    totalSize += files[i]?.size || 0;
  }

  return totalSize / (1024 * 1024);
};
