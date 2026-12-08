import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Slide-in panel (used for the mobile navigation).
export function Sheet(props) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />;
}

export function SheetContent({ className, children, side = "left", ...props }) {
  const sides = {
    left: "inset-y-0 left-0 h-full w-72 max-w-[85vw] border-r data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
    right: "inset-y-0 right-0 h-full w-72 max-w-[85vw] border-l data-ending-style:translate-x-full data-starting-style:translate-x-full",
  };
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogPrimitive.Popup
        data-slot="sheet-content"
        className={cn("fixed z-50 flex flex-col bg-background text-foreground shadow-lg outline-none transition-transform duration-200", sides[side], className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute top-4 right-4 rounded-xs opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4">
          <XIcon />
          <span className="sr-only">Close menu</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export function SheetTitle({ className, ...props }) {
  return <DialogPrimitive.Title data-slot="sheet-title" className={cn("sr-only", className)} {...props} />;
}
