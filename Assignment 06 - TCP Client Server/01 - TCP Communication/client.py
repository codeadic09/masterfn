import socket

client = socket.socket()
client.connect(("127.0.0.1", 12345))

message = client.recv(1024)
print(message.decode())

client.close()