# MaxMind test databases

These small public test databases come from [MaxMind-DB](https://github.com/maxmind/MaxMind-DB/tree/a48de898b69694c7d177c8918d98df91912338fc/test-data), commit `a48de898b69694c7d177c8918d98df91912338fc`:

- `GeoIP2-City-Test.mmdb`, renamed `GeoLite2-City.mmdb` for the server's expected path.
- `GeoLite2-ASN-Test.mmdb`, renamed `GeoLite2-ASN.mmdb`.

They are test fixtures, not production geolocation databases. Copyright (c) 2013–2026 MaxMind, Inc. The upstream MIT license is included in `LICENSE-MIT`. Tests run the unmodified server in an isolated working directory whose `data` directory points here; no MaxMind credentials or production databases are needed.
