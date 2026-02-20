import requests
import json

BASE_URL = "http://localhost:8000/api/v1"

def create_admin():
    data = {
        "email": "admin@example.com",
        "username": "admin",
        "password": "admin123",
        "role": "admin"
    }
    response = requests.post(f"{BASE_URL}/auth/register", json=data)
    print(f"Admin created: {response.status_code}")
    return response.json()

def create_user():
    data = {
        "email": "user@example.com",
        "username": "user",
        "password": "user123"
    }
    response = requests.post(f"{BASE_URL}/auth/register", json=data)
    print(f"User created: {response.status_code}")
    return response.json()

def login(username, password):
    data = {"username": username, "password": password}
    response = requests.post(f"{BASE_URL}/auth/login", data=data)
    print(f"Login: {response.status_code}")
    return response.json()["access_token"]

def create_task(token, title, description):
    headers = {"Authorization": f"Bearer {token}"}
    data = {"title": title, "description": description, "status": "pending"}
    response = requests.post(f"{BASE_URL}/tasks", json=data, headers=headers)
    print(f"Task created: {response.status_code}")
    return response.json()

if __name__ == "__main__":
    print("Creating test data...")
    
    # Create users
    create_admin()
    create_user()
    
    # Login as user
    token = login("user", "user123")
    
    # Create sample tasks
    create_task(token, "Complete project documentation", "Write comprehensive README")
    create_task(token, "Setup database", "Configure PostgreSQL database")
    create_task(token, "Deploy to production", "Deploy application to cloud")
    
    print("\nTest data created successfully!")
    print("Admin: admin / admin123")
    print("User: user / user123")
