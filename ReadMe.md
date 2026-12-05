# ip-geo

A simple http-server which displays information about the current connection:

![ip and ip version display](./docs/image.png)

## Setup

Enter your MaxMind account id and license key in the secrets files (remove `.example` extension).

Node and pnpm versions are defined in `package.json` under `engines`. Install dependencies with `pnpm install --frozen-lockfile` and run tests with `pnpm test`; tests use the public MaxMind fixtures in `tests/fixtures`, not your production databases.

For Docker Compose, export the build version before building or starting:

```sh
export NODE_VERSION=$(node -p 'require("./package.json").engines.node')
docker compose up --build
```

## Limitations

The tool blindly trusts whatever IP source is configured via the `IP_SOURCE` environment variable (cloudflare, forwarded_for, real_ip, or socket). Ensure your configuration matches your deployment architecture to prevent users from spoofing IPs.

## Functionality

Utilizes MaxMinds Free GeoLite2-City and GeoLite2-ASN databases to display more information
about the connection.
