import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useRef, type ReactNode, type RefObject } from "react";
import { IconButton } from "./IconButton.js";
import { Heading } from "./typography/Heading.js";
import { cn } from "../lib/cn.js";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  initialFocusRef?: RefObject<HTMLElement | null>;
  closeOnBackdrop?: boolean;
  busy?: boolean;
  closeLabel?: string;
  className?: string;
  overlayClassName?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
};

const sizeClass = {
  sm: "max-w-sm",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-6xl",
};

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  initialFocusRef,
  closeOnBackdrop = true,
  busy = false,
  closeLabel = "Close",
  className,
  overlayClassName,
  headerClassName,
  bodyClassName,
  footerClassName,
}: ModalProps) {
  const returnFocusRef = useRef<HTMLElement | null>(null);

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !busy) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 bg-[color-mix(in_srgb,var(--pw-palette-night)_64%,transparent)] backdrop-blur-sm",
            overlayClassName,
          )}
          style={{ zIndex: "var(--pw-z-modal)" }}
        />
        <DialogPrimitive.Content
          aria-busy={busy || undefined}
          onEscapeKeyDown={(event) => {
            if (busy) event.preventDefault();
          }}
          onPointerDownOutside={(event) => {
            if (!closeOnBackdrop || busy) event.preventDefault();
          }}
          onOpenAutoFocus={(event) => {
            returnFocusRef.current =
              document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
            if (!initialFocusRef?.current) return;
            event.preventDefault();
            initialFocusRef.current.focus();
          }}
          onCloseAutoFocus={(event) => {
            const returnTarget = returnFocusRef.current;
            returnFocusRef.current = null;
            if (!returnTarget?.isConnected) return;
            event.preventDefault();
            returnTarget.focus();
          }}
          className={cn(
            "fixed top-1/2 left-1/2 flex max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-tight border border-rule bg-background text-foreground shadow-overlay outline-none",
            sizeClass[size],
            className,
          )}
          style={{ zIndex: "var(--pw-z-modal)" }}
        >
          <header
            className={cn(
              "flex items-start justify-between gap-4 border-b border-rule px-5 py-4",
              headerClassName,
            )}
          >
            <div className="min-w-0">
              <DialogPrimitive.Title asChild>
                <Heading level={3}>{title}</Heading>
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description asChild>
                  <p className="mt-1 font-sans text-body text-foreground-muted">
                    {description}
                  </p>
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close asChild>
              <IconButton
                size="sm"
                variant="ghost"
                aria-label={closeLabel}
                disabled={busy}
              >
                <span aria-hidden="true">×</span>
              </IconButton>
            </DialogPrimitive.Close>
          </header>
          <div
            className={cn("min-h-0 flex-1 overflow-y-auto p-5", bodyClassName)}
          >
            {children}
          </div>
          {footer ? (
            <footer
              className={cn(
                "flex justify-end gap-2 border-t border-rule px-5 py-4",
                footerClassName,
              )}
            >
              {footer}
            </footer>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
