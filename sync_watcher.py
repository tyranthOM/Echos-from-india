import os
import time
import shutil

src_dir = r"c:\Users\Om Bhalerao\Downloads\echoes-from-india-main\echoes-from-india-main\frontend\src"
dst_dir = r"c:\Users\Om Bhalerao\Downloads\echoes-from-india-main\frontend\src"

print(f"Watcher started: monitoring {src_dir} -> syncing to {dst_dir}", flush=True)
mtimes = {}

def sync_all():
    count = 0
    for root, _, files in os.walk(src_dir):
        for f in files:
            src_path = os.path.join(root, f)
            rel_path = os.path.relpath(src_path, src_dir)
            dst_path = os.path.join(dst_dir, rel_path)
            try:
                src_mtime = os.path.getmtime(src_path)
                dst_mtime = os.path.getmtime(dst_path) if os.path.exists(dst_path) else 0
                mtimes[rel_path] = src_mtime
                if not os.path.exists(dst_path) or src_mtime > dst_mtime:
                    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
                    shutil.copy2(src_path, dst_path)
                    print(f"[SyncWatcher] Synced: {rel_path}", flush=True)
                    count += 1
            except Exception as e:
                pass
    if count > 0:
        print(f"[SyncWatcher] Initial sync complete ({count} files updated).", flush=True)

# Run initial full sync on launch
sync_all()

while True:
    try:
        for root, _, files in os.walk(src_dir):
            for f in files:
                src_path = os.path.join(root, f)
                rel_path = os.path.relpath(src_path, src_dir)
                dst_path = os.path.join(dst_dir, rel_path)
                
                try:
                    mtime = os.path.getmtime(src_path)
                    if rel_path not in mtimes or mtime > mtimes[rel_path]:
                        mtimes[rel_path] = mtime
                        os.makedirs(os.path.dirname(dst_path), exist_ok=True)
                        shutil.copy2(src_path, dst_path)
                        print(f"[SyncWatcher] Updated: {rel_path} -> hot reload triggered", flush=True)
                except Exception:
                    pass
        time.sleep(0.5)
    except Exception as e:
        time.sleep(1)

