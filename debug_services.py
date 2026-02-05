import subprocess
import time
import os

def start_service(name, cmd, cwd):
    print(f"Starting {name}...")
    log_file = open(f"{name}_log.txt", "w")
    process = subprocess.Popen(cmd, cwd=cwd, shell=True, stdout=log_file, stderr=log_file)
    return process, log_file

services = [
    ("chatbot", "python -m uvicorn main:app --port 8000", "services/ia-service/chatbot_pinkviosion"),
    ("mammography_api", "python -m uvicorn app.main:app --port 8001", "services/ia-service/mammographic-app"),
    ("predictive_ui", "python -m streamlit run streamlit_app.py --server.port 8501", "services/ia-service/mammographic-app"),
    ("frontend", "npm run dev", "frontend/react-app")
]

processes = []
for name, cmd, cwd in services:
    full_cwd = os.path.join(os.getcwd(), cwd)
    p, log = start_service(name, cmd, full_cwd)
    processes.append((name, p, log))
    time.sleep(5)  # Give time to start

print("All services launched. Waiting 30 seconds to check logs...")
time.sleep(30)

for name, p, log in processes:
    log.close()
    with open(f"{name}_log.txt", "r") as f:
        print(f"--- LOG FOR {name} ---")
        print(f.read())
        print("-" * 30)
