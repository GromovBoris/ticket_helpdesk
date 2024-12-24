"use client";

import ErrorPageContent, {
  TErrorPageProps,
} from "~/app/_components/errorPageContent";

export default function Error(props: TErrorPageProps) {
  return <ErrorPageContent {...props} />;
}
