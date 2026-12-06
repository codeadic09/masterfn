import socket

server = socket.socket()
server.bind(("127.0.0.1", 12346))
server.listen(1)

print("Waiting for client...")

conn, addr = server.accept()
print("Client connected:", addr)

with open("sample.txt", "rb") as file:
    conn.sendall(file.read())

print("File sent successfully!")

conn.close()
server.close()