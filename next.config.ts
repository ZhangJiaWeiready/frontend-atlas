import type { NextConfig } from 'next'
import { networkInterfaces } from 'node:os'

// Allow direct dev previews only from addresses assigned to this machine.
const localIPv4 = Object.values(networkInterfaces()).flatMap((entries) =>
  (entries ?? []).filter((entry) => entry.family === 'IPv4').map((entry) => entry.address),
)

const nextConfig: NextConfig = {
  allowedDevOrigins: localIPv4,
  devIndicators: false,
  poweredByHeader: false,
}
export default nextConfig
