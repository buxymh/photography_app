import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = true,
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] px-6"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card rounded-2xl p-6 w-full max-w-sm"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${
                danger ? "bg-danger/10 text-danger" : "bg-primary-light text-primary"
              }`}
            >
              <AlertTriangle size={20} />
            </div>

            <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
            <p className="text-muted text-sm leading-relaxed mb-6">{message}</p>

            <div className="flex items-center gap-3">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2.5 rounded-xl border border-line text-sm font-semibold hover:bg-surface transition-colors"
              >
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${
                  danger ? "bg-danger hover:bg-danger/90" : "bg-primary hover:bg-primary-hover"
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ConfirmDialog;