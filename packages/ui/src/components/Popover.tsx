import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button.js";
import { cn } from "../lib/cn.js";

export type PopoverProps = {
  trigger: ReactNode;
  children: ReactNode;
  label: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "left" | "right";
  className?: string;
};

export function Popover({
  trigger,
  children,
  label,
  open: controlledOpen,
  onOpenChange,
  align = "left",
  className,
}: PopoverProps) {
  const id = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, right: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen == null) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange],
  );

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPosition({
      top: rect.bottom + 4,
      left: rect.left,
      right: window.innerWidth - rect.right,
    });
  }, [align, open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !contentRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, setOpen]);

  return (
    <>
      <span ref={triggerRef} className="inline-flex">
        <Button
          variant="ghost"
          aria-label={label}
          aria-expanded={open}
          aria-controls={id}
          aria-haspopup="dialog"
          onClick={() => setOpen(!open)}
        >
          {trigger}
        </Button>
      </span>
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={contentRef}
              id={id}
              role="dialog"
              aria-label={label}
              style={{
                position: "fixed",
                top: position.top,
                left: align === "left" ? position.left : undefined,
                right: align === "right" ? position.right : undefined,
                zIndex: "var(--pw-z-overlay)",
              }}
              className={cn(
                "rounded-tight border border-rule bg-background p-4 text-foreground shadow-overlay",
                className,
              )}
            >
              {children}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
