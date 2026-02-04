import uvicorn
import webbrowser
import threading
import time
import os
import subprocess
import sys

# Import app from main.py
# This will initialize the database
from main import app

def run_backend():
    print("Starting PinkVision Chatbot backend on http://127.0.0.1:8000 ...")
    # Using the app object directly to avoid import issues in subthreads
    uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")

def run_frontend():
    print("Starting PinkVision React frontend on http://127.0.0.1:3000 ...")
    frontend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "frontend-react")
    
    # Check if node_modules exists, if not, try to install (though it should be there)
    if not os.path.exists(os.path.join(frontend_dir, "node_modules")):
        print("Installing frontend dependencies...")
        subprocess.run(["npm.cmd", "install"] if sys.platform == "win32" else ["npm", "install"], cwd=frontend_dir, shell=True)

    if sys.platform == "win32":
        subprocess.run(["npm.cmd", "run", "dev"], cwd=frontend_dir, shell=True)
    else:
        subprocess.run(["npm", "run", "dev"], cwd=frontend_dir)

def open_browser():
    # Wait longer to ensure backend is fully ready (including LLM/Embeddings init)
    print("Waiting for servers to be ready...")
    time.sleep(10) 
    print("Opening browser at http://127.0.0.1:3000 ...")
    webbrowser.open("http://127.0.0.1:3000")

if __name__ == "__main__":
    # Ensure we are in the right directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    if not os.path.exists("frontend-react"):
        print("Error: 'frontend-react' directory not found.")
        exit(1)
        
    # Start browser in a separate thread
    threading.Thread(target=open_browser, daemon=True).start()
    
    # Start frontend in a separate thread
    frontend_thread = threading.Thread(target=run_frontend, daemon=True)
    frontend_thread.start()
    
    # Run backend in the main thread (blocking)
    try:
        run_backend()
    except KeyboardInterrupt:
        print("\nStopping PinkVision...")
