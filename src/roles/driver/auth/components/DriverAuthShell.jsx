import { motion } from "framer-motion";
import { AppLogo } from "../../../../components/common/AppLogo.jsx";

export function DriverAuthShell({ title, description, children }) {
  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center">
            <AppLogo size="lg" showText={false} />
          </div>

          <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
            <div className="space-y-3 text-center">
              <h1 className="text-2xl font-bold text-(--color-text-primary)">{title}</h1>
              <p className="text-sm leading-6 text-(--color-text-secondary)">
                {description}
              </p>
            </div>
            <div className="mt-6">{children}</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
