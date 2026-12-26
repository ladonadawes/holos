"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, type ReactNode } from "react";

const CAL_NAMESPACE = "30min";
const CAL_LINK = "ladona-holosgrief/30min";
const CAL_CONFIG = { layout: "month_view", useSlotsViewOnSmallScreen: "true" } as const;

async function configureCal() {
  const cal = await getCalApi({ namespace: CAL_NAMESPACE });
  cal("ui", {
    hideEventTypeDetails: false,
    layout: "month_view",
    cssVarsPerTheme: {
      light: { "cal-brand": "#B8835A" },
      dark: { "cal-brand": "#B8835A" },
    },
  });
}

export function BookingPopupSetup() {
  useEffect(() => {
    configureCal();
  }, []);
  return null;
}

type BookingButtonProps = {
  children: ReactNode;
  className?: string;
};

export function BookingButton({ children, className }: BookingButtonProps) {
  return (
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-config={JSON.stringify(CAL_CONFIG)}
      className={`cursor-pointer ${className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function BookingCalendar() {
  useEffect(() => {
    configureCal();
  }, []);

  return (
    <Cal
      namespace={CAL_NAMESPACE}
      calLink={CAL_LINK}
      style={{ width: "100%", height: "100%", overflow: "scroll" }}
      config={CAL_CONFIG}
    />
  );
}
