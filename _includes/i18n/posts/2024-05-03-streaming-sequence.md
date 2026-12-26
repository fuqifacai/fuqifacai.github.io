[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## Chapter 3: Streaming Sequence Diagram



## Overall sequence overview

The flow is as follows. 1. The two connecting parties (Peers) exchange (Signaling) their respective SessionDescription data through a third-party server.

2. The two connecting parties (Peers) obtain their own NAT structure, subnet IP, and public IP and port from the STUN Server through the STUN protocol. We call this IP and port an ICE Candidate.

3. The two connecting parties (Peers) exchange (Signalling) their respective ICE Candidates through a third-party server. If both parties are behind the same NAT, they can establish a connection using only intranet Candidates; otherwise, if they are behind asymmetric NAT, they need to communicate using the public Candidates identified by the STUN Server.

4. If a connection still cannot be established using only the public Candidates discovered through the STUN Server — in other words, if at least one of the two connecting parties (Peers) is behind symmetric NAT — then the client (Peer) behind symmetric NAT needs to seek the relay service provided by a TURN Server, and then share (Signalling) the relay-form Candidate with the other party (Peer).

5. The two connecting parties (Peers) send packets to the target IP and port, and, using the keys involved in the SessionDescription and the content they expect to transmit, establish an encrypted long-lived connection.

A (local) and B (remote) represent two people. They initialize and each create a PeerConnection, and add the local media stream to the PeerConnection. The processing flow is as follows.

1.  A creates an Offer
2.  A saves the Offer (sets the local description)
3.  A sends the Offer to B
4.  B saves the Offer (sets the remote description)
5.  B creates an Answer
6.  B saves the Answer (sets the local description)
7.  B sends the Answer to A
8.  A saves the Answer (sets the remote description)
9.  A sends Ice Candidates to B
10.  B sends Ice Candidates to A
11.  A and B receive each other’s media streams and play them

## Sequence diagram

![Chapter 3: Streaming Sequence Diagram](https://www.shxcj.com/wp-content/uploads/2024/09/image-587.png)

## Diagram from the perspective of communication roles

![Chapter 3: Streaming Sequence Diagram](https://www.shxcj.com/wp-content/uploads/2024/09/image-586.png)

## Notes

Here are specific explanations for some situations in the sequence diagram:

1.  The diagram above is not entirely the API call flow. When programming, readers still need to refer to the WebRTC documentation or source comments.
2.  The user who enters the room first is the initiator (Indicator); the user who enters later is the participant (Participant). If, when the participant enters the room, the signaling server already has offerSdp and even (the initiator’s) ICE candidate information, the signaling server can return them to the participant together with the ICE server addr.
3.  add audio & video tracks is not a critical step in the connection flow, and can also be performed after the ICE flow.
4.  After SetLocalDescription succeeds, the SDP negotiation flow and the ICE candidate flow start at the same time.
5.  Once both parties in the call have successfully connected to the selected ICE server, they can start sending streams to each other.
6.  In [multi-party conference server architecture](https://webrtc.mthli.com/basic/mesh-mcu-sfu/), the SFU server generally also acts as the ICE server.
