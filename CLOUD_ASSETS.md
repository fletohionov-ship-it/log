# VULFT Cloud Assets

Release: [cloud-assets-v1](https://github.com/fletohionov-ship-it/log/releases/tag/cloud-assets-v1)

| Asset | Purpose | SHA-256 |
|---|---|---|
| [win10_pro_22h2_ru_19045_3803_x64_by_revision_iso.torrent](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/win10_pro_22h2_ru_19045_3803_x64_by_revision_iso.torrent) | Windows 10 Pro 22H2 RU x64 ISO via BitTorrent (3,130,392,576 bytes) | info hash 8da6d109c55edd46f239a2047d1c07f1c7e69a54 |
| [aria2-1.37.0-win-64bit-build1.zip](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/aria2-1.37.0-win-64bit-build1.zip) | Portable torrent client (aria2c.exe) for automation | 67d015301eef0b612191212d564c5bb0a14b5b9c4796b76454276a4d28d9b288 |
| [VMware-Workstation-17.0.0-20800274.exe](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/VMware-Workstation-17.0.0-20800274.exe) | VMware Workstation Pro 17 installer | d054407b1500c8edba054bd592787bea46e2561980c0d1905469d3b2e2709f05 |
| [download_win10_iso_torrent.ps1](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/download_win10_iso_torrent.ps1) | Manual helper: downloads aria2, torrent, ISO and verifies hash | - |
| [MAGNET.txt](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/MAGNET.txt) | Magnet link and hashes | - |
| [SHA256SUMS.txt](https://github.com/fletohionov-ship-it/log/releases/download/cloud-assets-v1/SHA256SUMS.txt) | Checksums | - |

## ISO
- File: `win10_pro_22h2_ru_19045_3803_x64_by_revision.iso`
- Size: 3130392576 bytes
- SHA-256: `36cae0b2307ae6bf156351898316fa3201a7db5be679c80e00f29ad1308e2569`
- Download flow for VULFT Agent/Desktop: download `aria2-1.37.0-win-64bit-build1.zip`, unpack `aria2c.exe`, download the `.torrent`, run `aria2c.exe --dir=<dest> --seed-time=0 --check-integrity=true <torrent>`, verify SHA-256. No ISO splitting needed.
