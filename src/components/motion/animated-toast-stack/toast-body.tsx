"use client";

import {
  AlertCircle,
  Bell,
  Check,
  Info,
  LoaderCircle,
  type LucideIcon,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "../beui/ease";
import type { AnimatedToast, ToastClassNames, ToastStatus } from "./types";

const cn = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(" ");

const STATUS_ICON: Record<ToastStatus, LucideIcon> = {
  neutral: Bell,
  info: Info,
  loading: LoaderCircle,
  success: Check,
  error: AlertCircle,
};

// The chip stays neutral; only the icon carries the status colour.
const STATUS_COLOR: Record<ToastStatus, string> = {
  neutral: "beui-toast__muted",
  info: "beui-toast__info",
  loading: "beui-toast__info",
  success: "beui-toast__success",
  error: "beui-toast__error",
};

// A status change (loading to success) morphs the icon and text in place.
const SWAP = { duration: 0.24, ease: EASE_OUT } as const;

function Swap({
  id,
  reduce,
  className = "beui-toast__block",
  children,
}: {
  id: string;
  reduce: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={id}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(4px)" }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
        transition={SWAP}
        className={className}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

export interface ToastBodyProps {
  toast: AnimatedToast;
  /** The one-line pill: icon, title and a count of the others. No details. */
  compact?: boolean;
  /** How many other toasts are waiting, shown as +N. */
  others?: number;
  onDismiss?: (id: string) => void;
  dismissLabel: string;
  moreLabel: string;
  classNames?: ToastClassNames;
  icons?: Partial<Record<ToastStatus, ReactNode>>;
  renderToast?: (toast: AnimatedToast) => ReactNode;
  reduce: boolean;
}

/** One toast's content: the pill, the card, or a row of the open list. */
export function ToastBody({
  toast,
  compact = false,
  others = 0,
  onDismiss,
  dismissLabel,
  moreLabel,
  classNames,
  icons,
  renderToast,
  reduce,
}: ToastBodyProps) {
  if (renderToast) return <>{renderToast(toast)}</>;

  const status = toast.status ?? "neutral";
  const Icon = STATUS_ICON[status];
  const icon = icons?.[status] ?? toast.icon ?? <Icon className="beui-toast__glyph" />;
  const canDismiss = toast.dismissible !== false && Boolean(onDismiss);
  const details = !compact && Boolean(toast.description || toast.action);

  const chip = (
    <span
      className={cn(
        // A foreground tint, not bg-muted: muted is the card colour in dark mode.
        "beui-toast__chip",
        STATUS_COLOR[status],
        details && "beui-toast__chip--details",
        classNames?.iconWrap,
      )}
    >
      {/* A flex box, not a block: a block lines the icon up on the text
          baseline, which leaves it off centre in the chip. */}
      <Swap id={status} reduce={reduce} className="beui-toast__icon-layer">
        <span className={cn("beui-toast__icon-layer", status === "loading" && "beui-toast__spin")}>{icon}</span>
      </Swap>
    </span>
  );

  const count =
    others > 0 ? (
      <span className="beui-toast__count">
        <span aria-hidden="true">+{others}</span>
        <span className="beui-toast__sr">{moreLabel}</span>
      </span>
    ) : null;

  if (compact) {
    return (
      // At least the 40px pill; a long title grows it to two lines.
      <div className="beui-toast__pill">
        {chip}
        <span className={cn("beui-toast__title beui-toast__pill-title", classNames?.title)}>
          {/* The clamp sits on the block that holds the text: set on the outer
              span, it would clip the block child with no ellipsis. Two lines,
              like the description; break-words keeps a long key inside. */}
          <Swap id={`${status}-${String(toast.title)}`} reduce={reduce} className="beui-toast__clamp">
            {toast.title}
          </Swap>
        </span>
        {count}
      </div>
    );
  }

  return (
    <div className={cn("beui-toast__body", details ? "beui-toast__pin-top" : "beui-toast__align-center")}>
      {chip}
      <div className={cn("beui-toast__content", classNames?.content)}>
        {/* The count rides the title line, so the description keeps the full
            width and wraps the same whether the island is open or not. */}
        {/* Top-aligned so the count stays on the first line of a two-line title. */}
        <div className="beui-toast__heading">
          <Swap id={`${status}-${String(toast.title)}`} reduce={reduce}>
            <span className={cn("beui-toast__clamp beui-toast__title", classNames?.title)}>
              {toast.title}
            </span>
          </Swap>
          {count}
        </div>
        {toast.description ? (
          <div className="beui-toast__positioned">
            <Swap id={`${status}-${String(toast.description)}`} reduce={reduce}>
              <span
                className={cn(
                  "beui-toast__clamp beui-toast__description",
                  classNames?.description,
                )}
              >
                {toast.description}
              </span>
            </Swap>
          </div>
        ) : null}
        {toast.action ? (
          <button
            type="button"
            onClick={() => toast.action?.onClick(toast)}
            className={cn(
              "beui-toast__action",
              classNames?.action,
            )}
          >
            {toast.action.label}
          </button>
        ) : null}
      </div>
      {canDismiss ? (
          <button
            type="button"
            onClick={() => onDismiss?.(toast.id)}
            aria-label={dismissLabel}
            title={dismissLabel}
            className={cn(
              "beui-toast__close",
              classNames?.close,
            )}
          >
            <X aria-hidden="true" className="beui-toast__glyph" />
          </button>
      ) : null}
    </div>
  );
}
