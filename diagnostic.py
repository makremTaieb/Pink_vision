import sys
import subprocess

print("="*60)
print("AI Services Diagnostic Tool")
print("="*60)

# Test 1: Check if uvicorn is installed
print("\n1. Checking uvicorn installation...")
try:
    result = subprocess.run([sys.executable, "-m", "uvicorn", "--version"], 
                          capture_output=True, text=True)
    print(f"   ✓ Uvicorn: {result.stdout.strip()}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 2: Check chatbot dependencies
print("\n2. Checking chatbot dependencies...")
try:
    import fastapi
    print(f"   ✓ FastAPI: {fastapi.__version__}")
    import chromadb
    print(f"   ✓ ChromaDB: {chromadb.__version__}")
    from sentence_transformers import SentenceTransformer
    print(f"   ✓ SentenceTransformers: OK")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 3: Check mammographic app dependencies
print("\n3. Checking mammographic app dependencies...")
try:
    import torch
    print(f"   ✓ PyTorch: {torch.__version__}")
    import PIL
    print(f"   ✓ Pillow: {PIL.__version__}")
except Exception as e:
    print(f"   ✗ Error: {e}")

# Test 4: Check if ports are available
print("\n4. Checking port availability...")
import socket

def check_port(port):
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('localhost', port))
    sock.close()
    return result == 0

for port in [8000, 8001]:
    if check_port(port):
        print(f"   ✗ Port {port} is already in use")
    else:
        print(f"   ✓ Port {port} is available")

print("\n" + "="*60)
print("Diagnostic complete!")
print("="*60)
