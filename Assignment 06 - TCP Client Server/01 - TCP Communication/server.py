import socket

server = socket.socket()
server.bind(("127.0.0.1", 12345))
server.listen(1)

print("Server is waiting for connection...")

conn, addr = server.accept()
print("Client connected:", addr)

conn.send(b"You have been connected to our server")

conn.close()
server.close()