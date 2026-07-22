
## The Lab

For the past few years I have been getting into home labbing, seeing what kind of services that I am able to use
and to help me move away from some of the subscriptions that I have had for a while.


One of my concerns was always going to be ease of access to my services. Which is why I have a PFSense router apart of the stack,
since it gives my a bunch of ways to access everything on the network through VPNs and it means that I don't have to expose everthing via something like an nginx proxy.


### Multple VPNS

My PFSense router hosts both OpenVPN and Wireguard since I was never going to be happy with what each offered individually. Wireguard is great for my personal use on my phone and laptop, since I can go through the setup on my own. However, I have other people who want access to services, that are not as technically inclined as I am. 
Getting them to install Wireguard on each device, get me their public keys, provide back the server public keys is a royal pain that I do not want to go through.
For these people, I just give them a OpenVPN connection, since it is much easier.

OpenVPN does have some issues, mainly that it has a really big speed cost compared to Wireguard, and it is not easy to do a half-tunnel connection. 
WireGuard has none of these issues with is the reason that I prefer it. I also could have used TailScale, either to the router, or to each VM, but I would rather not have to rely on a service with no guarantee that will stay free.


### VMs 
I currently run a few VMs for either a collection of services that would benefit from having access to the same hardware (mainly drives), or so that I can leverage NixOS for configuration. Also, using NixOS lets me take advantage of services that are only avalible (easily) through a docker container, such as Readarr. NixOS has really good integration with OCI containers, so you can spin up a container as a service instead of trying to manage docker at the same time as all the other services in a single VM.


### LXC Containers
There are an odd set of services that take nothing to setup and leave running, like searXNG and gotify. For these kinds of services, using an LXC container makes setting up these services easy.


### Back-ups and redundancy
As for backups, there are almost no backups. I sometimes take a cold storage backup of NextCloud, but other than that, everything is designed to be lost and be easy to get back. 
There is redundancy drives through RAID specifically for NextCloud, since it does make the risk of losing data lower. Also, RAID makes sure that NextCloud has better uptime, even in the case of a hard drive faliure.

