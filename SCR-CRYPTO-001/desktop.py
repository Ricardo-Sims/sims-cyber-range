"""SSEU desktop edition: explicit, read-only file verification."""
import tkinter as tk
from tkinter import filedialog, ttk
from pathlib import Path
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor
from integrity import calculate_sha256

VERSION = "0.2.0"

def analyze(baseline, target=None):
    first = calculate_sha256(Path(baseline))
    second = calculate_sha256(Path(target)) if target else None
    return first, second, ("HASH ONLY" if second is None else
                           "MATCH" if first == second else "MISMATCH")

def main():
    root = tk.Tk()
    root.title(f"SSEU {VERSION} | Sims Cyber Range")
    root.geometry("900x650")
    root.minsize(660, 500)
    bg, fg, accent = "#0d1422", "#e8eef6", "#60dfb1"
    root.configure(bg=bg)
    style = ttk.Style(root)
    style.theme_use("clam")
    style.configure("TFrame", background=bg)
    style.configure("TLabel", background=bg, foreground=fg)
    style.configure("Title.TLabel", font=("Segoe UI", 24, "bold"), foreground=accent)
    style.configure("TButton", padding=8)
    style.configure("Treeview", background="#131e2c", foreground=fg, fieldbackground="#131e2c")
    panel = ttk.Frame(root, padding=24)
    panel.pack(fill="both", expand=True)
    ttk.Label(panel, text="SSEU // DESKTOP", style="Title.TLabel").pack(anchor="w")
    ttk.Label(panel, text=f"v{VERSION} | SHA-256 integrity verification | Read-only").pack(anchor="w", pady=(0,20))
    baseline, target = tk.StringVar(), tk.StringVar()
    for label, variable in [("Baseline / file to hash", baseline), ("Comparison file (optional)", target)]:
        ttk.Label(panel, text=label).pack(anchor="w")
        row = ttk.Frame(panel)
        row.pack(fill="x", pady=(4,12))
        ttk.Entry(row, textvariable=variable, state="readonly").pack(side="left", fill="x", expand=True)
        def choose(v=variable):
            path = filedialog.askopenfilename(parent=root)
            if path:
                v.set(path)
        ttk.Button(row, text="Browse", command=choose).pack(side="left", padx=5)
        ttk.Button(row, text="Clear", command=lambda v=variable: v.set("")).pack(side="left")
    status = tk.StringVar(value="Ready")
    output = tk.Text(panel, height=6, bg="#131e2c", fg=fg, wrap="word", relief="flat")
    executor = ThreadPoolExecutor(max_workers=1)
    def show(message):
        output.configure(state="normal")
        output.delete("1.0", "end")
        output.insert("1.0", message)
        output.configure(state="disabled")
    def run():
        a, b = baseline.get(), target.get()
        if not a:
            status.set("Select a baseline file first.")
            return
        button.configure(state="disabled")
        status.set("Calculating SHA-256...")
        show("")
        future = executor.submit(analyze, a, b or None)
        def poll():
            if not future.done():
                root.after(100, poll)
                return
            try:
                first, second, result = future.result()
                show(f"Baseline: {first}\n" + (f"Current:  {second}\n" if second else "") + f"Result: {result}")
                status.set(result + (" — content differs; cause unknown" if result == "MISMATCH" else ""))
                history.insert("", 0, values=(datetime.now().strftime("%H:%M:%S"), Path(a).name, result))
                if len(history.get_children()) > 100:
                    history.delete(history.get_children()[-1])
            except (OSError, ValueError, MemoryError) as exc:
                status.set("Unable to analyze file.")
                show(str(exc))
            finally:
                button.configure(state="normal")
        poll()
    button = ttk.Button(panel, text="Analyze file / compare", command=run)
    button.pack(anchor="w")
    ttk.Label(panel, textvariable=status).pack(anchor="w", pady=8)
    output.pack(fill="x")
    show("Select a file to calculate its digest, or two files to compare.")
    ttk.Label(panel, text="Session history (not saved)").pack(anchor="w", pady=(12,4))
    history = ttk.Treeview(panel, columns=("time","file","result"), show="headings", height=5)
    for column, width in [("time",100),("file",300),("result",120)]:
        history.heading(column, text=column.title())
        history.column(column, width=width)
    history.pack(fill="both", expand=True)
    def close():
        executor.shutdown(wait=False, cancel_futures=True)
        root.destroy()
    root.protocol("WM_DELETE_WINDOW", close)
    root.mainloop()

if __name__ == "__main__":
    main()
