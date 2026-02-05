import requests
import json

BASE_URL = "http://localhost:5000/api/auth"

def test_register():
    """Test the register endpoint"""
    print("Testing register endpoint...")
    data = {
        "email": "test@example.com",
        "password": "Test123!",
        "fullName": "John Doe",
        "role": "Patient"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/register", json=data, timeout=10)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            print("SUCCESS: User registered successfully!")
            print(f"Response: {response.json()}")
            return response.json()
        else:
            print(f"ERROR: Register failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return None
    except Exception as e:
        print(f"EXCEPTION: {e}")
        return None

def test_login():
    """Test the login endpoint"""
    print("\nTesting login endpoint...")
    data = {
        "email": "test@example.com",
        "password": "Test123!"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/login", json=data, timeout=10)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            print("SUCCESS: User logged in successfully!")
            result = response.json()
            print(f"Response: {json.dumps(result, indent=2)}")
            return result
        else:
            print(f"ERROR: Login failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return None
    except Exception as e:
        print(f"EXCEPTION: {e}")
        return None

def check_mongodb():
    """Check if MongoDB has the user data"""
    print("\nChecking MongoDB data...")
    try:
        import subprocess
        # Check if user exists in MongoDB
        cmd = ['docker', 'exec', 'pinkvision-mongodb', 'mongosh', 'PinkVision_Auth', '--eval', 'db.Users.find().toArray()', '--quiet']
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode == 0:
            print("MongoDB Users collection:")
            print(result.stdout)
        else:
            print(f"Error checking MongoDB: {result.stderr}")
    except Exception as e:
        print(f"Could not check MongoDB: {e}")

if __name__ == "__main__":
    print("=" * 50)
    print("Testing Authentication API")
    print("=" * 50)
    
    # Test register
    register_result = test_register()
    
    # Test login
    if register_result:
        login_result = test_login()
    
    # Check MongoDB
    check_mongodb()
    
    print("\n" + "=" * 50)
    print("Test completed")
    print("=" * 50)