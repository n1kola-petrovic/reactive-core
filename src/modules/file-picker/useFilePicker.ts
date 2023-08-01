import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";

import { File, FilePickerProps } from "./FilePicker.types";
import { getTotalFileSize } from "./libs";
import { useAlert } from "../../components";
export const useFilePicker = ({
  type = "*/*",
  copyToCacheDirectory = false,
  multiple = false,
  maxFileSizeInMB,
}: FilePickerProps) => {
  const { danger } = useAlert();
  const [selectedFiles, setSelectedFiles] = useState<File[] | undefined>(undefined);

  const pickDocument = async (uploadDocument?: (files: File | File[]) => void) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type,
        copyToCacheDirectory,
        multiple,
      });

      if (!result.canceled && result.assets) {
        const files: File[] = [];
        result.assets.forEach((asset) => {
          files.push({
            name: asset.name,
            uri: asset.uri,
            mimeType: asset.mimeType,
            size: asset.size,
          });
        });
        if (maxFileSizeInMB && getTotalFileSize(files) > maxFileSizeInMB) {
          // Displaying an alert for a file that is too large
          throw new Error(`File is too large! File size should be less than ${maxFileSizeInMB}MB.`);
        }
        uploadDocument && uploadDocument(multiple ? files : files[0]);
        setSelectedFiles(files);
      }
    } catch (err: any) {
      danger({ message: err?.message || "Error while picking file." });
    }
  };
  const removeFiles = () => setSelectedFiles(undefined);

  return {
    selectedFiles: multiple ? selectedFiles : selectedFiles?.[0],
    pickDocument,
    removeFiles,
  };
};
