import { Case, JusticeVotes } from "./types";
import justiceVotesData from "@/data/justice-votes.json";

const justiceVotes = justiceVotesData as unknown as Record<string, JusticeVotes>;

/**
 * Enriches cases with justice vote data where available
 */
export function enrichCasesWithJusticeVotes(cases: Case[]): Case[] {
  return cases.map((c) => {
    const votes = justiceVotes[c.id];
    if (votes) {
      return { ...c, justiceVotes: votes };
    }
    return c;
  });
}

/**
 * Justice information for display
 */
export const justiceInfo: Record<string, { fullName: string; years: string; appointedBy: string }> = {
  // Warren Court era
  Warren: { fullName: "Earl Warren", years: "1953-1969", appointedBy: "Eisenhower" },
  Black: { fullName: "Hugo Black", years: "1937-1971", appointedBy: "FDR" },
  Douglas: { fullName: "William O. Douglas", years: "1939-1975", appointedBy: "FDR" },
  Frankfurter: { fullName: "Felix Frankfurter", years: "1939-1962", appointedBy: "FDR" },
  Harlan: { fullName: "John M. Harlan II", years: "1955-1971", appointedBy: "Eisenhower" },
  Brennan: { fullName: "William Brennan", years: "1956-1990", appointedBy: "Eisenhower" },
  Stewart: { fullName: "Potter Stewart", years: "1958-1981", appointedBy: "Eisenhower" },
  White: { fullName: "Byron White", years: "1962-1993", appointedBy: "JFK" },
  Goldberg: { fullName: "Arthur Goldberg", years: "1962-1965", appointedBy: "JFK" },
  Fortas: { fullName: "Abe Fortas", years: "1965-1969", appointedBy: "LBJ" },
  Marshall: { fullName: "Thurgood Marshall", years: "1967-1991", appointedBy: "LBJ" },

  // Burger Court era
  Burger: { fullName: "Warren Burger", years: "1969-1986", appointedBy: "Nixon" },
  Blackmun: { fullName: "Harry Blackmun", years: "1970-1994", appointedBy: "Nixon" },
  Powell: { fullName: "Lewis Powell", years: "1972-1987", appointedBy: "Nixon" },
  Rehnquist: { fullName: "William Rehnquist", years: "1972-2005", appointedBy: "Nixon/Reagan" },
  Stevens: { fullName: "John Paul Stevens", years: "1975-2010", appointedBy: "Ford" },
  "O'Connor": { fullName: "Sandra Day O'Connor", years: "1981-2006", appointedBy: "Reagan" },

  // Rehnquist/Roberts Court era
  Scalia: { fullName: "Antonin Scalia", years: "1986-2016", appointedBy: "Reagan" },
  Kennedy: { fullName: "Anthony Kennedy", years: "1988-2018", appointedBy: "Reagan" },
  Souter: { fullName: "David Souter", years: "1990-2009", appointedBy: "H.W. Bush" },
  Thomas: { fullName: "Clarence Thomas", years: "1991-present", appointedBy: "H.W. Bush" },
  Ginsburg: { fullName: "Ruth Bader Ginsburg", years: "1993-2020", appointedBy: "Clinton" },
  Breyer: { fullName: "Stephen Breyer", years: "1994-2022", appointedBy: "Clinton" },
  Roberts: { fullName: "John Roberts", years: "2005-present", appointedBy: "W. Bush" },
  Alito: { fullName: "Samuel Alito", years: "2006-present", appointedBy: "W. Bush" },
  Sotomayor: { fullName: "Sonia Sotomayor", years: "2009-present", appointedBy: "Obama" },
  Kagan: { fullName: "Elena Kagan", years: "2010-present", appointedBy: "Obama" },
  Gorsuch: { fullName: "Neil Gorsuch", years: "2017-present", appointedBy: "Trump" },
  Kavanaugh: { fullName: "Brett Kavanaugh", years: "2018-present", appointedBy: "Trump" },
  Barrett: { fullName: "Amy Coney Barrett", years: "2020-present", appointedBy: "Trump" },

  // Historical justices
  Reed: { fullName: "Stanley Reed", years: "1938-1957", appointedBy: "FDR" },
  Jackson: { fullName: "Robert H. Jackson", years: "1941-1954", appointedBy: "FDR" },
  Burton: { fullName: "Harold Burton", years: "1945-1958", appointedBy: "Truman" },
  Clark: { fullName: "Tom C. Clark", years: "1949-1967", appointedBy: "Truman" },
  Minton: { fullName: "Sherman Minton", years: "1949-1956", appointedBy: "Truman" },
  Whittaker: { fullName: "Charles Whittaker", years: "1957-1962", appointedBy: "Eisenhower" },
  Stone: { fullName: "Harlan F. Stone", years: "1925-1946", appointedBy: "Coolidge/FDR" },
  Rutledge: { fullName: "Wiley Rutledge", years: "1943-1949", appointedBy: "FDR" },
  Murphy: { fullName: "Frank Murphy", years: "1940-1949", appointedBy: "FDR" },
};

/**
 * Get the full name of a justice
 */
export function getJusticeFullName(shortName: string): string {
  return justiceInfo[shortName]?.fullName || shortName;
}
