# Synthetic evidence registry

All entries describe fictional evidence supplied during the exercise, not collected forensic originals.

| ID | Source | Observation |
|---|---|---|
| E001 | FIM | payroll.csv unchanged; config.ini modified; audit.log missing; update.ps1 new |
| E002 | Windows Security | 4624 interactive logon; 4688 PowerShell creation; 4663 write and DELETE access |
| E003 | EDR | explorer.exe → OUTLOOK.EXE → WINWORD.EXE → powershell.exe |
| E004 | Mail metadata | Payroll_Adjustment.docm delivered to Finance; sender unverified |
| E005 | Network | Four PowerShell connections to documentation IP 203.0.113.45:443 |
| E006 | Derived frequency analysis | 60-second intervals; 824 B sent and 312 B received per connection |
| E007 | Artifact metadata | Unsigned update.ps1, 4,812 bytes; synthetic SHA-256 d42b8f0a9c71e635b20d4f89a713c682e9f014b7d5638ac291ef40b675cd328a |
| E008 | EDR hunt | Finance, HR and Operations match; execution observed in Finance and HR; IT differs |
| E009 | Internal network | SMB Finance to HR and Operations; RDP IT to Finance |
| E010 | Email gateway | Matching attachments delivered to Finance, HR and Operations |
| E011 | Behavioral analysis | Attachment classified malicious; unauthorized execution and changes observed in simulation |
| E012 | Endpoint review | Finance and HR unauthorized changes; Operations no observed execution; IT no matching execution |
| E013 | SMB review | Routine sharing observed; no matching transfers or unauthorized remote logons observed; incomplete coverage |
