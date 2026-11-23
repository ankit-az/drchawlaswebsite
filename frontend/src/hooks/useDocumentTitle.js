import { useEffect } from "react";
import { CLINIC } from "../constants/clinic";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${CLINIC.name}` : CLINIC.name;
  }, [title]);
}
