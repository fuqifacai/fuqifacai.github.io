[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)


1 What is RDP
What is the Remote Desktop Protocol (RDP)?
The Remote Desktop Protocol (RDP) is a protocol or technical standard used to operate a desktop computer remotely. Remote desktop software can use several different protocols, such as RDP, Independent Computing Architecture (ICA), and Virtual Network Computing (VNC), but RDP is the most commonly used. RDP was originally released by Microsoft and can be used on most Windows operating systems, and Mac operating systems also provide corresponding support.
What does “remote desktop” mean?
A remote desktop is the ability to connect to and use a distant desktop computer from another computer. Remote desktop users can access their desktop, open and edit files, and use various applications as if they were actually sitting in front of the desktop computer. Employees often use remote desktop software to access their office computers while traveling or working from home.
Remote desktop access is significantly different from cloud computing, even though both allow employees to work remotely. In cloud computing, users access files and applications stored in the cloud (specifically, on cloud servers). By contrast, when using remote desktop software, users are actually accessing their physical desktop computer and can only use files and applications stored locally on that desktop computer. For remote workers, cloud computing is sometimes easier to use and implement, but many companies have not yet migrated to the cloud, or cannot migrate to the cloud for security or regulatory reasons.
How does RDP work?
It can be compared to remotely controlling a drone or a toy car. The user presses buttons and steers the distant drone or toy car, transmitting commands to them. Using RDP is a bit like that: the user’s mouse movements and keystrokes are transmitted remotely over the internet to their desktop computer, rather than over radio waves. The user’s desktop is displayed on the computer they are connecting from, as if they were sitting in front of the desktop.
The RDP protocol opens a dedicated network channel for sending data back and forth between the two connected computers (the remote desktop and the computer currently in use). To do this, it always uses network port 3389. Mouse movements, keystrokes, the desktop display, and all other necessary data are sent over this channel using TCP/IP, the transport protocol used for most kinds of internet traffic. RDP also encrypts all data, improving security over public internet connections.
Because keyboard and mouse activity must be encrypted and transmitted over the internet (which takes a few milliseconds), and because the desktop display must be sent back to the user, some delay often occurs. For example, if the user double-clicks an application to open it, the “double-click” may wait a few milliseconds before it is executed, because the user action must be transmitted to the desktop before it is carried out. Then, when the application opens, there is also a brief delay while the display is sent back to the user.
What are the advantages and disadvantages of using RDP?
RDP has several advantages. One advantage is that it does not require a VPN. Data is also stored securely on the user’s desktop, rather than on a cloud server or on the user’s insecure personal device. In addition, RDP allows companies with traditional on-premises IT setups to enable employees to work from home.
However, RDP can cause users to experience latency, especially if their local internet connection is slow. This can frustrate remote employees and reduce their productivity. RDP also has some serious security vulnerabilities and is susceptible to cyberattacks.

What are common web application security vulnerabilities?
A vulnerability is a flaw or error in the construction of a piece of software that allows an attacker to gain unauthorized access. It is like a door latch on a house being installed improperly, allowing a criminal to break in.
The most important vulnerabilities in RDP are listed below:
1. Weak user login credentials. Most desktop computers are protected with passwords, and users often set those passwords casually. The problem is that the same passwords are often also used for RDP remote login. Companies usually do not manage these passwords to ensure their strength, and often leave these remote connections exposed to brute-force or credential-stuffing attacks.
2. Unrestricted port access. RDP connections almost always use port 3389*. Attackers can assume this is the port in use and target it for on-path attacks.
*In a network, a port is a software-based logical location designated for certain types of connections. Assigning different processes to different ports helps the computer keep track of those processes. For example, HTTP traffic always goes to port 80, while HTTPS traffic always goes to port 443.
What are some ways to address these RDP vulnerabilities?
Reduce the prevalence of weak login credentials:
Single sign-on (SSO): Many enterprises already use SSO services to manage user logins for various applications. SSO gives enterprises a simpler way to enforce strong passwords and to implement more secure measures such as two-factor authentication (2FA). The user login vulnerability described above can be fixed by moving RDP remote access behind SSO. For example, Cloudflare Zero Trust can help enterprises achieve this goal.
Password management and enforcement: For some companies, moving RDP behind SSO may not be an option. At a minimum, however, they should require employees to reset their desktop passwords to stronger ones.
Defend against port-based attacks:
Lock down port 3389: Secure tunnel software helps prevent attackers from sending requests that reach port 3389. After a secure tunnel (such as Cloudflare Tunnel) is used, all requests that do not go through the tunnel are intercepted.
Firewall rules: A company firewall can be configured manually so that only traffic from allowlisted IP address ranges (for example, devices known to belong to employees) can pass through port 3389. However, this method requires a great deal of manual work. If an attacker hijacks an allowlisted IP address, or if an employee device is compromised, the system is still vulnerable. In addition, it is often difficult to identify all employee devices in advance and add them to the allowlist, so blocked employees keep submitting IT requests.
What other vulnerabilities does RDP have?
RDP has other vulnerabilities that have technically been patched, but if they are left unchecked they remain serious.
One of the most serious vulnerabilities in RDP is called “BlueKeep.” BlueKeep (officially classified as CVE-2019-0708) is a vulnerability in which an attacker can execute any code they want on a computer by sending a specially crafted request to a specific port (usually 3389). BlueKeep is wormable, which means it can spread to every computer on a network without any action from the user.
The best defense is to disable RDP unless it is necessary. Using a firewall to block port 3389 also helps. Microsoft eventually released a patch in 2019 to correct this vulnerability, and it is essential that system administrators install this patch.
Like any other program or protocol, RDP also has several other vulnerabilities, most of which can be eliminated by always using the latest version of the protocol. Vendors usually patch vulnerabilities in each new version of the software they release.

2 What is XRDP
XRDP uses Microsoft’s Remote Desktop Protocol (RDP) to provide a graphical interface for logging in to a computer. XRDP accepts connections from a variety of RDP clients. For example:
- FreeRDP
- rdesktop
- KRDC
- NeutrinoRDP
- Windows MSTSC (Microsoft Terminal Services Client, aka mstsc.exe)
- Microsoft Remote Desktop (found on Microsoft Store, which is distinct from MSTSC)
XRDP is aimed primarily at Linux operating systems. It lets Windows, using its built-in remote desktop, remotely control a Linux system running XRDP over the RDP protocol, so that remote graphical control can be achieved.

3 XRDP service components

https://github.com/neutrinolabs/xrdp
xrdp — an open-source RDP server
xrdp uses the Microsoft Remote Desktop Protocol (RDP) to provide a graphical login to a remote machine. xrdp accepts connections from a variety of RDP clients:
- FreeRDP
- rdesktop
- KRDC
- NeutrinoRDP
- Windows MSTSC (Microsoft Terminal Services Client, aka mstsc.exe)
- Microsoft Remote Desktop (found on Microsoft Store, which is distinct from MSTSC)
Many of these work on some or all versions of Windows, Mac OS, iOS, and/or Android.
By default, RDP transport uses TLS encryption.

Features
Remote desktop access
- Connect to a Linux desktop from anywhere using RDP (requires the xorgxrdp Xorg module)
- Reconnect to an existing session
- Session resizing (at connect time and while running)
- RDP/VNC proxy (connect through xrdp to another RDP/VNC server)

Access to remote resources
- Bidirectional clipboard transfer (text, bitmaps, files)
- Audio redirection (requires building extra modules)
- Microphone redirection (requires building extra modules)
- Drive redirection (mount local client drives on the remote machine)

Supported platforms
xrdp is aimed primarily at GNU/Linux operating systems. x86 (including x86-64) and ARM processors are the most mature architectures for running xrdp. See also the platform support layer.
Some components (such as xorgxrdp and the RemoteFX codec) are specially optimized for x86 using SIMD instructions. Therefore, running xrdp on an x86 processor gives a fully accelerated experience.

4 Installing the XRDP service on Debian

# Install xrdp
sudo apt -y install xrdp 
# Check xrdp status
sudo systemctl status xrdp

If you see the output below, the installation succeeded. On Debian the firewall is turned off, so you do not need to configure opening port 3389.
3389 is the default port of the xrdp protocol.
Illustration

![](/img/20240115-1.png)


Then just use mstsc or a similar client to connect.

5 Black screen when connecting
Black screen on connection
You only need to edit the /etc/xrdp/startwm.sh file: (however, this file does not exist on Red Hat)
1. Open the file
sudo vim /etc/xrdp/startwm.sh
2. Add the configuration
unset DBUS_SESSION_BUS_ADDRESS
unset XDG_RUNTIME_DIR
. $HOME/.profile
3. Restart the xrdp service
sudo systemctl restart xrdp.service
Notes:
1. Sometimes, because of differences in access, change ListenAddress in the /etc/xrdp/sesman.ini file to 0.0.0.0 to allow all access; otherwise only the local machine can connect.
2. If the black screen lasts a long time, wait patiently on the client for a while.

6 Displaying a corresponding program on remote connection
By default the desktop is started, but this can be changed.
In sudo vim /etc/xrdp/startwm.sh
/usr/bin/qq  When you try to start, the QQ program is launched; you can replace it with any program you want.
See the screenshot below:
![](/img/20240115-2.png)
