import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Card } from "@/components/ui/card";

function Counter({ value }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.1, ease: "easeOut" });
    return controls.stop;
  }, [value, mv]);
  return <motion.span>{rounded}</motion.span>;
}

export default function SummaryCard({ icon: Icon, label, value, hint, tone = "from-indigo-500 to-violet-500", index = 0 }) {
  const isNumber = typeof value === "number";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <Card className="relative overflow-hidden p-5 hover:shadow-soft">
        <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${tone} opacity-15`} />
        <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${tone} p-2.5 text-white shadow-md`}>
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-display text-3xl font-bold">{isNumber ? <Counter value={value} /> : value}</p>
        {hint && <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>}
      </Card>
    </motion.div>
  );
}
