"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/ui/overstory/i18n";

export const COOKIE_CONSENT_KEY = "codly_cookie_consent";
export const COOKIE_RESET_EVENT = "codly:cookie-preferences-open";

export type CookieConsentValue = "accepted" | "declined";

interface AlertCookieNoticeProps {
  onLearnMore?: (e: React.MouseEvent) => void;
  still?: boolean;
}

export function AlertCookieNotice({
  onLearnMore,
  still = false,
}: AlertCookieNoticeProps) {
  const { isAr, dir } = useLanguage();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    let timer: number | undefined;
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        timer = window.setTimeout(() => setVisible(true), 850);
      }
    } catch {
      timer = window.setTimeout(() => setVisible(true), 850);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener(COOKIE_RESET_EVENT, handleReopen);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener(COOKIE_RESET_EVENT, handleReopen);
    };
  }, []);

  const handleConsent = (value: CookieConsentValue) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // ignore storage issues
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="cookie-popup"
          dir={dir}
          initial={still ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={still ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: still ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed end-4 bottom-4 z-[100] w-[calc(100vw-2rem)] max-w-[400px] sm:end-6 sm:bottom-6"
        >
          <Alert
            className="w-full"
            layout="complex"
            isNotification
            size="lg"
            style={{
              backgroundColor: "var(--ovs-card)",
              borderColor: "var(--ovs-line)",
              color: "var(--ovs-ink)",
              borderRadius: "20px",
              boxShadow: "0 20px 50px -16px rgba(10, 20, 8, 0.22)",
            }}
            icon={
              <span
                className="flex size-8 items-center justify-center rounded-xl"
                style={{
                  backgroundColor:
                    "color-mix(in oklab, var(--ovs-soft, #c4dc52) 24%, var(--ovs-card))",
                  color: "var(--ovs-accent, #3d6a12)",
                }}
              >
                <Cookie className="size-4" strokeWidth={1.8} />
              </span>
            }
            action={
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleConsent("declined")}
                aria-label={isAr ? "إغلاق الإشعار" : "Close notification"}
                style={{
                  width: "32px",
                  height: "32px",
                  padding: 0,
                  borderRadius: "999px",
                  color: "var(--ovs-ink2)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={16} strokeWidth={2} />
              </Button>
            }
          >
            <AlertContent>
              <AlertTitle
                className="text-[15px] font-medium"
                style={{ color: "var(--ovs-ink)", letterSpacing: isAr ? "0" : "-0.015em" }}
              >
                {isAr ? "نحن نحترم خصوصيتك" : "We Value Your Privacy"}
              </AlertTitle>
              <AlertDescription
                className="text-[13.5px] leading-relaxed"
                style={{ color: "var(--ovs-ink2)" }}
              >
                {isAr
                  ? "نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتذكّر تفضيلاتك. "
                  : "We use cookies to improve your experience, and show personalized content. "}
                <Link
                  to="/cookie-policy"
                  onClick={(e) => {
                    onLearnMore?.(e);
                    window.scrollTo({ top: 0, behavior: "auto" });
                  }}
                  style={{
                    color: "var(--ovs-ink)",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                    fontWeight: 500,
                  }}
                >
                  {isAr ? "اعرف المزيد" : "Learn more"}
                </Link>
              </AlertDescription>
              <div className="flex flex-wrap items-center gap-2 pt-3">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleConsent("accepted")}
                  style={{
                    height: "34px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    backgroundColor: "var(--ovs-ink)",
                    color: "var(--ovs-paper)",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {isAr ? "موافق" : "Accept"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleConsent("declined")}
                  style={{
                    height: "34px",
                    padding: "0 16px",
                    borderRadius: "999px",
                    backgroundColor: "transparent",
                    border: "1px solid var(--ovs-line)",
                    color: "var(--ovs-ink)",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {isAr ? "رفض" : "Decline"}
                </Button>
              </div>
            </AlertContent>
          </Alert>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default AlertCookieNotice;
