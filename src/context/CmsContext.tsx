"use client";

import React, { createContext, useContext } from "react";
import type { Book, MinistryEvent } from "@/data/mockData";
import type { CmsSiteContent } from "@/lib/cms-types";

interface CmsContextValue {
  cms: CmsSiteContent;
  books: Book[];
  events: MinistryEvent[];
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({
  initialValue,
  children,
}: {
  initialValue: CmsContextValue;
  children: React.ReactNode;
}) {
  return <CmsContext.Provider value={initialValue}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used within CmsProvider");
  }
  return ctx;
}
