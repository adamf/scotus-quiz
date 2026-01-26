import { Metadata } from "next";
import { Case } from "@/lib/types";
import { decodeAnswers } from "@/lib/sharing";
import { calculateResults, restoreCasesFromIds } from "@/lib/quiz";
import casesData from "@/data/cases.json";
import ResultsClient from "./ResultsClient";

const allCases = casesData as Case[];

interface PageProps {
  searchParams: Promise<{ r?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const encoded = params.r;

  // Default metadata for non-shared results
  const defaultMetadata: Metadata = {
    title: "Your Results - Supreme Court Quiz",
    description:
      "See how your judicial philosophy compares to the Supreme Court. Discover which constitutional amendments align with your values.",
    openGraph: {
      title: "Supreme Court Quiz Results",
      description:
        "See how your judicial philosophy compares to the Supreme Court.",
      type: "website",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Supreme Court Quiz Results",
      description:
        "See how your judicial philosophy compares to the Supreme Court.",
      images: ["/og-image.png"],
    },
  };

  if (!encoded) {
    return defaultMetadata;
  }

  // Try to decode the shared results
  const answers = decodeAnswers(encoded, allCases);
  if (!answers || answers.length === 0) {
    return defaultMetadata;
  }

  const caseIds = answers.map((a) => a.caseId);
  const cases = restoreCasesFromIds(caseIds, allCases);
  if (!cases) {
    return defaultMetadata;
  }

  // Calculate results for metadata
  const results = calculateResults(cases, answers);
  const agreementPercent = Math.round(results.overallAgreement);

  const totalExpand = results.amendments.reduce(
    (sum, a) => sum + a.expandCount,
    0
  );
  const totalLimit = results.amendments.reduce(
    (sum, a) => sum + a.limitCount,
    0
  );
  const total = totalExpand + totalLimit;
  const expandPercent = total > 0 ? Math.round((totalExpand / total) * 100) : 50;

  const title = `I agreed with the Supreme Court ${agreementPercent}% of the time!`;
  const description = `I sided with expanding rights ${expandPercent}% of the time. Take the Supreme Court Quiz to see how your judicial philosophy compares!`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ResultsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return <ResultsClient encodedParam={params.r} />;
}
