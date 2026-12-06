const practicals = [
  {
    "id": "P01",
    "a": 1,
    "title": "Star and Bus network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/01 - Star Topology.pkt",
      "Assignment 01 - Network Topologies/02 - Bus Topology.pkt"
    ],
    "steps": [
      "Open 01 - Star Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.2. Repeat if initial ARP causes a timeout.",
      "Open 02 - Bus Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Star: ping 192.168.1.2\nBus: ping 192.168.1.4",
    "note": "Bus is represented by a hub-based shared medium, not a physical coaxial bus.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Star topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - Star Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.2"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.2: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Bus topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - Bus Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Star topology connects all computers to a central switch. The switch forwards frames to the destination port. Failure of the central switch affects the network.\n\nBus topology uses a shared communication medium. Our hub repeats frames to other ports, demonstrating a logical shared bus rather than a physical coaxial backbone.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P02",
    "a": 1,
    "title": "Bus and Ring network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/02 - Bus Topology.pkt",
      "Assignment 01 - Network Topologies/03 - Ring Topology.pkt"
    ],
    "steps": [
      "Open 02 - Bus Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout.",
      "Open 03 - Ring Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.3. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Bus: ping 192.168.1.4\nRing: ping 192.168.1.3",
    "note": "Bus is represented by a hub-based shared medium, not a physical coaxial bus. Redundant switch links may be amber because STP prevents loops.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Bus topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - Bus Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Ring topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 03 - Ring Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.3: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Bus topology uses a shared communication medium. Our hub repeats frames to other ports, demonstrating a logical shared bus rather than a physical coaxial backbone.\n\nA ring connects switches in a closed loop. Ethernet STP blocks redundant paths to prevent loops; this is not token-ring operation.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P03",
    "a": 1,
    "title": "Ring and Star network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/03 - Ring Topology.pkt",
      "Assignment 01 - Network Topologies/01 - Star Topology.pkt"
    ],
    "steps": [
      "Open 03 - Ring Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.3. Repeat if initial ARP causes a timeout.",
      "Open 01 - Star Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.2. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Ring: ping 192.168.1.3\nStar: ping 192.168.1.2",
    "note": "Redundant switch links may be amber because STP prevents loops.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Ring topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 03 - Ring Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.3: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Star topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - Star Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.2"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.2: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A ring connects switches in a closed loop. Ethernet STP blocks redundant paths to prevent loops; this is not token-ring operation.\n\nStar topology connects all computers to a central switch. The switch forwards frames to the destination port. Failure of the central switch affects the network.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P04",
    "a": 3,
    "title": "IPv4 addressing and subnetting",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 03 - IP Addressing and Subnetting/01 - IPv4 Subnetting.pkt"
    ],
    "steps": [
      "Open the file in Realtime mode.",
      "On Router0 → CLI, run show ip interface brief; check 192.168.1.1 and 192.168.1.129 are up/up.",
      "On PC0 → Desktop → Command Prompt, ping 192.168.1.3 and 192.168.1.131."
    ],
    "output": "Both subnets communicate; repeat ping if needed. Subnets: 192.168.1.0/25 and 192.168.1.128/25.",
    "commands": "show ip interface brief\nping 192.168.1.3\nping 192.168.1.131",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Verify the network",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - IPv4 Subnetting.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.2, Subnet Mask 255.255.255.128, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC0 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC1 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.3, Subnet Mask 255.255.255.128, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC1 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC2 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.130, Subnet Mask 255.255.255.128, Default Gateway 192.168.1.129. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC2 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC3 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.131, Subnet Mask 255.255.255.128, Default Gateway 192.168.1.129. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC3 / Desktop / IP Configuration"
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Confirm both router ports show up/up and the gateway IPs listed above. Vlan1 can be down."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.131"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Both subnets communicate; repeat ping if needed. Subnets: 192.168.1.0/25 and 192.168.1.128/25.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Subnetting divides a network into smaller networks. A /24 split into two /25 networks gives 126 usable host addresses per subnet. The router forwards packets between the two subnets.",
    "fix": "Check the mask and default gateway on each PC. Verify the router ports are up/up and connected to the LAN matching their IP address."
  },
  {
    "id": "P05",
    "a": 4,
    "title": "Static routing",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 04 - Routing/01 - Static Routing.pkt"
    ],
    "steps": [
      "Open the saved file in Realtime mode.",
      "On both routers, open CLI and run show ip route.",
      "On PC0 → Desktop → Command Prompt, run ping 192.168.2.3; repeat if necessary."
    ],
    "output": "Router0: S 192.168.2.0/24 via 10.0.0.2\nRouter1: S 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 1\nPing: 0% loss expected.",
    "commands": "show ip route\nping 192.168.2.3",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Check routing and connectivity",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - Static Routing.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Verify the actual saved port arrangement: G0/0 joins the two routers (10.0.0.1 and 10.0.0.2); G0/1 connects each router to its LAN (192.168.1.1 or 192.168.2.1)."
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Click Router1 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router1 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Find the S (static) route to the remote LAN. For dynamic routing, allow updates to converge; for OSPF the neighbor must show FULL."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.2.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Router0: S 192.168.2.0/24 via 10.0.0.2\nRouter1: S 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 1\nPing: 0% loss expected.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Static routing uses manually configured routes to remote networks. The administrator specifies a destination network and next-hop IP address. Static routes are marked S.",
    "fix": "Ping the local gateway first, then 10.0.0.2, then the remote PC. Confirm G0/0 and G0/1 are not reversed. For RIP/OSPF allow convergence and check routing tables."
  },
  {
    "id": "P06",
    "a": 4,
    "title": "RIP routing",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 04 - Routing/02 - RIP Routing.pkt"
    ],
    "steps": [
      "Open the saved file in Realtime mode.",
      "On both routers, open CLI and run show ip route.",
      "On PC0 → Desktop → Command Prompt, run ping 192.168.2.3; repeat if necessary."
    ],
    "output": "Router0: R 192.168.2.0/24 via 10.0.0.2\nRouter1: R 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 120\nPing: 0% loss expected.",
    "commands": "show ip route\nping 192.168.2.3",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Check routing and connectivity",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - RIP Routing.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Verify the actual saved port arrangement: G0/0 joins the two routers (10.0.0.1 and 10.0.0.2); G0/1 connects each router to its LAN (192.168.1.1 or 192.168.2.1)."
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Click Router1 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router1 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Find the R (RIP) route to the remote LAN. For dynamic routing, allow updates to converge; for OSPF the neighbor must show FULL."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.2.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Router0: R 192.168.2.0/24 via 10.0.0.2\nRouter1: R 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 120\nPing: 0% loss expected.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "RIP automatically exchanges routes using hop count. RIPv2 supports subnet masks. Its administrative distance is 120 and routes are marked R.",
    "fix": "Ping the local gateway first, then 10.0.0.2, then the remote PC. Confirm G0/0 and G0/1 are not reversed. For RIP/OSPF allow convergence and check routing tables."
  },
  {
    "id": "P07",
    "a": 4,
    "title": "OSPF routing",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 04 - Routing/03 - OSPF Routing.pkt"
    ],
    "steps": [
      "Open the saved file in Realtime mode.",
      "On both routers, open CLI and run show ip route.",
      "Run show ip ospf neighbor; verify FULL adjacency. Allow convergence before testing.",
      "On PC0 → Desktop → Command Prompt, run ping 192.168.2.3; repeat if necessary."
    ],
    "output": "Router0: O 192.168.2.0/24 via 10.0.0.2\nRouter1: O 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 110\nPing: 0% loss expected.",
    "commands": "show ip route\nshow ip ospf neighbor\nping 192.168.2.3",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Check routing and connectivity",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 03 - OSPF Routing.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Verify the actual saved port arrangement: G0/0 joins the two routers (10.0.0.1 and 10.0.0.2); G0/1 connects each router to its LAN (192.168.1.1 or 192.168.2.1)."
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip ospf neighbor"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Click Router1 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router1 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip route"
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip ospf neighbor"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Find the O (OSPF) route to the remote LAN. For dynamic routing, allow updates to converge; for OSPF the neighbor must show FULL."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.2.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Router0: O 192.168.2.0/24 via 10.0.0.2\nRouter1: O 192.168.1.0/24 via 10.0.0.1\nAdministrative distance: 110\nPing: 0% loss expected.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "OSPF is a link-state routing protocol that selects paths using cost. Routers form neighbor adjacencies and exchange link-state information. Its administrative distance is 110 and routes are marked O.",
    "fix": "Ping the local gateway first, then 10.0.0.2, then the remote PC. Confirm G0/0 and G0/1 are not reversed. For RIP/OSPF allow convergence and check routing tables."
  },
  {
    "id": "P08",
    "a": 6,
    "title": "TCP client-server communication",
    "tool": "Python",
    "files": [
      "Assignment 06 - TCP Client Server/01 - TCP Communication.zip"
    ],
    "steps": [
      "Extract ZIP. Open extracted folder in VS Code.",
      "Run python server.py in the first terminal.",
      "Open a second terminal in the same folder and run python client.py."
    ],
    "output": "Server: Client connected\nClient: You have been connected to our server",
    "commands": "python server.py\npython client.py",
    "note": "",
    "desc": "Local TCP sockets on port 12345.",
    "sections": [
      {
        "title": "Run the downloaded Python project",
        "steps": [
          {
            "text": "Click Download above. Open Downloads in File Explorer, right-click the ZIP, choose Extract All, then Extract."
          },
          {
            "text": "Start VS Code. Click File → Open Folder. Select the extracted folder containing server.py and client.py, then Select Folder."
          },
          {
            "text": "Click Terminal → New Terminal. Check Python is installed.",
            "command": "python --version",
            "where": "VS Code / Terminal / New Terminal"
          },
          {
            "text": "Confirm the terminal is in the folder with both Python files. On Windows, list the files.",
            "command": "dir"
          },
          {
            "text": "In terminal 1, start the server. Leave this terminal running.",
            "command": "python server.py"
          },
          {
            "text": "Click the + button in the VS Code terminal panel to create terminal 2. Do not stop terminal 1. Confirm terminal 2 is in the same folder.",
            "where": "VS Code / Terminal panel / +"
          },
          {
            "text": "In terminal 2, run the client.",
            "command": "python client.py"
          },
          {
            "text": "Compare both terminal outputs with the example below."
          }
        ],
        "output": "Server: Client connected\nClient: You have been connected to our server"
      }
    ],
    "theory": "TCP is connection-oriented and provides reliable ordered data. The server binds, listens and accepts; the client connects and receives data. TCP establishes a connection using SYN, SYN-ACK and ACK.",
    "fix": "If Python is not found, install Python 3 and reopen VS Code. If a file is not found, use File → Open Folder to select the extracted directory. If connection is refused, start the server first; if the port is busy, stop the old server."
  },
  {
    "id": "P09",
    "a": 7,
    "title": "TCP congestion control — simplified demonstration",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 07 - TCP Congestion Control/01 - TCP Congestion Control.pkt"
    ],
    "steps": [
      "Open the file; select Simulation mode.",
      "Use Edit Filters to select TCP and HTTP.",
      "On PC0 and PC1, open Desktop → Web Browser and visit http://192.168.1.10.",
      "Click Capture/Forward or Auto Capture/Play. Select a TCP event and inspect PDU details."
    ],
    "output": "TCP events and header fields (SYN, ACK, sequence numbers, advertised receive window).",
    "commands": "http://192.168.1.10",
    "note": "This saved exercise demonstrates TCP traffic only. Actual slow start, congestion avoidance and congestion window changes have not been verified.",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Observe TCP traffic",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - TCP Congestion Control.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click Server0 → Desktop → IP Configuration. Confirm 192.168.1.10 and mask 255.255.255.0."
          },
          {
            "text": "Click Server0 → Services → HTTP and confirm On."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.10"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Close device windows and click Simulation at the bottom-right."
          },
          {
            "text": "In Simulation Panel click Show All/None if all protocols are selected, then Edit Filters. Select TCP, HTTP and ARP. Close filters.",
            "where": "Packet Tracer / Simulation Panel / Edit Filters"
          },
          {
            "text": "Click PC0 → Desktop → Web Browser. Enter the URL and click Go. Repeat on PC1.",
            "command": "http://192.168.1.10"
          },
          {
            "text": "In Simulation Panel click Capture/Forward repeatedly, or the middle Auto Capture/Play button. Pause after TCP events appear."
          },
          {
            "text": "Widen the event panel or scroll horizontally until Type is visible. Click a colored TCP square, preferably a packet arriving at Server0."
          },
          {
            "text": "In PDU Information click Inbound PDU Details (or Outbound if available). Scroll to TCP and inspect ports, sequence number, ACK, flags and advertised window.",
            "where": "Packet Tracer / PDU Information / Inbound PDU Details"
          }
        ],
        "output": "TCP events and header fields (SYN, ACK, sequence numbers, advertised receive window)."
      }
    ],
    "theory": "TCP congestion control adjusts the congestion window (cwnd). Slow start grows cwnd rapidly; congestion avoidance grows it more gradually. Packet loss can trigger retransmission and window reduction. The saved Packet Tracer file only demonstrates TCP events, not measured cwnd or verified congestion phases.",
    "fix": "If no events appear, check HTTP is On, generate a new request and press Capture/Forward. The advertised receive window is not cwnd."
  },
  {
    "id": "P10",
    "a": 8,
    "title": "Python Flask web server and HTTP requests",
    "tool": "Python",
    "files": [
      "Assignment 08 - HTTP and Flask/01 - Python Flask.zip"
    ],
    "steps": [
      "Extract ZIP and open folder in VS Code.",
      "Install dependencies: python -m pip install flask requests.",
      "Run python server.py in terminal 1.",
      "Visit http://127.0.0.1:5000 in a browser.",
      "Run python client.py in terminal 2. Stop the server with Ctrl+C when finished."
    ],
    "output": "GET Response: Welcome to the Flask Server!\nStatus Code: 200\nPOST Response: JSON received\nStatus Code: 200",
    "commands": "python -m pip install flask requests\npython server.py\npython client.py",
    "note": "Run the Flask development server locally only.",
    "desc": "Open the prepared Python resource and verify the result.",
    "sections": [
      {
        "title": "Run the downloaded Python project",
        "steps": [
          {
            "text": "Click Download above. Open Downloads in File Explorer, right-click the ZIP, choose Extract All, then Extract."
          },
          {
            "text": "Start VS Code. Click File → Open Folder. Select the extracted folder containing server.py and client.py, then Select Folder."
          },
          {
            "text": "Click Terminal → New Terminal. Check Python is installed.",
            "command": "python --version",
            "where": "VS Code / Terminal / New Terminal"
          },
          {
            "text": "Confirm the terminal is in the folder with both Python files. On Windows, list the files.",
            "command": "dir"
          },
          {
            "text": "Install the two required packages in this terminal. Wait for the command to finish.",
            "command": "python -m pip install flask requests"
          },
          {
            "text": "In terminal 1, start the server. Leave this terminal running.",
            "command": "python server.py"
          },
          {
            "text": "Open Chrome or Edge, enter this URL in the address bar, and press Enter. The Flask welcome message should appear.",
            "command": "http://127.0.0.1:5000"
          },
          {
            "text": "Click the + button in the VS Code terminal panel to create terminal 2. Do not stop terminal 1. Confirm terminal 2 is in the same folder.",
            "where": "VS Code / Terminal panel / +"
          },
          {
            "text": "In terminal 2, run the client.",
            "command": "python client.py"
          },
          {
            "text": "Compare both terminal outputs with the example below."
          },
          {
            "text": "In the browser press F12 → Network, refresh the page, select the request and inspect Headers. Confirm status 200. The client terminal also shows the POST response."
          },
          {
            "text": "Return to terminal 1 and press Ctrl+C to stop Flask."
          }
        ],
        "output": "GET Response: Welcome to the Flask Server!\nStatus Code: 200\nPOST Response: JSON received\nStatus Code: 200"
      }
    ],
    "theory": "HTTP uses a request-response model. Flask creates a local web server; GET retrieves data and POST submits data. Status 200 means the request succeeded.",
    "fix": "If Python is not found, install Python 3 and reopen VS Code. If a file is not found, use File → Open Folder to select the extracted directory. If connection is refused, start the server first; if the port is busy, stop the old server."
  },
  {
    "id": "P11",
    "a": 9,
    "title": "FTP server and client — file transfer",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 09 - FTP/01 - FTP Server and Client.pkt"
    ],
    "steps": [
      "Open the file in Realtime mode.",
      "On PC0 → Desktop → Text Editor, create and save practical.txt if absent.",
      "On PC0 Command Prompt run ftp 192.168.1.10; log in with student / 1234.",
      "Run put practical.txt, then dir, then quit.",
      "On PC1 connect using the same credentials; run get practical.txt, then quit.",
      "Open practical.txt in PC1 Text Editor and compare its contents."
    ],
    "output": "230 Logged in\n226 Transfer complete\nDownloaded file matches original.",
    "commands": "ftp 192.168.1.10\nput practical.txt\ndir\nquit\nftp 192.168.1.10\nget practical.txt\nquit",
    "note": "Credentials are for the isolated simulated lab only.",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Verify server services",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 01 - FTP Server and Client.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click Server0 → Desktop → IP Configuration. Confirm 192.168.1.10 and mask 255.255.255.0."
          },
          {
            "text": "Click Server0 → Services → HTTP and confirm On."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.10"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Click Server0 → Services → FTP. Confirm FTP is On and the student account has Read, Write and List permissions. If missing, add username student and password 1234 with those permissions."
          },
          {
            "text": "Click PC0 → Desktop → Text Editor. Create a file with the text: File transfer completed successfully. Use File → Save and name it practical.txt."
          },
          {
            "text": "Click PC0 → Desktop → Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "Type the FTP command and press Enter.",
            "command": "ftp 192.168.1.10"
          },
          {
            "text": "At Username enter student and press Enter. At Password enter 1234 and press Enter. Confirm 230 Logged in."
          },
          {
            "text": "At ftp> upload the file.",
            "command": "put practical.txt"
          },
          {
            "text": "At ftp> list the server files; scroll to the bottom if needed.",
            "command": "dir"
          },
          {
            "text": "Exit FTP.",
            "command": "quit"
          },
          {
            "text": "Click PC1 → Desktop → Command Prompt.",
            "where": "Packet Tracer / PC1 / Desktop / Command Prompt"
          },
          {
            "text": "Type the FTP command and press Enter.",
            "command": "ftp 192.168.1.10"
          },
          {
            "text": "At Username enter student and press Enter. At Password enter 1234 and press Enter. Confirm 230 Logged in."
          },
          {
            "text": "At ftp> download the uploaded file.",
            "command": "get practical.txt"
          },
          {
            "text": "Exit FTP.",
            "command": "quit"
          },
          {
            "text": "On PC1 → Desktop → Text Editor → File → Open, choose practical.txt and check the text matches PC0."
          },
          {
            "text": "For protocol analysis switch to Simulation, use Edit Filters to select FTP and TCP, repeat the transfer and click Capture/Forward to inspect events."
          }
        ],
        "output": "230 Logged in\n226 Transfer complete\nDownloaded file matches original."
      }
    ],
    "theory": "FTP transfers files between a client and server using TCP. The control connection normally uses port 21; put uploads, get downloads and dir lists files. Authentication controls access. Traditional FTP is not encrypted.",
    "fix": "If login fails, confirm FTP is On and the account exists. If put fails, verify the local filename and Write permission. If get fails, check the server listing and Read permission."
  },
  {
    "id": "P12",
    "a": 3,
    "title": "Classful and classless IP addressing",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 03 - IP Addressing and Subnetting/02 - Classful and Classless.pkt"
    ],
    "steps": [
      "Open the file. Check PC0 IP 10.0.0.2/8 and PC3 IP 192.168.1.3/26.",
      "On Router0 run show ip interface brief.",
      "On PC0 ping 10.0.0.3 and 192.168.1.3."
    ],
    "output": "Classful /8 and classless /26 communicate; 0% loss expected.",
    "commands": "show ip interface brief\nping 10.0.0.3\nping 192.168.1.3",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Verify the network",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - Classful and Classless.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 10.0.0.2, Subnet Mask 255.0.0.0, Default Gateway 10.0.0.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC0 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC1 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 10.0.0.3, Subnet Mask 255.0.0.0, Default Gateway 10.0.0.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC1 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC2 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.2, Subnet Mask 255.255.255.192, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC2 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC3 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.3, Subnet Mask 255.255.255.192, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC3 / Desktop / IP Configuration"
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Confirm both router ports show up/up and the gateway IPs listed above. Vlan1 can be down."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 10.0.0.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Classful /8 and classless /26 communicate; 0% loss expected.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Classful addressing uses default masks: Class A /8, Class B /16 and Class C /24. Classless addressing uses flexible prefixes, such as /26 with 62 usable host addresses. The router connects the two example networks.",
    "fix": "Check the mask and default gateway on each PC. Verify the router ports are up/up and connected to the LAN matching their IP address."
  },
  {
    "id": "P13",
    "a": 3,
    "title": "Small LAN using switches and routers",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 03 - IP Addressing and Subnetting/03 - Small LAN.pkt"
    ],
    "steps": [
      "Open file; verify Router0 interfaces 192.168.1.1 and 192.168.2.1 are up/up.",
      "On PC0 ping 192.168.1.3 and 192.168.2.3."
    ],
    "output": "Both LANs communicate; 0% loss expected.",
    "commands": "show ip interface brief\nping 192.168.1.3\nping 192.168.2.3",
    "note": "",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Verify the network",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 03 - Small LAN.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.2, Subnet Mask 255.255.255.0, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC0 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC1 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.1.3, Subnet Mask 255.255.255.0, Default Gateway 192.168.1.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC1 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC2 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.2.2, Subnet Mask 255.255.255.0, Default Gateway 192.168.2.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC2 / Desktop / IP Configuration"
          },
          {
            "text": "Click PC3 → Desktop → IP Configuration. Select Static. Confirm IPv4 Address 192.168.2.3, Subnet Mask 255.255.255.0, Default Gateway 192.168.2.1. Close the window. Only correct values if they differ.",
            "where": "Packet Tracer / PC3 / Desktop / IP Configuration"
          },
          {
            "text": "Click Router0 on the diagram, then click CLI.",
            "where": "Packet Tracer / Router0 / CLI"
          },
          {
            "text": "Press Enter if needed. If the prompt ends in >, type enable. If it ends in (config)#, type end. The prompt should end in #."
          },
          {
            "text": "Type the following command and press Enter. Read the output.",
            "command": "show ip interface brief"
          },
          {
            "text": "Close the device window to return to the network diagram."
          },
          {
            "text": "Confirm both router ports show up/up and the gateway IPs listed above. Vlan1 can be down."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.2.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Both LANs communicate; 0% loss expected.\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A LAN connects devices in a limited area. Switches connect local hosts and routers forward packets between separate IP networks.",
    "fix": "Check the mask and default gateway on each PC. Verify the router ports are up/up and connected to the LAN matching their IP address."
  },
  {
    "id": "P14",
    "a": 6,
    "title": "Reliable TCP file transfer",
    "tool": "Python",
    "files": [
      "Assignment 06 - TCP Client Server/02 - TCP File Transfer.zip"
    ],
    "steps": [
      "Extract ZIP and open folder in VS Code.",
      "Ensure sample.txt is present.",
      "Run python server.py in terminal 1 and python client.py in terminal 2.",
      "Open received.txt and compare it with sample.txt. On Windows run fc.exe /b sample.txt received.txt."
    ],
    "output": "File sent successfully!\nFile received successfully!\nFC: no differences encountered",
    "commands": "python server.py\npython client.py\nfc.exe /b sample.txt received.txt",
    "note": "",
    "desc": "Open the prepared Python resource and verify the result.",
    "sections": [
      {
        "title": "Run the downloaded Python project",
        "steps": [
          {
            "text": "Click Download above. Open Downloads in File Explorer, right-click the ZIP, choose Extract All, then Extract."
          },
          {
            "text": "Start VS Code. Click File → Open Folder. Select the extracted folder containing server.py and client.py, then Select Folder."
          },
          {
            "text": "Click Terminal → New Terminal. Check Python is installed.",
            "command": "python --version",
            "where": "VS Code / Terminal / New Terminal"
          },
          {
            "text": "Confirm the terminal is in the folder with both Python files. On Windows, list the files.",
            "command": "dir"
          },
          {
            "text": "In VS Code Explorer, open sample.txt and note its contents. Ensure it is in the same folder as server.py."
          },
          {
            "text": "In terminal 1, start the server. Leave this terminal running.",
            "command": "python server.py"
          },
          {
            "text": "Click the + button in the VS Code terminal panel to create terminal 2. Do not stop terminal 1. Confirm terminal 2 is in the same folder.",
            "where": "VS Code / Terminal panel / +"
          },
          {
            "text": "In terminal 2, run the client.",
            "command": "python client.py"
          },
          {
            "text": "Compare both terminal outputs with the example below."
          },
          {
            "text": "In Explorer open received.txt. Compare it with sample.txt."
          },
          {
            "text": "In terminal 2, verify the files are identical.",
            "command": "fc.exe /b sample.txt received.txt"
          }
        ],
        "output": "File sent successfully!\nFile received successfully!\nFC: no differences encountered"
      }
    ],
    "theory": "TCP delivers bytes reliably and in order. The server reads a file in binary mode and sends it; the client receives chunks until the connection closes and writes them into a new file. Comparing both files verifies the transfer.",
    "fix": "If Python is not found, install Python 3 and reopen VS Code. If a file is not found, use File → Open Folder to select the extracted directory. If connection is refused, start the server first; if the port is busy, stop the old server."
  },
  {
    "id": "P15",
    "a": 1,
    "title": "Hybrid wired and wireless network",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/08 - Wired and Wireless Topology.pkt"
    ],
    "steps": [
      "Open 08 - Wired and Wireless Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Check that both laptops are connected to SSID FNLAB and Wireless0 has its configured IP address.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Wired and Wireless: ping 192.168.1.4",
    "note": "",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Wired and Wireless topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 08 - Wired and Wireless Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click Access Point → Config → Port 1. Confirm SSID FNLAB and port On."
          },
          {
            "text": "On each laptop click Desktop → PC Wireless → Connect; select FNLAB if not already connected. If no wireless adapter exists, use Physical tab: power off, replace Ethernet module with WPC300N, power on."
          },
          {
            "text": "On Laptop1 → Desktop → IP Configuration select Wireless0 and verify 192.168.1.4 / 255.255.255.0."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A wired and wireless network connects Ethernet devices and Wi-Fi clients through an access point and switch.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P16",
    "a": 8,
    "title": "HTTP and FTP services",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 08 - HTTP and Flask/02 - HTTP and FTP.pkt"
    ],
    "steps": [
      "Open the file in Realtime mode.",
      "On PC0 → Desktop → Web Browser, visit http://192.168.1.10.",
      "Open PC0 Command Prompt; run ftp 192.168.1.10.",
      "Log in with student / 1234; run dir and quit."
    ],
    "output": "HTTP: Cisco Packet Tracer webpage\nFTP: 230 Logged in; directory listing.",
    "commands": "http://192.168.1.10\nftp 192.168.1.10\ndir\nquit",
    "note": "Credentials are for the simulated lab only.",
    "desc": "Open the prepared Packet Tracer resource and verify the result.",
    "sections": [
      {
        "title": "Verify server services",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - HTTP and FTP.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click Server0 → Desktop → IP Configuration. Confirm 192.168.1.10 and mask 255.255.255.0."
          },
          {
            "text": "Click Server0 → Services → HTTP and confirm On."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.10"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          },
          {
            "text": "Click Server0 → Services → FTP. Confirm FTP is On and the student account has Read, Write and List permissions. If missing, add username student and password 1234 with those permissions."
          },
          {
            "text": "Click PC0 → Desktop → Web Browser. Enter the URL and click Go. Confirm the default Cisco webpage opens.",
            "command": "http://192.168.1.10"
          },
          {
            "text": "Click PC0 → Desktop → Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "Type the FTP command and press Enter.",
            "command": "ftp 192.168.1.10"
          },
          {
            "text": "At Username enter student and press Enter. At Password enter 1234 and press Enter. Confirm 230 Logged in."
          },
          {
            "text": "At ftp> list the server files; scroll to the bottom if needed.",
            "command": "dir"
          },
          {
            "text": "Exit FTP.",
            "command": "quit"
          }
        ],
        "output": "HTTP: Cisco Packet Tracer webpage\nFTP: 230 Logged in; directory listing."
      }
    ],
    "theory": "FTP transfers files between a client and server using TCP. The control connection normally uses port 21; put uploads, get downloads and dir lists files. HTTP retrieves web pages using request and response messages, normally on TCP port 80.",
    "fix": "If login fails, confirm FTP is On and the account exists. If put fails, verify the local filename and Write permission. If get fails, check the server listing and Read permission."
  },
  {
    "id": "P17",
    "a": 1,
    "title": "Mesh and Point-to-Point network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/04 - Mesh Topology.pkt",
      "Assignment 01 - Network Topologies/06 - Point to Point Topology.pkt"
    ],
    "steps": [
      "Open 04 - Mesh Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout.",
      "Open 06 - Point to Point Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.2. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Mesh: ping 192.168.1.4\nPoint to Point: ping 192.168.1.2",
    "note": "Redundant switch links may be amber because STP prevents loops.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Mesh topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 04 - Mesh Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Point to Point topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 06 - Point to Point Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.2"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.2: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A mesh connects every switch to every other switch, providing redundant paths. STP prevents Ethernet loops.\n\nPoint-to-point topology connects two devices directly through a single link.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P18",
    "a": 1,
    "title": "Mesh and Bus network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/04 - Mesh Topology.pkt",
      "Assignment 01 - Network Topologies/02 - Bus Topology.pkt"
    ],
    "steps": [
      "Open 04 - Mesh Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout.",
      "Open 02 - Bus Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Mesh: ping 192.168.1.4\nBus: ping 192.168.1.4",
    "note": "Redundant switch links may be amber because STP prevents loops. Bus is represented by a hub-based shared medium, not a physical coaxial bus.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Mesh topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 04 - Mesh Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Bus topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 02 - Bus Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A mesh connects every switch to every other switch, providing redundant paths. STP prevents Ethernet loops.\n\nBus topology uses a shared communication medium. Our hub repeats frames to other ports, demonstrating a logical shared bus rather than a physical coaxial backbone.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P19",
    "a": 1,
    "title": "Ring and Tree network topologies",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/03 - Ring Topology.pkt",
      "Assignment 01 - Network Topologies/07 - Tree Topology.pkt"
    ],
    "steps": [
      "Open 03 - Ring Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.3. Repeat if initial ARP causes a timeout.",
      "Open 07 - Tree Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.4. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Ring: ping 192.168.1.3\nTree: ping 192.168.1.4",
    "note": "Redundant switch links may be amber because STP prevents loops.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Ring topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 03 - Ring Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.3"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.3: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      },
      {
        "title": "Tree topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 07 - Tree Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.4"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.4: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "A ring connects switches in a closed loop. Ethernet STP blocks redundant paths to prevent loops; this is not token-ring operation.\n\nTree topology organizes devices in a hierarchy with a root switch and branches.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "P20",
    "a": 1,
    "title": "Hybrid network topology",
    "tool": "Packet Tracer",
    "files": [
      "Assignment 01 - Network Topologies/05 - Hybrid Topology.pkt"
    ],
    "steps": [
      "Open 05 - Hybrid Topology.pkt in Cisco Packet Tracer. Select Realtime mode.",
      "Open PC0 → Desktop → Command Prompt and run ping 192.168.1.8. Repeat if initial ARP causes a timeout."
    ],
    "output": "Expected: successful ping replies; 4 sent, 4 received, 0% loss after convergence.",
    "commands": "Hybrid: ping 192.168.1.8",
    "note": "Redundant switch links may be amber because STP prevents loops.",
    "desc": "Test connectivity between the configured network nodes.",
    "sections": [
      {
        "title": "Hybrid topology",
        "steps": [
          {
            "text": "Click the download button above. In your browser Downloads list, choose Show in folder. The file ends in .pkt."
          },
          {
            "text": "Start Cisco Packet Tracer and sign in if prompted. Click File → Open (Ctrl+O), browse to Downloads, select 05 - Hybrid Topology.pkt, and click Open."
          },
          {
            "text": "Click Realtime at the bottom-right. Check that the connected devices are visible. Allow links to settle; do not rebuild the topology."
          },
          {
            "text": "Click PC0 on the network diagram."
          },
          {
            "text": "In the device window, click Desktop, then Command Prompt.",
            "where": "Packet Tracer / PC0 / Desktop / Command Prompt"
          },
          {
            "text": "At the C:\\> prompt, type the command below (do not type the prompt). Press Enter.",
            "command": "ping 192.168.1.8"
          },
          {
            "text": "Check the four replies and packet statistics. If the first packet times out, run the same command again. A successful repeat should show 0% loss."
          }
        ],
        "output": "Reply from 192.168.1.8: bytes=32 ...\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)"
      }
    ],
    "theory": "Hybrid topology combines two or more topologies. This file combines star branches with a ring of switches.",
    "fix": "If ping fails, check PC0 and destination IPv4 addresses and subnet mask (255.255.255.0), green cable indicators and Realtime mode. Amber redundant switch links can be normal due to STP."
  },
  {
    "id": "A02",
    "a": 2,
    "title": "Wireshark OSI layer analysis",
    "tool": "Wireshark",
    "files": [
      "Assignment 02 - Wireshark OSI Layers/OSI Layer Analysis.pcapng"
    ],
    "steps": [
      "Open the capture in Wireshark.",
      "Apply eth, ip, tcp and dns filters separately.",
      "Expand the relevant packet headers and identify MAC addresses, IP addresses, ports and DNS fields if present.",
      "If a protocol is missing, generate appropriate traffic in a fresh authorized capture."
    ],
    "output": "Packet details show link, network, transport and application fields where captured.",
    "commands": "eth\nip\ntcp\ndns",
    "note": "Review and sanitize the capture before publishing. Never publish raw personal traffic.",
    "desc": "Open the prepared Wireshark resource and verify the result.",
    "sections": [
      {
        "title": "Open or capture packets, then inspect headers",
        "steps": [
          {
            "text": "Download the .pcapng file if a reviewed capture is available. Open Wireshark → File → Open (Ctrl+O), choose the downloaded file, then Open. You can also create a fresh capture using the next steps."
          },
          {
            "text": "For a fresh capture, return to the Wireshark welcome screen (File → Close if a file is open). Double-click your active Wi-Fi or Ethernet interface with a moving activity graph.",
            "where": "Wireshark / Welcome screen / Capture interfaces"
          },
          {
            "text": "Open Windows Command Prompt (Win+R, type cmd, Enter). Generate IPv4 ICMP traffic.",
            "command": "ping -4 8.8.8.8"
          },
          {
            "text": "Generate a DNS lookup in CMD.",
            "command": "nslookup example.com"
          },
          {
            "text": "Generate TCP traffic by opening example.com in a browser."
          },
          {
            "text": "Return to Wireshark and click the red Stop square at the top-left. The upper pane lists packets; the middle pane shows decoded details; the bottom pane shows bytes.",
            "where": "Wireshark / Capture toolbar / Stop"
          },
          {
            "text": "Replace the display filter with this value and press Enter.",
            "command": "eth"
          },
          {
            "text": "Select a matching packet in the top pane. Expand Ethernet II in the middle pane and observe source and destination MAC addresses. If none appear, generate the relevant traffic again."
          },
          {
            "text": "Replace the display filter with this value and press Enter.",
            "command": "ip"
          },
          {
            "text": "Select a matching packet in the top pane. Expand Internet Protocol Version 4 in the middle pane and observe source and destination IP addresses. If none appear, generate the relevant traffic again."
          },
          {
            "text": "Replace the display filter with this value and press Enter.",
            "command": "tcp"
          },
          {
            "text": "Select a matching packet in the top pane. Expand Transmission Control Protocol in the middle pane and observe source/destination ports, sequence and flags. If none appear, generate the relevant traffic again."
          },
          {
            "text": "Replace the display filter with this value and press Enter.",
            "command": "dns"
          },
          {
            "text": "Select a matching packet in the top pane. Expand Domain Name System in the middle pane and observe query name and response if available. If none appear, generate the relevant traffic again."
          },
          {
            "text": "Save a fresh capture using File → Save As. Do not publish raw personal traffic; use a reviewed or synthetic lab capture."
          }
        ],
        "output": "Packet details show link, network, transport and application fields where captured."
      }
    ],
    "theory": "Wireshark captures and decodes network packets. Ethernet headers show link-layer addresses, IPv4 shows network addresses, TCP/UDP show transport ports, and DNS is an application-layer protocol.",
    "fix": "If the list is empty, check the active interface and clear the display filter. Generate traffic again. If ICMP replies are blocked, inspect outgoing requests. Captured values vary."
  },
  {
    "id": "A05",
    "a": 5,
    "title": "Wireshark IPv4 packet analysis",
    "tool": "Wireshark",
    "files": [
      "Assignment 05 - Wireshark IPv4/IPv4 Packet Analysis.pcapng"
    ],
    "steps": [
      "Open capture in Wireshark.",
      "Apply ip.version == 4 && icmp.",
      "Select an echo request and expand Internet Protocol Version 4.",
      "Inspect version, header length, total length, TTL, protocol, source and destination. Click destination address to see highlighted hexadecimal bytes."
    ],
    "output": "IPv4 version 4; ICMP protocol 1; destination 8.8.8.8 corresponds to 08 08 08 08 when using the lab ping.",
    "commands": "ip.version == 4 && icmp",
    "note": "Review and sanitize the capture before publishing. Values depend on the capture.",
    "desc": "Open the prepared Wireshark resource and verify the result.",
    "sections": [
      {
        "title": "Open or capture packets, then inspect headers",
        "steps": [
          {
            "text": "Download the .pcapng file if a reviewed capture is available. Open Wireshark → File → Open (Ctrl+O), choose the downloaded file, then Open. You can also create a fresh capture using the next steps."
          },
          {
            "text": "For a fresh capture, return to the Wireshark welcome screen (File → Close if a file is open). Double-click your active Wi-Fi or Ethernet interface with a moving activity graph.",
            "where": "Wireshark / Welcome screen / Capture interfaces"
          },
          {
            "text": "Open Windows Command Prompt (Win+R, type cmd, Enter). Generate IPv4 ICMP traffic.",
            "command": "ping -4 8.8.8.8"
          },
          {
            "text": "Return to Wireshark and click the red Stop square at the top-left. The upper pane lists packets; the middle pane shows decoded details; the bottom pane shows bytes.",
            "where": "Wireshark / Capture toolbar / Stop"
          },
          {
            "text": "Click the display filter bar at the top (not the capture filter on the welcome screen). Type the filter and press Enter.",
            "command": "ip.version == 4 && icmp"
          },
          {
            "text": "Select an Echo (ping) request in the packet list. In the middle pane click the arrow beside Internet Protocol Version 4.",
            "where": "Wireshark / Packet list / Packet details / Internet Protocol Version 4"
          },
          {
            "text": "Read Version, Header Length, Total Length, TTL, Protocol, Source and Destination Address. Click Destination Address to highlight its bytes below."
          },
          {
            "text": "Compare 8.8.8.8 with hexadecimal 08 08 08 08. Other captured addresses and TTL values may differ."
          },
          {
            "text": "Save a fresh capture using File → Save As. Do not publish raw personal traffic; use a reviewed or synthetic lab capture."
          }
        ],
        "output": "IPv4 version 4; ICMP protocol 1; destination 8.8.8.8 corresponds to 08 08 08 08 when using the lab ping."
      }
    ],
    "theory": "Wireshark captures and decodes network packets. IPv4 is a network-layer protocol. Its header contains addresses, length, TTL, protocol and fragmentation fields. ICMP uses protocol number 1.",
    "fix": "If the list is empty, check the active interface and clear the display filter. Generate traffic again. If ICMP replies are blocked, inspect outgoing requests. Captured values vary."
  }
];
