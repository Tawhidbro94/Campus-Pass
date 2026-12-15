import * as React from "react";
import { cva } from "class-variance-authority";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const alertVariants = cva("flex items-start gap-3 rounded-md border p-3.5 text-sm", {
  variants: {
    variant: {
      info: "border-indigo-200 bg-indigo-50 text-indigo-900",
      success: "border-emerald-200 bg-emerald-50 text-emerald-900",
      destructive: "border-red-200 bg-red-50 text-red-900",
    },
  },
  defaultVariants: { variant: "info" },
});

const icons = { info: Info, success: CheckCircle2, destructive: AlertCircle };

export function Alert({ className, variant = "info", children, ...props }) {
  const Icon = icons[variant];
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </motion.div>
  );
}
