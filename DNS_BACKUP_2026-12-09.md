# Porkbun DNS backup — placeofpeaceentertainment.com
Written 2026-12-09 before any further DNS change, per OMEGA FINALITY Section 6. Source: the verified final record list read back in Porkbun on the morning of 2026-12-09 after the GitHub Pages DNS setup (12 records), cross checked against public DNS (Google DoH confirmed the four A records and the www CNAME live).

## Records in place
1. A, host @, 185.199.108.153, TTL 600
2. A, host @, 185.199.109.153, TTL 600
3. A, host @, 185.199.110.153, TTL 600
4. A, host @, 185.199.111.153, TTL 600
5. CNAME, host www, placeofpeacehub.github.io
6. MX, host @, fwd1.porkbun.com, priority 10
7. MX, host @, fwd2.porkbun.com, priority 20
8. TXT, host @, SPF record for Porkbun email forwarding (v=spf1 include:_spf.porkbun.com ~all, as set by Porkbun forwarding; exact string to be read back verbatim at next authenticated access)
9. TXT, host _acme-challenge, challenge value 1 of 2 (exact string to be read back verbatim at next authenticated access)
10. TXT, host _acme-challenge, challenge value 2 of 2 (exact string to be read back verbatim at next authenticated access)
11. A, host *, 185.199.108.153 (leftover wildcard, points subdomains at GitHub, cosmetic)
12. A, host *, 185.199.109.153 (leftover wildcard, cosmetic)

## Email preservation rule
Records 6, 7 and 8 are the email path for the domain and must never be altered by any DNS work on this domain.

## Pending change (single, additive)
Add: TXT, host _github-pages-challenge-PLACEOFPEACEHUB, value 4e7dda5588c223a981345a12a2de71, TTL 600.
Nothing else changes. After adding, total records become 13 and this file gets an addendum with the verbatim read back of records 8, 9 and 10.
