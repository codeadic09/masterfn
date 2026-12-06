import requests

response = requests.get('http://127.0.0.1:5000/')
print("GET Response:", response.text)
print("Status Code:", response.status_code)

data = {'name': 'Sachin', 'role': 'Educator'}

post_response = requests.post(
    'http://127.0.0.1:5000/data', json=data
)

print("POST Response:", post_response.json())
print("Status Code:", post_response.status_code)