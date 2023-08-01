import { NoResultsProps } from "./Dropdown.types";
import { Paragraph } from "../../basic";

const NoResults = ({ isShowing, message = "No results for given input" }: NoResultsProps) => {
  return <>{isShowing && <Paragraph>{message}</Paragraph>}</>;
};
export default NoResults;
