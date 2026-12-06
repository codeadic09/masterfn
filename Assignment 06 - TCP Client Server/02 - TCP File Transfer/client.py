import socket

client = socket.socket()
client.connect(("127.0.0.1", 12346))

with open("received.txt", "wb") as file:
    while True:
        data = client.recv(1024)
        if not data:
            break
        file.write(data)

print("File received successfully!")

client.close()